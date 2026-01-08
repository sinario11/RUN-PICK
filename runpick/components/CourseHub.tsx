
import React, { useState } from 'react';
import { Coordinate, Course } from '../types';
import { generateRandomCourse } from '../services/orsService';
import { getCourseInsight } from '../services/geminiService';
import { ICONS, FAMOUS_COURSES } from '../constants';

interface CourseHubProps {
  userLocation: Coordinate;
  onSelectCourse: (course: Course) => void;
  onEnterCreator: () => void;
}

const CourseHub: React.FC<CourseHubProps> = ({ userLocation, onSelectCourse, onEnterCreator }) => {
  const [tab, setTab] = useState<'FAMOUS' | 'RANDOM' | 'CREATOR'>('FAMOUS');
  const [distance, setDistance] = useState(5);
  const [isLoading, setIsLoading] = useState(false);
  const [candidates, setCandidates] = useState<Course[]>([]);

  const handleGenerate = async () => {
    setIsLoading(true);
    setCandidates([]);
    try {
      const newCourses = await Promise.all([
        generateRandomCourse(userLocation, distance, 'scenic'),
        generateRandomCourse(userLocation, distance + 1.2, 'main_road'),
        generateRandomCourse(userLocation, Math.max(1, distance - 0.5), 'scenic')
      ]);

      const candidatesWithInsights = await Promise.all(newCourses.map(async (c) => {
        const insight = await getCourseInsight(c);
        return { ...c, insight };
      }));

      setCandidates(candidatesWithInsights);
      setTab('RANDOM');
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full min-h-full bg-white p-6 md:p-12">
      <div className="max-w-5xl mx-auto pb-12">
        <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-blue-600 text-white px-2 py-0.5 rounded text-[8px] font-black uppercase italic tracking-widest">Premium</span>
              <h2 className="text-4xl md:text-5xl font-black italic tracking-tighter uppercase leading-none text-slate-950">Course Hub</h2>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              <button onClick={() => setTab('FAMOUS')} className={`px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest border-2 transition-all ${tab === 'FAMOUS' ? 'bg-black text-white border-black shadow-lg' : 'border-gray-50 text-gray-300'}`}>Shape Run</button>
              <button onClick={() => setTab('RANDOM')} className={`px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest border-2 transition-all ${tab === 'RANDOM' ? 'bg-black text-white border-black shadow-lg' : 'border-gray-50 text-gray-300'}`}>AI Generator</button>
              <button onClick={() => setTab('CREATOR')} className={`px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest border-2 transition-all ${tab === 'CREATOR' ? 'bg-black text-white border-black shadow-lg' : 'border-gray-50 text-gray-300'}`}>Course Creator</button>
            </div>
          </div>
          {isLoading && (
            <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-2xl">
               <div className="w-2 h-2 bg-blue-600 rounded-full animate-ping"></div>
               <div className="text-blue-600 font-black tracking-widest italic uppercase text-[8px]">Syncing...</div>
            </div>
          )}
        </header>

        <div className="relative z-10">
          {tab === 'FAMOUS' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in slide-in-from-bottom-5">
              {FAMOUS_COURSES.map(course => (
                <CourseCard key={course.id} course={course} onSelect={() => onSelectCourse(course)} isShapeRun />
              ))}
            </div>
          )}

          {tab === 'RANDOM' && (
            <div className="space-y-8 animate-in slide-in-from-bottom-5">
              <section className="bg-gray-50 rounded-[40px] p-8 flex flex-col md:flex-row items-center gap-8 border-2 border-gray-100 shadow-sm">
                <div className="flex-1 w-full">
                  <div className="flex justify-between mb-4">
                      <label className="text-[10px] font-black uppercase tracking-widest italic text-gray-400">Radius</label>
                      <span className="text-2xl font-black italic text-blue-600">{distance} KM</span>
                  </div>
                  <input type="range" min="1" max="21" value={distance} onChange={(e) => setDistance(Number(e.target.value))} className="w-full h-2 bg-gray-200 rounded-full appearance-none accent-blue-600 cursor-pointer" />
                </div>
                <button onClick={handleGenerate} disabled={isLoading} className="w-full md:w-auto px-10 py-5 bg-blue-600 text-white rounded-[25px] font-black italic uppercase tracking-widest shadow-lg text-xs disabled:opacity-50">
                  {isLoading ? 'WORKING...' : 'Generate Loop'}
                </button>
              </section>
              <div className="grid grid-cols-1 gap-8">
                {candidates.map(course => <CourseCard key={course.id} course={course} onSelect={() => onSelectCourse(course)} showInsight />)}
              </div>
            </div>
          )}

          {tab === 'CREATOR' && (
            <div className="max-w-3xl mx-auto text-center py-16 bg-gray-50 rounded-[50px] border-4 border-dashed border-gray-200">
              <div className="text-5xl mb-6">🎨</div>
              <h3 className="text-3xl font-black italic uppercase tracking-tighter mb-4 text-slate-950">Course Creator</h3>
              <p className="text-sm font-bold text-gray-400 uppercase italic max-w-sm mx-auto leading-relaxed mb-8 px-6">Snap pins to the best running roads automatically.</p>
              <button onClick={onEnterCreator} className="px-10 py-5 bg-black text-white rounded-[30px] font-black italic uppercase tracking-[0.2em] shadow-xl text-xs">Start Drawing</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const CourseCard = ({ course, onSelect, showInsight, isShapeRun }: any) => (
  <div onClick={onSelect} className="bg-white rounded-[40px] p-8 border-2 border-gray-50 hover:border-blue-600 transition-all cursor-pointer group shadow-lg relative overflow-hidden flex flex-col justify-between min-h-[300px]">
    <div className="relative z-20">
      <div className="flex justify-between items-start mb-6">
        <div>
          {isShapeRun && <div className="text-[8px] font-black text-blue-600 uppercase tracking-[0.3em] mb-2 italic">Shape Design</div>}
          <h3 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter mb-2 leading-none text-slate-950 group-hover:text-blue-600 transition-colors">{course.name}</h3>
          <div className="flex gap-2">
             <span className="bg-black text-white px-3 py-1 rounded-lg text-[9px] font-black italic tracking-widest uppercase">{course.distance} KM</span>
             <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-[9px] font-black italic tracking-widest uppercase">{course.type}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">Safety</div>
          <div className="text-3xl font-black text-green-600 italic leading-none">{course.score || 95}<span className="text-sm">%</span></div>
        </div>
      </div>
      {showInsight && course.insight && (
        <div className="bg-blue-50/50 p-4 rounded-3xl border border-blue-100 mb-6">
          <p className="text-sm font-bold leading-relaxed text-blue-900 italic line-clamp-3">"{course.insight}"</p>
        </div>
      )}
    </div>
    <div className="flex justify-between items-end relative z-20 mt-auto">
        <div className="flex gap-4">
            <Facility icon="🚽" label={course.poiSummary?.toilets || 0} />
            <Facility icon="📹" label={course.poiSummary?.cctv || 0} />
            <Facility icon="💧" label={course.poiSummary?.drinkingWater || 0} />
        </div>
        <div className="px-6 py-3 bg-black text-white rounded-full text-[9px] font-black uppercase tracking-widest group-hover:bg-blue-600 transition-all shadow-lg italic">Load Track</div>
    </div>
    <div className="absolute -bottom-10 -right-10 opacity-[0.02] group-hover:opacity-[0.05] transition-all duration-700 z-10">
       <ICONS.Logo className="w-[200px] h-[200px]" />
    </div>
  </div>
);

const Facility = ({ icon, label }: any) => (
  <div className="flex flex-col items-center gap-0.5">
    <span className="text-xl">{icon}</span>
    <span className="text-[7px] font-black text-slate-500 uppercase">{label} pts</span>
  </div>
);

export default CourseHub;
