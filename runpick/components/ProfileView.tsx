
import React from 'react';
import { ICONS } from '../constants';

const ProfileView: React.FC = () => {
  return (
    <div className="min-h-full bg-white p-8 md:p-20">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center gap-10 mb-20">
          <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80" className="w-32 h-32 rounded-[48px] object-cover border-8 border-gray-50 shadow-2xl" />
          <div>
            <h2 className="text-6xl font-black italic uppercase tracking-tighter leading-none mb-4">Elite Runner</h2>
            <div className="flex gap-6">
              <Stat value="420" label="Total KM" />
              <Stat value="12" label="Battles Won" />
              <Stat value="4'55" label="Avg Pace" />
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <section>
            <h4 className="text-xs font-black uppercase text-gray-300 tracking-[0.4em] mb-8 italic">My Timeline</h4>
            <div className="space-y-6">
              <HistoryItem date="JAN 24" dist="12.4km" mode="vs Jungkook" />
              <HistoryItem date="JAN 22" dist="5.0km" mode="Solo Run" />
              <HistoryItem date="JAN 20" dist="8.2km" mode="vs Jihyo" />
            </div>
          </section>

          <section>
            <h4 className="text-xs font-black uppercase text-gray-300 tracking-[0.4em] mb-8 italic">Saved Library</h4>
            <div className="space-y-6">
              <LibraryItem name="Hangang Sunset" dist="4.5km" type="Famous" />
              <LibraryItem name="Wild 6K Loop" dist="6.0km" type="Random" />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

const Stat = ({ value, label }: any) => (
  <div>
    <div className="text-2xl font-black italic text-black">{value}</div>
    <div className="text-[8px] font-black text-gray-400 uppercase tracking-widest">{label}</div>
  </div>
);

const HistoryItem = ({ date, dist, mode }: any) => (
  <div className="p-6 bg-gray-50 rounded-3xl flex justify-between items-center border border-transparent hover:border-blue-600 transition-all cursor-pointer">
    <div>
      <div className="text-[8px] font-black text-blue-600 uppercase tracking-widest mb-1">{date}</div>
      <div className="text-xl font-black italic">{dist}</div>
    </div>
    <div className="text-[10px] font-black uppercase text-gray-400 italic">{mode}</div>
  </div>
);

const LibraryItem = ({ name, dist, type }: any) => (
  <div className="p-6 bg-white border-4 border-gray-50 rounded-3xl flex justify-between items-center hover:shadow-xl transition-all cursor-pointer">
    <div>
      <div className="text-xl font-black italic">{name}</div>
      <div className="text-[8px] font-black text-gray-400 uppercase tracking-widest">{type} Track • {dist}</div>
    </div>
    <ICONS.Route className="w-5 h-5 text-gray-200" />
  </div>
);

export default ProfileView;
