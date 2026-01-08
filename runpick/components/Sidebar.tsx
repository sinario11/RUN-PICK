
import React from 'react';
import { ICONS, APP_NAME } from '../constants';

interface SidebarProps {
  currentView: 'MAP' | 'COURSE_HUB' | 'PROFILE' | 'COURSE_CREATOR';
  onViewChange: (view: any) => void;
  onBack: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange, onBack }) => {
  const isDetailView = currentView !== 'MAP';

  return (
    <div className="w-full bg-[#050505] border-r border-white/10 flex flex-col h-full z-50">
      <div className="p-4 md:p-6">
        <div className="flex items-center gap-3 mb-10 px-1 cursor-pointer" onClick={() => onViewChange('MAP')}>
          <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center shadow-2xl border border-white/10 p-1.5 hover:rotate-6 transition-transform">
            <ICONS.Logo className="w-full h-full" />
          </div>
          <div className="hidden md:block">
            <h1 className="text-white font-black text-lg tracking-tighter italic leading-none">{APP_NAME}</h1>
            <span className="text-[7px] font-black text-blue-500 uppercase tracking-[0.3em]">ELITE ENGINE v1.0</span>
          </div>
        </div>

        {isDetailView && (
          <button 
            onClick={onBack}
            className="flex items-center gap-3 text-gray-400 hover:text-white transition-all mb-8 group px-3 py-2 hover:bg-white/5 rounded-xl"
          >
            <ICONS.Back className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="font-black text-[9px] uppercase hidden md:block tracking-widest italic">Return to Track</span>
          </button>
        )}

        <nav className="space-y-2">
          <SidebarItem 
            icon={<ICONS.Route />} 
            label="Course Hub" 
            active={currentView === 'COURSE_HUB'} 
            onClick={() => onViewChange('COURSE_HUB')} 
          />
        </nav>
      </div>

      <div className="mt-auto p-4 md:p-6 space-y-2 border-t border-white/5">
        <SidebarItem 
          icon={<ICONS.Profile />} 
          label="My Profile" 
          active={currentView === 'PROFILE'} 
          onClick={() => onViewChange('PROFILE')} 
        />
        <SidebarItem 
          icon={<ICONS.Community />} 
          label="Community" 
          active={false} 
          onClick={() => {}} 
        />
        
        <div className="hidden md:block pt-6 px-4">
           <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-600/20 to-transparent border border-blue-500/20">
              <div className="text-[7px] font-black text-blue-400 uppercase tracking-[0.2em] mb-1 italic">Engine Status</div>
              <div className="flex items-center gap-2">
                 <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                 <span className="text-[9px] font-black text-white italic uppercase">AI Analytics Live</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const SidebarItem = ({ icon, label, active, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-4 p-4 sidebar-item group ${
      active ? 'sidebar-active' : 'text-gray-500 hover:text-gray-200 hover:bg-white/5'
    }`}
  >
    <div className={`w-5 h-5 transition-transform group-hover:scale-110 ${active ? 'text-white' : ''}`}>{icon}</div>
    <span className="font-black text-[9px] uppercase hidden md:block tracking-[0.2em] italic">{label}</span>
  </button>
);

export default Sidebar;
