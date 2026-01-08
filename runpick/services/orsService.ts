
import { Coordinate, Course } from "../types";

// For local development, it uses the hardcoded key. 
// For production (Vercel), it will use process.env.ORS_KEY
const ORS_KEY = process.env.ORS_KEY || "eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6ImJlMzQyZWJmMWVjYzRhNWQ5NmI3MjdiZmJiNDBhMTVkIiwiaCI6Im11cm11cjY0In0=";
const SEOUL_KEY = process.env.SEOUL_KEY || "6b4d486d7868756e39345452456762";

export const fetchRealPOIs = async (coords: Coordinate[]) => {
  if (coords.length === 0) return { pois: [], summary: { toilets: 0, cctv: 0, drinkingWater: 0, crosswalks: 0 } };
  
  const mid = coords[Math.floor(coords.length / 2)];
  const { lat, lng } = mid;
  let pois: any[] = [];

  try {
    // Seoul Open Data API (Only for Seoul area)
    if (lat > 37.4 && lat < 37.7 && lng > 126.7 && lng < 127.2) {
      const seoulToiletUrl = `https://openapi.seoul.go.kr:8088/${SEOUL_KEY}/json/SearchPublicToiletPOIService/1/100/`;
      const res = await fetch(seoulToiletUrl);
      const data = await res.json();
      if (data.SearchPublicToiletPOIService?.row) {
        pois = data.SearchPublicToiletPOIService.row.map((t: any) => ({
          lat: Number(t.Y_WGS84),
          lng: Number(t.X_WGS84),
          type: 'toilet',
          name: t.FNAME
        }));
      }
    }

    // Overpass API for CCTV, Water, etc.
    const overpassQuery = `
      [out:json][timeout:25];
      (
        node["man_made"="surveillance"](around:1500, ${lat}, ${lng});
        node["amenity"="drinking_water"](around:1500, ${lat}, ${lng});
        node["amenity"="toilet"](around:1500, ${lat}, ${lng});
      );
      out body;
    `;
    const ovRes = await fetch(`https://overpass-api.de/api/interpreter?data=${encodeURIComponent(overpassQuery)}`);
    const ovData = await ovRes.json();
    
    if (ovData.elements) {
      const ovPois = ovData.elements.map((el: any) => ({
        lat: el.lat,
        lng: el.lon,
        type: el.tags.amenity === 'drinking_water' ? 'water' : 
              el.tags.amenity === 'toilet' ? 'toilet' : 'cctv'
      }));
      pois = [...pois, ...ovPois];
    }
  } catch (e) {
    console.warn("POI Fetch Error:", e);
  }

  return {
    pois: pois.slice(0, 100),
    summary: {
      toilets: pois.filter(p => p.type === 'toilet').length,
      cctv: pois.filter(p => p.type === 'cctv').length,
      drinkingWater: pois.filter(p => p.type === 'water').length,
      crosswalks: Math.max(2, Math.floor(coords.length / 15))
    }
  };
};

export const getRouteFromWaypoints = async (coords: Coordinate[]): Promise<Course> => {
  try {
    const waypoints = coords.map(c => [c.lng, c.lat]);
    const response = await fetch('https://api.openrouteservice.org/v2/directions/foot-walking/geojson', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': ORS_KEY
      },
      body: JSON.stringify({
        coordinates: waypoints,
        preference: 'recommended',
        units: 'km'
      })
    });

    const data = await response.json();
    const feature = data.features[0];
    const geometry = feature.geometry.coordinates.map((c: any) => ({ lat: c[1], lng: c[0] }));
    const actualDistance = feature.properties.summary.distance;

    const realData = await fetchRealPOIs(geometry);

    return {
      id: 'custom-' + Date.now(),
      name: "Custom Route",
      distance: Number(actualDistance.toFixed(1)),
      geometry,
      type: 'custom',
      poiSummary: realData.summary,
      score: 95,
      realPois: realData.pois
    };
  } catch (error) {
     return {
      id: 'err-' + Date.now(),
      name: "Custom Loop Error",
      distance: 0,
      geometry: coords,
      type: 'custom'
    };
  }
};

export const generateRandomCourse = async (
  start: Coordinate, 
  distanceKm: number, 
  pref: 'scenic' | 'main_road'
): Promise<Course> => {
  try {
    const targetRadius = (distanceKm / 5.2) / 111.32; 
    const angle = Math.random() * Math.PI * 2;
    
    const waypoints = [
      [start.lng, start.lat],
      [start.lng + targetRadius * Math.cos(angle), start.lat + targetRadius * Math.sin(angle)],
      [start.lng + targetRadius * Math.cos(angle + 2.1), start.lat + targetRadius * Math.sin(angle + 2.1)],
      [start.lng, start.lat]
    ];

    const response = await fetch('https://api.openrouteservice.org/v2/directions/foot-walking/geojson', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': ORS_KEY
      },
      body: JSON.stringify({
        coordinates: waypoints,
        preference: pref === 'main_road' ? 'fastest' : 'recommended',
        units: 'km'
      })
    });

    const data = await response.json();
    const feature = data.features[0];
    const geometry = feature.geometry.coordinates.map((c: any) => ({ lat: c[1], lng: c[0] }));
    const actualDistance = feature.properties.summary.distance;

    const realData = await fetchRealPOIs(geometry);

    return {
      id: 'gen-' + Math.random().toString(36).substr(2, 5),
      name: `${pref === 'scenic' ? 'Scenic' : 'Main Road'} ${actualDistance.toFixed(1)}K Loop`,
      distance: Number(actualDistance.toFixed(1)),
      geometry,
      type: pref,
      poiSummary: realData.summary,
      score: 92 + Math.floor(Math.random() * 8),
      realPois: realData.pois
    };
  } catch (error) {
    return {
      id: 'err-' + Date.now(),
      name: "Standard Loop",
      distance: distanceKm,
      geometry: [start, { lat: start.lat + 0.005, lng: start.lng + 0.005 }, start],
      type: 'random'
    };
  }
};
