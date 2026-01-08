
import React, { useState } from 'react';
import { RunMode, StarRunner } from '../types';
import { STARS, ICONS } from '../constants';

interface VersusPopupProps {
  onClose: () => void;
  onStart: (mode: RunMode, star?: StarRunner) => void;
}

const VersusPopup: React.FC<VersusPopupProps> = ({ onClose, onStart }) => {
  const [selectedStar, setSelectedStar] = useState<StarRunner | null>(null);

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/98 backdrop-blur-2xl" onClick={onClose} />
      
      <div className="bg-white rounded-[40px] w-full max-w-4xl max-h-[90vh] relative z-10 overflow-hidden shadow-2xl flex flex-col animate-in zoom-in-95">
        <div className="p-8 md:p-12 overflow-y-auto flex-1">
          <header className="flex justify-between items-start mb-12">
            <div>
              <h3 className="text-4xl font-black italic uppercase tracking-tighter leading-none mb-2 text-slate-950">Battle Mode</h3>
              <p className="text-blue-600 font-black uppercase text-[9px] tracking-[0.4em] ml-1">Choose your competitive edge</p>
            </div>
            <button onClick={onClose} className="p-4 bg-gray-50 rounded-full hover:rotate-90 transition-all text-slate-950"><ICONS.Plus className="w-6 h-6 rotate-45" /></button>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ModeCard 
              title="Solo Run" 
              desc="Focus on your own rhythm." 
              icon="🏃" 
              color="bg-slate-50 border-slate-100"
              onClick={() => onStart('SOLO')} 
            />
            <ModeCard 
              title="Versus Me" 
              desc="6-Way Race vs Records." 
              icon="👻" 
              color="bg-black text-white"
              onClick={() => onStart('VERSUS_ME')} 
            />
            <button 
              onClick={() => setSelectedStar(STARS[1])} 
              className={`flex flex-col items-center gap-4 p-8 rounded-[35px] border-4 transition-all text-center ${selectedStar ? 'border-blue-600 bg-blue-50' : 'border-slate-100 bg-slate-50'}`}
            >
              <div className="text-4xl">🏆</div>
              <h4 className="font-black text-xl uppercase italic text-slate-950">Versus Stars</h4>
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest leading-relaxed">Athletes & Idols</p>
            </button>
          </div>

          {selectedStar && (
            <div className="mt-10 p-8 bg-slate-50 rounded-[40px] animate-in slide-in-from-bottom-6 border border-slate-100 shadow-sm">
              <div className="flex flex-col lg:flex-row items-center gap-10">
                <div className="relative">
                  <img src={selectedStar.image} className="w-40 h-40 rounded-[30px] object-cover border-[6px] border-white shadow-xl" />
                  <div className="absolute -bottom-4 -right-4 px-4 py-2 bg-blue-600 rounded-xl text-white font-black italic text-xs shadow-lg uppercase">{selectedStar.shortName}</div>
                </div>
                
                <div className="flex-1 text-center lg:text-left space-y-4">
                  <div>
                    <h5 className="text-3xl font-black italic uppercase tracking-tighter mb-2 text-slate-950">{selectedStar.name}</h5>
                    <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                      <span className="bg-white px-3 py-1.5 rounded-xl text-[9px] font-black text-blue-600 uppercase shadow-sm border border-slate-200">{selectedStar.category} Mode</span>
                      <span className="bg-white px-3 py-1.5 rounded-xl text-[9px] font-black text-slate-500 uppercase shadow-sm border border-slate-200">Speed: {selectedStar.speed} km/h</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => onStart('VERSUS_STARS', selectedStar)}
                    className="w-full lg:w-auto px-10 py-5 bg-blue-600 text-white rounded-[20px] font-black italic uppercase tracking-[0.2em] shadow-lg hover:bg-blue-700 transition-all active:scale-95 text-sm"
                  >
                    Start Battle
                  </button>
                </div>

                <div className="flex lg:flex-col gap-2 bg-white/50 p-2 rounded-2xl backdrop-blur-sm">
                  {STARS.map(star => (
                    <img 
                      key={star.id} 
                      src={star.image} 
                      onClick={() => setSelectedStar(star)}
                      className={`w-14 h-14 rounded-xl cursor-pointer transition-all ${selectedStar.id === star.id ? 'scale-105 border-2 border-blue-600 shadow-md' : 'opacity-40 grayscale hover:opacity-100'}`} 
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ModeCard = ({ title, desc, icon, color, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-4 p-8 rounded-[35px] border-4 border-transparent transition-all text-center group active:scale-[0.96] ${color}`}
  >
    <div className="text-4xl group-hover:scale-110 transition-transform duration-500">{icon}</div>
    <div>
      <h4 className={`font-black text-xl uppercase italic mb-2 ${color.includes('text-white') ? 'text-white' : 'text-slate-950'}`}>{title}</h4>
      <p className={`text-[9px] font-black uppercase tracking-widest leading-relaxed px-2 ${color.includes('text-white') ? 'text-white/60' : 'text-slate-400'}`}>{desc}</p>
    </div>
  </button>
);

export default VersusPopup;
