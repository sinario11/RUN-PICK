
import React, { useState, useEffect, useRef } from 'react';
import { RunSession, Course } from '../types';
import { generateSNSPost } from '../services/geminiService';
import { ICONS } from '../constants';

interface ResultPopupProps {
  session: RunSession;
  course: Course;
  leaderboard: any[];
  onSave: () => void;
  onClose: () => void;
}

const ResultPopup: React.FC<ResultPopupProps> = ({ session, course, leaderboard, onSave, onClose }) => {
  const [snsPost, setSnsPost] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const L = (window as any).L;
    if (!L || !mapContainerRef.current) return;
    
    const timer = setTimeout(() => {
        const map = L.map(mapContainerRef.current, { zoomControl: false, attributionControl: false, dragging: false, touchZoom: false });
        L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png').addTo(map);
        const poly = L.polyline(course.geometry.map(p => [p.lat, p.lng]), { color: '#0062FF', weight: 8, opacity: 0.9 }).addTo(map);
        map.fitBounds(poly.getBounds(), { padding: [10, 10] });
        map.invalidateSize();
    }, 100);

    return () => clearTimeout(timer);
  }, [course]);

  const handleShare = async () => {
    setIsGenerating(true);
    const post = await generateSNSPost(session);
    setSnsPost(post);
    setIsGenerating(false);
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 md:p-8 bg-black/98 overflow-y-auto">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-3xl" onClick={onClose} />
      
      <div className="w-full max-w-6xl relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 max-h-[90vh]">
        
        {/* Left: NRC STYLE REPORT IMAGE - Compacted */}
        <div className="lg:col-span-8 bg-black rounded-[30px] md:rounded-[40px] overflow-hidden shadow-2xl relative min-h-[400px] lg:min-h-[550px] flex flex-col border border-white/10">
           <img 
              src="https://images.unsplash.com/photo-1530143584546-02191bc84eb5?auto=format&fit=crop&w=1400&q=90" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-screen" 
              alt="Run Achievement"
           />
           
           <div className="absolute top-4 left-4 md:top-8 md:left-8 w-24 h-24 md:w-40 md:h-40 bg-white/10 backdrop-blur-3xl rounded-[15px] md:rounded-[25px] border border-white/20 overflow-hidden p-1 shadow-2xl z-20">
              <div ref={mapContainerRef} className="w-full h-full rounded-[10px] md:rounded-[20px]" style={{ minHeight: '100%' }} />
           </div>

           <div className="absolute top-4 right-4 md:top-8 md:right-8 w-12 h-12 md:w-16 md:h-16 opacity-90 z-20">
              <ICONS.Logo className="w-full h-full" />
           </div>

           <div className="absolute bottom-0 inset-x-0 p-6 md:p-10 bg-gradient-to-t from-black via-black/80 to-transparent z-10">
              <div className="text-white">
                 <div className="text-[8px] md:text-[10px] font-black text-blue-400 uppercase tracking-[0.3em] mb-1 md:mb-2 italic">Performance Record</div>
                 <div className="text-4xl md:text-7xl font-black italic uppercase tracking-tighter mb-2 md:mb-4 leading-none">LOOP DONE</div>
                 <div className="flex gap-4 md:gap-10">
                    <ReportStat label="DISTANCE" value={session.distance.toFixed(2)} unit="KM" />
                    <ReportStat label="DURATION" value={`${Math.floor(session.elapsedTime / 60)}:${(session.elapsedTime % 60).toString().padStart(2, '0')}`} />
                    <ReportStat label="PACE" value={session.avgPace} unit="/KM" />
                 </div>
              </div>
           </div>
        </div>

        {/* Right: Leaderboard & Actions - Compacted */}
        <div className="lg:col-span-4 flex flex-col gap-4 overflow-hidden">
           <div className="bg-white/5 rounded-[30px] p-6 border border-white/10 backdrop-blur-xl flex-shrink-0">
              <h4 className="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-4 italic">Battle Results</h4>
              <div className="space-y-2">
                 {leaderboard.slice(0, 4).map((runner, idx) => (
                   <div key={idx} className={`flex items-center justify-between p-3 rounded-xl ${runner.name === 'YOU' ? 'bg-blue-600 shadow-lg border border-white/20' : 'bg-white/5'}`}>
                      <div className="flex items-center gap-2">
                         <div className={`w-6 h-6 rounded-full flex items-center justify-center font-black italic text-[9px] ${idx === 0 ? 'bg-yellow-400 text-black' : 'bg-black text-white'}`}>{idx + 1}</div>
                         <div className="text-white font-black italic uppercase text-xs">{runner.name}</div>
                      </div>
                      <div className="text-right text-white font-black italic text-xs">{Math.round(runner.progress * 100)}%</div>
                   </div>
                 ))}
              </div>
           </div>

           <div className="flex-1 bg-blue-600 rounded-[30px] p-6 flex flex-col shadow-2xl min-h-0 overflow-hidden">
              <div className="flex-1 overflow-hidden flex flex-col">
                <h4 className="text-[8px] font-black text-white/60 uppercase tracking-widest mb-3">AI SNS GENERATOR</h4>
                <div className="flex-1 overflow-y-auto mb-4 pr-1 custom-scrollbar">
                  {snsPost ? (
                    <p className="text-white font-bold italic text-xs leading-relaxed animate-in slide-in-from-bottom-2">"{snsPost}"</p>
                  ) : (
                    <p className="text-white/40 italic text-[10px]">Analyzing...</p>
                  )}
                </div>
              </div>
              <div className="space-y-2 flex-shrink-0">
                 <button 
                   onClick={handleShare} 
                   disabled={isGenerating}
                   className="w-full py-3.5 bg-white text-blue-600 rounded-xl font-black uppercase italic tracking-widest text-[9px] shadow-lg disabled:opacity-50 active:scale-95 transition-all"
                 >
                   {isGenerating ? 'ANALYZING...' : 'GENERATE AI POST'}
                 </button>
              </div>
           </div>

           <button onClick={onClose} className="w-full py-3 text-gray-500 font-black uppercase text-[8px] tracking-[0.4em] italic hover:text-white transition-all flex-shrink-0">CLOSE & EXIT</button>
        </div>
      </div>
    </div>
  );
};

const ReportStat = ({ label, value, unit }: any) => (
  <div>
    <div className="text-[7px] md:text-[8px] font-black text-blue-400 uppercase tracking-widest mb-0.5">{label}</div>
    <div className="text-xl md:text-4xl font-black italic leading-none">{value}<span className="text-[8px] md:text-xs ml-0.5 opacity-50 uppercase">{unit}</span></div>
  </div>
);

export default ResultPopup;
