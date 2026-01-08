
import React, { useState, useEffect, useRef } from 'react';
import { RunMode, Course, RunSession, Coordinate, StarRunner, GhostRunner } from './types';
import Sidebar from './components/Sidebar';
import MapContainer from './components/MapContainer';
import CourseHub from './components/CourseHub';
import VersusPopup from './components/VersusPopup';
import ResultPopup from './components/ResultPopup';
import ProfileView from './components/ProfileView';
import { ICONS, STARS } from './constants';
import { getRouteFromWaypoints } from './services/orsService';

// Distance calculation helper (Haversine formula)
const calculateDistance = (p1: Coordinate, p2: Coordinate) => {
  const R = 6371; // Earth's radius in km
  const dLat = (p2.lat - p1.lat) * Math.PI / 180;
  const dLon = (p2.lng - p1.lng) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(p1.lat * Math.PI / 180) * Math.cos(p2.lat * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const formatPace = (elapsedSeconds: number, distanceKm: number) => {
  if (distanceKm <= 0.01) return "0'00";
  const paceRaw = (elapsedSeconds / 60) / distanceKm;
  const mins = Math.floor(paceRaw);
  const secs = Math.round((paceRaw - mins) * 60);
  return `${mins}'${secs.toString().padStart(2, '0')}`;
};

const interpolate = (geom: Coordinate[], progress: number) => {
  if (!geom || geom.length === 0) return { lat: 0, lng: 0 };
  const floatIdx = progress * (geom.length - 1);
  const i1 = Math.floor(floatIdx);
  const i2 = Math.min(i1 + 1, geom.length - 1);
  const factor = floatIdx - i1;
  const p1 = geom[i1];
  const p2 = geom[i2];
  return {
    lat: p1.lat + (p2.lat - p1.lat) * factor,
    lng: p1.lng + (p2.lng - p1.lng) * factor
  };
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'MAP' | 'COURSE_HUB' | 'PROFILE' | 'COURSE_CREATOR'>('MAP');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isVersusPopupOpen, setIsVersusPopupOpen] = useState(false);
  const [activeSession, setActiveSession] = useState<RunSession | null>(null);
  const [userLocation, setUserLocation] = useState<Coordinate>({ lat: 37.5665, lng: 126.9780 }); 
  const [completedSession, setCompletedSession] = useState<RunSession | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  const [proPos, setProPos] = useState<Coordinate | undefined>(undefined);
  const [proName, setProName] = useState<string>("");
  const [ghosts, setGhosts] = useState<GhostRunner[]>([]);
  const [raceProgress, setRaceProgress] = useState({ user: 0, pro: 0 });
  const [creatorWaypoints, setCreatorWaypoints] = useState<Coordinate[]>([]);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);

  const timerRef = useRef<any>(null);
  const watchRef = useRef<number | null>(null);

  // 1. GPS Tracking System
  useEffect(() => {
    // Initial position
    navigator.geolocation.getCurrentPosition((pos) => {
      setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
    }, (err) => console.warn(err), { enableHighAccuracy: true });

    // Continuous watch
    watchRef.current = navigator.geolocation.watchPosition((pos) => {
      const newLoc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      
      setActiveSession(prev => {
        if (!prev) return null;
        const lastLoc = prev.path[prev.path.length - 1];
        const distGain = calculateDistance(lastLoc, newLoc);
        
        // Jitter filter (3m)
        if (distGain < 0.003) return prev; 

        const newDist = prev.distance + distGain;
        return {
          ...prev,
          distance: newDist,
          path: [...prev.path, newLoc],
          avgPace: formatPace(prev.elapsedTime, newDist),
          calories: Math.floor(newDist * 60)
        };
      });

      setUserLocation(newLoc);
    }, (err) => console.warn(err), { enableHighAccuracy: true, maximumAge: 1000 });

    return () => {
      if (watchRef.current) navigator.geolocation.clearWatch(watchRef.current);
    };
  }, []);

  // 2. Versus/Ghost Engine
  useEffect(() => {
    if (activeSession && selectedCourse) {
      const ghostBaseSpeeds = [
        16.5 / 3.6, // PB (Elite)
        14.8 / 3.6, // Record 1
        14.0 / 3.6, // Record 2
        13.2 / 3.6, // Record 3
        12.5 / 3.6, // Record 4
      ];

      timerRef.current = setInterval(() => {
        const totalDistM = selectedCourse.distance * 1000;
        
        setActiveSession(prev => {
          if (!prev) return null;
          const nextTime = prev.elapsedTime + 1;
          
          if (prev.mode === 'VERSUS_STARS') {
            const star = STARS.find(s => s.shortName === proName) || STARS[1];
            const proProg = Math.min(((star.speed / 3.6) * nextTime) / totalDistM, 1);
            setProPos(interpolate(selectedCourse.geometry, proProg));
            setRaceProgress(rp => ({ ...rp, pro: proProg }));
          } 
          
          if (prev.mode === 'VERSUS_ME') {
            const newGhosts = ghostBaseSpeeds.map((speed, i) => {
              const prog = Math.min((speed * nextTime) / totalDistM, 1);
              return { 
                id: `ghost-${i}`, 
                label: i === 0 ? 'PB' : `R${i}`, 
                progress: prog, 
                position: interpolate(selectedCourse.geometry, prog), 
                color: i === 0 ? '#EAB308' : '#64748B' 
              };
            });
            setGhosts(newGhosts);
          }

          const userProgress = Math.min((prev.distance * 1000) / totalDistM, 1);
          setRaceProgress(rp => ({ ...rp, user: userProgress }));
          
          return { ...prev, elapsedTime: nextTime, avgPace: formatPace(nextTime, prev.distance) };
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [!!activeSession, selectedCourse?.id, proName]);

  const handleReset = () => {
    setSelectedCourse(null);
    setActiveSession(null);
    setCompletedSession(null);
    setCreatorWaypoints([]);
    setGhosts([]);
    setProPos(undefined);
    setRaceProgress({ user: 0, pro: 0 });
    setProName("");
    if (currentView !== 'MAP') setCurrentView('MAP');
    setSidebarOpen(true);
  };

  const startRun = (mode: RunMode, star?: StarRunner) => {
    setIsVersusPopupOpen(false);
    setProName(star?.shortName || "");
    setActiveSession({ startTime: Date.now(), elapsedTime: 0, distance: 0, calories: 0, avgPace: "0'00", path: [userLocation], mode });
    setSidebarOpen(false);
    setCurrentView('MAP');
    setRaceProgress({ user: 0, pro: 0 });
    setGhosts([]);
  };

  const handleFinish = () => {
    if (!activeSession) return;
    const allRunners = [
      { name: 'YOU', progress: raceProgress.user, time: activeSession.elapsedTime },
      ...ghosts.map(g => ({ name: g.label, progress: g.progress, time: activeSession.elapsedTime / (g.progress || 0.001) })),
      ...(proName ? [{ name: proName, progress: raceProgress.pro, time: activeSession.elapsedTime / (raceProgress.pro || 0.001) }] : [])
    ].sort((a, b) => b.progress - a.progress || a.time - b.time);

    setLeaderboard(allRunners);
    setCompletedSession(activeSession);
    setActiveSession(null);
    setSidebarOpen(true);
  };

  const currentStar = STARS.find(s => s.shortName === proName);

  return (
    <div className="flex h-screen bg-black overflow-hidden relative text-white">
      {/* Sidebar Navigation */}
      <div className={`transition-all duration-700 z-[100] bg-[#050505] shadow-2xl ${sidebarOpen ? 'w-16 md:w-64' : 'w-0 -translate-x-full overflow-hidden'}`}>
        <Sidebar currentView={currentView} onViewChange={setCurrentView} onBack={() => { setCurrentView('MAP'); setSidebarOpen(true); }} />
      </div>
      
      <main className="flex-1 relative overflow-hidden">
        {/* Main Map Background */}
        <div className="absolute inset-0 z-10">
          <MapContainer 
            userLocation={userLocation} onLocationMove={setUserLocation}
            activeRoute={selectedCourse?.geometry || []} 
            isRunActive={!!activeSession} currentRunPath={activeSession?.path || []}
            proPosition={proPos} proName={proName} ghosts={ghosts}
            realPois={selectedCourse?.realPois} onMapClick={async (c) => {
               if (currentView === 'COURSE_CREATOR') {
                 const newWps = [...creatorWaypoints, c];
                 setCreatorWaypoints(newWps);
                 if (newWps.length >= 2) {
                   const route = await getRouteFromWaypoints(newWps);
                   setSelectedCourse(route);
                 }
               }
            }}
            creatorWaypoints={creatorWaypoints}
            onReset={handleReset}
          />
        </div>

        {/* View Layers */}
        {currentView === 'COURSE_HUB' && (
          <div className="absolute inset-0 z-20 bg-white overflow-y-auto animate-in fade-in duration-500">
            <CourseHub userLocation={userLocation} onSelectCourse={(c) => { setSelectedCourse(c); setCurrentView('MAP'); setIsVersusPopupOpen(true); }} onEnterCreator={() => { setCurrentView('COURSE_CREATOR'); setSidebarOpen(false); setCreatorWaypoints([]); setSelectedCourse(null); }} />
          </div>
        )}
        {currentView === 'PROFILE' && (
          <div className="absolute inset-0 z-20 bg-white overflow-y-auto text-black animate-in fade-in duration-500">
            <ProfileView />
          </div>
        )}

        {/* RACE BAR (TOP) */}
        {activeSession && (
          <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl px-4 animate-in slide-in-from-top-4 duration-500">
            <div className="bg-black/95 backdrop-blur-3xl p-6 rounded-[30px] border border-white/10 shadow-2xl relative overflow-hidden">
               <div className="relative h-12 bg-white/5 rounded-full flex items-center px-4">
                  <div className="absolute left-6 right-6 h-0.5 bg-white/10 rounded-full" />
                  <div className="absolute transition-all duration-1000 z-50 flex flex-col items-center" style={{ left: `calc(${raceProgress.user * 100}% - 20px)` }}>
                     <div className="w-10 h-10 rounded-full bg-blue-600 border-2 border-white flex items-center justify-center shadow-lg">
                       <span className="text-[7px] font-black italic">YOU</span>
                     </div>
                  </div>
                  {activeSession.mode === 'VERSUS_STARS' && proName && (
                    <div className="absolute transition-all duration-1000 z-40 flex flex-col items-center" style={{ left: `calc(${raceProgress.pro * 100}% - 16px)`, transform: 'translateY(-12px)' }}>
                       <img src={currentStar?.image} className="w-8 h-8 rounded-full border-2 border-yellow-400 object-cover shadow-lg" />
                    </div>
                  )}
                  {activeSession.mode === 'VERSUS_ME' && ghosts.map((g, i) => (
                    <div key={g.id} className="absolute transition-all duration-1000 z-20 flex flex-col items-center" style={{ 
                      left: `calc(${g.progress * 100}% - 14px)`,
                      transform: `translateY(${i % 2 === 0 ? '-14px' : '14px'})` 
                    }}>
                       <div className="w-7 h-7 rounded-full border border-white flex items-center justify-center text-[6px] font-black shadow-md" style={{ backgroundColor: g.color }}>{g.label}</div>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        )}

        {/* STATS OR ACTION (BOTTOM) */}
        {activeSession ? (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl px-4 animate-in slide-in-from-bottom-4 duration-500">
            <div className="bg-black/90 backdrop-blur-3xl rounded-[30px] p-6 flex items-center justify-between shadow-2xl border border-white/10">
              <div className="flex-1 text-center"><div className="text-[8px] text-blue-500 font-black italic mb-1 uppercase tracking-widest">Pace</div><div className="text-xl font-black italic">{activeSession.avgPace}</div></div>
              <div className="flex-[1.5] text-center"><div className="text-[8px] text-gray-500 font-black italic mb-1 uppercase tracking-widest">Distance</div><div className="text-4xl font-black italic tracking-tighter">{activeSession.distance.toFixed(2)}<span className="text-sm ml-1 text-gray-600">KM</span></div></div>
              <div className="flex-1 text-center"><div className="text-[8px] text-gray-500 font-black italic mb-1 uppercase tracking-widest">Timer</div><div className="text-xl font-black italic font-mono">{Math.floor(activeSession.elapsedTime / 60)}:{(activeSession.elapsedTime % 60).toString().padStart(2, '0')}</div></div>
              <button onClick={handleFinish} className="ml-6 px-8 py-4 bg-red-600 rounded-full font-black uppercase text-[10px] italic shadow-lg active:scale-95 transition-all hover:bg-red-700">Finish</button>
            </div>
          </div>
        ) : selectedCourse ? (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm px-4 animate-in slide-in-from-bottom-6">
             <button 
                onClick={() => setIsVersusPopupOpen(true)}
                className="w-full py-6 bg-blue-600 text-white rounded-[25px] font-black italic uppercase tracking-[0.3em] shadow-[0_20px_50px_rgba(0,98,255,0.4)] border-2 border-white/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-4"
             >
                <ICONS.Route className="w-6 h-6 animate-bounce" />
                <span>Ready to Run</span>
             </button>
             <div className="text-center mt-4">
               <span className="text-[9px] font-black text-white/50 uppercase tracking-widest italic">{selectedCourse.distance} KM Course Locked</span>
             </div>
          </div>
        ) : null}

        {/* Popups and Overlays */}
        {isVersusPopupOpen && <VersusPopup onClose={() => setIsVersusPopupOpen(false)} onStart={startRun} />}
        {completedSession && selectedCourse && <ResultPopup session={completedSession} course={selectedCourse} leaderboard={leaderboard} onSave={() => {}} onClose={() => setCompletedSession(null)} />}
        
        {!activeSession && !sidebarOpen && (
          <button onClick={() => setSidebarOpen(true)} className="absolute top-6 left-6 z-[120] w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center shadow-2xl border border-white/10 hover:scale-110 active:scale-95 transition-all">
            <ICONS.Menu className="w-6 h-6" />
          </button>
        )}
      </main>
    </div>
  );
};

export default App;
