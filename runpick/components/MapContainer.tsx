
import React, { useEffect, useRef } from 'react';
import { Coordinate, GhostRunner } from '../types';
import { ICONS } from '../constants';

interface MapContainerProps {
  userLocation: Coordinate;
  onLocationMove?: (coord: Coordinate) => void;
  activeRoute: Coordinate[];
  isRunActive: boolean;
  currentRunPath: Coordinate[];
  onMapClick?: (coord: Coordinate) => void;
  proPosition?: Coordinate;
  proName?: string;
  ghosts?: GhostRunner[];
  realPois?: any[];
  creatorWaypoints?: Coordinate[];
  onReset?: () => void;
}

const MapContainer: React.FC<MapContainerProps> = ({ 
  userLocation, onLocationMove, activeRoute, isRunActive, currentRunPath, onMapClick, proPosition, proName, ghosts, realPois, creatorWaypoints, onReset
}) => {
  const mapRef = useRef<any>(null);
  const userMarkerRef = useRef<any>(null);
  const proMarkerRef = useRef<any>(null);
  const ghostMarkersRef = useRef<Map<string, any>>(new Map());
  const routePolylineRef = useRef<any>(null);
  const poiLayerRef = useRef<any>(null);
  const waypointLayerRef = useRef<any>(null);

  useEffect(() => {
    const L = (window as any).L;
    if (!L || mapRef.current) return;

    mapRef.current = L.map('map-element', { zoomControl: false, attributionControl: false }).setView([userLocation.lat, userLocation.lng], 16);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', { maxZoom: 20 }).addTo(mapRef.current);
    poiLayerRef.current = L.layerGroup().addTo(mapRef.current);
    waypointLayerRef.current = L.layerGroup().addTo(mapRef.current);

    return () => { mapRef.current?.remove(); mapRef.current = null; };
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;
    const onClick = (e: any) => onMapClick?.({ lat: e.latlng.lat, lng: e.latlng.lng });
    mapRef.current.off('click').on('click', onClick);
  }, [onMapClick]);

  useEffect(() => {
    const L = (window as any).L;
    if (!L || !mapRef.current) return;
    if (!userMarkerRef.current) {
      userMarkerRef.current = L.marker([userLocation.lat, userLocation.lng], {
        draggable: !isRunActive,
        zIndexOffset: 3000,
        icon: L.divIcon({
          className: 'user-marker-icon',
          html: `<div class="relative w-12 h-12 flex items-center justify-center"><div class="absolute inset-0 bg-blue-600/30 rounded-full animate-ping"></div><div class="w-10 h-10 bg-blue-600 border-2 border-white rounded-full shadow-[0_0_20px_rgba(0,98,255,0.5)] flex items-center justify-center text-[9px] text-white font-black italic">YOU</div></div>`,
          iconSize: [48, 48], iconAnchor: [24, 24]
        })
      }).addTo(mapRef.current);
    } else {
      userMarkerRef.current.setLatLng([userLocation.lat, userLocation.lng]);
    }
  }, [userLocation, isRunActive]);

  useEffect(() => {
    const L = (window as any).L;
    if (!L || !mapRef.current || !waypointLayerRef.current) return;
    waypointLayerRef.current.clearLayers();
    if (creatorWaypoints) {
      creatorWaypoints.forEach((wp, idx) => {
        L.marker([wp.lat, wp.lng], {
          icon: L.divIcon({
            className: 'wp-marker',
            html: `<div class="w-6 h-6 bg-white border-2 border-blue-600 rounded-full flex items-center justify-center text-[10px] font-black text-blue-600 shadow-lg">${idx + 1}</div>`,
            iconSize: [24, 24], iconAnchor: [12, 12]
          })
        }).addTo(waypointLayerRef.current);
      });
    }
  }, [creatorWaypoints]);

  useEffect(() => {
    const L = (window as any).L;
    if (!L || !mapRef.current || !poiLayerRef.current) return;
    poiLayerRef.current.clearLayers();
    
    if (realPois) {
      realPois.forEach(poi => {
        const iconHtml = poi.type === 'toilet' ? '🚽' : poi.type === 'water' ? '💧' : '📹';
        L.marker([poi.lat, poi.lng], {
          icon: L.divIcon({ 
            className: 'poi-icon',
            html: `<div class="bg-white p-2 rounded-full shadow-lg border-2 border-slate-100 flex items-center justify-center text-lg hover:scale-125 transition-transform">${iconHtml}</div>`, 
            iconSize: [40, 40], iconAnchor: [20, 20]
          })
        }).addTo(poiLayerRef.current);
      });
    }

    if (activeRoute && activeRoute.length > 20) {
      for (let i = 20; i < activeRoute.length; i += 60) {
        L.marker([activeRoute[i].lat, activeRoute[i].lng], {
          icon: L.divIcon({
            className: 'crosswalk-step',
            html: `<div class="bg-amber-400 p-1.5 rounded-md border border-white shadow-md flex items-center justify-center"><svg viewBox="0 0 24 24" class="w-4 h-4 text-black" fill="currentColor"><rect x="3" y="5" width="18" height="2"/><rect x="3" y="11" width="18" height="2"/><rect x="3" y="17" width="18" height="2"/></svg></div>`,
            iconSize: [32, 32], iconAnchor: [16, 16]
          })
        }).addTo(poiLayerRef.current);
      }
    }
  }, [realPois, activeRoute]);

  useEffect(() => {
    const L = (window as any).L;
    if (!L || !mapRef.current) return;
    if (routePolylineRef.current) {
      mapRef.current.removeLayer(routePolylineRef.current);
      routePolylineRef.current = null;
    }
    if (activeRoute && activeRoute.length > 1) {
      routePolylineRef.current = L.polyline(activeRoute.map(p => [p.lat, p.lng]), { 
        color: '#0062FF', weight: 10, opacity: 0.9, lineCap: 'round', lineJoin: 'round', shadowColor: 'rgba(0,98,255,0.4)', shadowBlur: 15
      } as any).addTo(mapRef.current);
      if (!isRunActive) mapRef.current.fitBounds(routePolylineRef.current.getBounds(), { padding: [100, 100] });
    }
  }, [activeRoute, isRunActive]);

  useEffect(() => {
    const L = (window as any).L;
    if (!L || !mapRef.current) return;
    
    if (proPosition) {
      if (!proMarkerRef.current) {
        proMarkerRef.current = L.marker([proPosition.lat, proPosition.lng], {
          zIndexOffset: 2500,
          icon: L.divIcon({
            className: 'pro-icon',
            html: `<div class="relative flex flex-col items-center"><div class="bg-black text-white px-2 py-0.5 rounded-md text-[8px] font-black italic border border-yellow-400 whitespace-nowrap shadow-lg mb-0.5">${proName}</div><div class="w-10 h-10 bg-yellow-400 border-2 border-white rounded-full shadow-lg animate-pulse"></div></div>`,
            iconSize: [40, 50], iconAnchor: [20, 50]
          })
        }).addTo(mapRef.current);
      } else {
        proMarkerRef.current.setLatLng([proPosition.lat, proPosition.lng]);
      }
    } else if (proMarkerRef.current) {
      mapRef.current.removeLayer(proMarkerRef.current);
      proMarkerRef.current = null;
    }

    const currentGhostIds = new Set(ghosts?.map(g => g.id) || []);
    ghostMarkersRef.current.forEach((marker, id) => {
      if (!currentGhostIds.has(id)) {
        mapRef.current.removeLayer(marker);
        ghostMarkersRef.current.delete(id);
      }
    });

    ghosts?.forEach(g => {
      let marker = ghostMarkersRef.current.get(g.id);
      if (!marker) {
        marker = L.marker([g.position.lat, g.position.lng], {
          zIndexOffset: 2000,
          icon: L.divIcon({
            className: 'ghost-icon',
            html: `<div class="w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-[8px] font-black text-white italic" style="background-color: ${g.color}">${g.label}</div>`,
            iconSize: [32, 32], iconAnchor: [16, 16]
          })
        }).addTo(mapRef.current);
        ghostMarkersRef.current.set(g.id, marker);
      } else {
        marker.setLatLng([g.position.lat, g.position.lng]);
      }
    });
  }, [proPosition, proName, ghosts]);

  return (
    <div className="w-full h-full relative">
      <div id="map-element" className="w-full h-full" />
      
      {/* MAP CONTROLS */}
      <div className="absolute bottom-8 right-8 z-50 flex flex-col gap-3">
        {onReset && (
          <button 
            onClick={onReset}
            className="w-14 h-14 bg-white/95 backdrop-blur-2xl rounded-2xl flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.15)] border-2 border-slate-100 hover:scale-110 active:scale-95 transition-all group"
            title="Reset All"
          >
            <ICONS.Trash className="w-7 h-7 text-red-500 group-hover:rotate-12 transition-transform" />
          </button>
        )}
        
        <button 
          onClick={() => mapRef.current?.setView([userLocation.lat, userLocation.lng], 18, { animate: true })}
          className="w-14 h-14 bg-white/95 backdrop-blur-2xl rounded-2xl flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.15)] border-2 border-slate-100 hover:scale-110 active:scale-95 transition-all"
        >
           <ICONS.Location className="w-7 h-7 text-blue-600" />
        </button>
      </div>
    </div>
  );
};

export default MapContainer;
