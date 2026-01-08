
import React from 'react';
import { StarRunner, Course } from './types';

export const APP_NAME = "RunPick";

export const STARS: StarRunner[] = [
  { id: 'minguk', name: 'Kim Kuk-young', shortName: 'KIM', category: 'Athlete', pace: 3.2, speed: 18.5, image: 'https://images.unsplash.com/photo-1486218119243-13883505764c?auto=format&fit=crop&w=400&q=80' },
  { id: 'v', name: 'BTS V', shortName: 'V', category: 'Idol', pace: 4.5, speed: 13.5, image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80' }, 
  { id: 'jihyo', name: 'TWICE Jihyo', shortName: 'JIHYO', category: 'Idol', pace: 5.7, speed: 10.5, image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80' },
  { id: 'kipchoge', name: 'Eliud Kipchoge', shortName: 'ELIUD', category: 'Athlete', pace: 2.8, speed: 21.4, image: 'https://images.unsplash.com/photo-1594882645126-14020914d58d?auto=format&fit=crop&w=400&q=80' },
];

export const FAMOUS_COURSES: Course[] = [
  {
    id: 'f-sangam-kangaroo',
    name: 'Sangam Kangaroo Run',
    distance: 5.7,
    type: 'famous',
    geometry: [
      {lat: 37.564533, lng: 126.895711}, {lat: 37.564497, lng: 126.894042}, {lat: 37.565599, lng: 126.892012},
      {lat: 37.565785, lng: 126.891092}, {lat: 37.564283, lng: 126.889423}, {lat: 37.562774, lng: 126.888223},
      {lat: 37.562781, lng: 126.887989}, {lat: 37.564419, lng: 126.887871}, {lat: 37.566199, lng: 126.889396},
      {lat: 37.566557, lng: 126.889441}, {lat: 37.566700, lng: 126.889477}, {lat: 37.568981, lng: 126.887808},
      {lat: 37.569138, lng: 126.887104}, {lat: 37.566922, lng: 126.888331}, {lat: 37.565420, lng: 126.886861},
      {lat: 37.565434, lng: 126.886599}, {lat: 37.568302, lng: 126.881989}, {lat: 37.566621, lng: 126.884705},
      {lat: 37.569095, lng: 126.887050}, {lat: 37.569174, lng: 126.887023}, {lat: 37.569632, lng: 126.885661},
      {lat: 37.571684, lng: 126.883766}, {lat: 37.571684, lng: 126.883532}, {lat: 37.571627, lng: 126.883396},
      {lat: 37.570089, lng: 126.881177}, {lat: 37.570261, lng: 126.881141}, {lat: 37.572435, lng: 126.883099},
      {lat: 37.572707, lng: 126.883198}, {lat: 37.573994, lng: 126.883306}, {lat: 37.573314, lng: 126.884226},
      {lat: 37.572699, lng: 126.884470}, {lat: 37.572206, lng: 126.885156}, {lat: 37.571098, lng: 126.887294},
      {lat: 37.570168, lng: 126.888683}, {lat: 37.569832, lng: 126.889134}, {lat: 37.566558, lng: 126.891436},
      {lat: 37.566286, lng: 126.891409}, {lat: 37.565968, lng: 126.891109}, {lat: 37.564641, lng: 126.893909},
      {lat: 37.564624, lng: 126.895712}
    ],
    poiSummary: { crosswalks: 12, toilets: 4, cctv: 22, drinkingWater: 3 },
    score: 98
  },
  {
    id: 'f-gwangjin-gangdong',
    name: 'Gwangjin-Gangdong Loop',
    distance: 4.8,
    type: 'famous',
    geometry: [
      {lat: 37.542845, lng: 127.119323},
      {lat: 37.543927, lng: 127.107638},
      {lat: 37.537654, lng: 127.099954},
      {lat: 37.529542, lng: 127.108366},
      {lat: 37.535419, lng: 127.111048},
      {lat: 37.542845, lng: 127.119323}
    ],
    poiSummary: { crosswalks: 8, toilets: 2, cctv: 12, drinkingWater: 1 },
    score: 94
  },
  {
    id: 'f-yeouido',
    name: 'Yeouido Baguette',
    distance: 2.5,
    type: 'famous',
    geometry: [
      {lat: 37.524631, lng: 126.920347}, {lat: 37.525025, lng: 126.920811}, {lat: 37.524506, lng: 126.921273},
      {lat: 37.526565, lng: 126.924770}, {lat: 37.527228, lng: 126.925661}, {lat: 37.527645, lng: 126.926541},
      {lat: 37.528164, lng: 126.927034}, {lat: 37.528683, lng: 126.927935}, {lat: 37.529007, lng: 126.927925},
      {lat: 37.529262, lng: 126.927764}, {lat: 37.529483, lng: 126.927431}, {lat: 37.529424, lng: 126.926605},
      {lat: 37.528896, lng: 126.925607}, {lat: 37.527552, lng: 126.923483}, {lat: 37.525637, lng: 126.920436},
      {lat: 37.523527, lng: 126.917110}, {lat: 37.5231356, lng: 126.9169813}, {lat: 37.522753, lng: 126.917185},
      {lat: 37.522480, lng: 126.918001}, {lat: 37.524463, lng: 126.921230}, {lat: 37.525008, lng: 126.920801},
      {lat: 37.524631, lng: 126.920347}
    ],
    poiSummary: { crosswalks: 4, toilets: 3, cctv: 18, drinkingWater: 2 },
    score: 95
  },
  {
    id: 'f-olympic',
    name: 'Olympic Park Loop',
    distance: 4.3,
    type: 'famous',
    geometry: [
      {lat: 37.518741, lng: 127.116319}, {lat: 37.519469, lng: 127.115656}, {lat: 37.519995, lng: 127.114329},
      {lat: 37.525439, lng: 127.117544}, {lat: 37.525541, lng: 127.120274}, {lat: 37.525986, lng: 127.122928},
      {lat: 37.521311, lng: 127.133594}, {lat: 37.512095, lng: 127.127850}, {lat: 37.516544, lng: 127.115999},
      {lat: 37.517303, lng: 127.116496}, {lat: 37.518305, lng: 127.116075}, {lat: 37.518741, lng: 127.116319}
    ],
    poiSummary: { crosswalks: 6, toilets: 8, cctv: 45, drinkingWater: 5 },
    score: 99
  },
  {
    id: 'f-cheonggye',
    name: 'Cheonggyecheon 3K',
    distance: 3.0,
    type: 'famous',
    geometry: [
      {lat: 37.569330, lng: 126.977567}, {lat: 37.569005, lng: 126.982744}, {lat: 37.568277, lng: 126.987566},
      {lat: 37.569065, lng: 126.997825}, {lat: 37.569733, lng: 127.002009}, {lat: 37.569875, lng: 127.009588}
    ],
    poiSummary: { crosswalks: 0, toilets: 4, cctv: 30, drinkingWater: 6 },
    score: 97
  },
  {
    id: 'f-gyeongbokgung',
    name: 'Gyeongbokgung Loop',
    distance: 2.4,
    type: 'famous',
    geometry: [
      {lat: 37.576207, lng: 126.976963}, {lat: 37.576020, lng: 126.979152}, {lat: 37.576411, lng: 126.979388},
      {lat: 37.579190, lng: 126.979511}, {lat: 37.581073, lng: 126.980170}, {lat: 37.582417, lng: 126.980145},
      {lat: 37.582984, lng: 126.979864}, {lat: 37.583428, lng: 126.979213}, {lat: 37.583813, lng: 126.977006},
      {lat: 37.583550, lng: 126.974097}, {lat: 37.583186, lng: 126.973612}, {lat: 37.580597, lng: 126.973702},
      {lat: 37.575926, lng: 126.974365}, {lat: 37.576207, lng: 126.976963}
    ],
    poiSummary: { crosswalks: 8, toilets: 5, cctv: 40, drinkingWater: 2 },
    score: 96
  },
  {
    id: 'f-seokchon-lake',
    name: 'Seokchon Lake 8',
    distance: 2.6,
    type: 'famous',
    geometry: [
      {lat: 37.5130561, lng: 127.1068340}, {lat: 37.5128993, lng: 127.1062471}, {lat: 37.512712, lng: 127.105922},
      {lat: 37.511926, lng: 127.104670}, {lat: 37.511420, lng: 127.103183}, {lat: 37.511017, lng: 127.102827},
      {lat: 37.510590, lng: 127.102887}, {lat: 37.510216, lng: 127.103199}, {lat: 37.509776, lng: 127.102470},
      {lat: 37.510155, lng: 127.102043}, {lat: 37.510267, lng: 127.101696}, {lat: 37.509806, lng: 127.099922},
      {lat: 37.508971, lng: 127.098302}, {lat: 37.508566, lng: 127.098015}, {lat: 37.507390, lng: 127.097878},
      {lat: 37.507140, lng: 127.098134}, {lat: 37.507042, lng: 127.099158}, {lat: 37.507872, lng: 127.101556},
      {lat: 37.508565, lng: 127.102710}, {lat: 37.508829, lng: 127.102871}, {lat: 37.509259, lng: 127.102833},
      {lat: 37.509315, lng: 127.102809}, {lat: 37.509543, lng: 127.102646}, {lat: 37.509986, lng: 127.103385},
      {lat: 37.509582, lng: 127.103875}, {lat: 37.509555, lng: 127.104133}, {lat: 37.509625, lng: 127.104428},
      {lat: 37.511163, lng: 127.106549}, {lat: 37.512044, lng: 127.107327}, {lat: 37.512509, lng: 127.107436},
      {lat: 37.512899, lng: 127.107245}, {lat: 37.5130561, lng: 127.1068340}
    ],
    poiSummary: { crosswalks: 2, toilets: 6, cctv: 35, drinkingWater: 4 },
    score: 97
  }
];

export const ICONS = {
  Logo: (props: any) => (
    <svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <defs>
        <linearGradient id="premium-grad-v4" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0062FF" />
          <stop offset="100%" stopColor="#00D1FF" />
        </linearGradient>
      </defs>
      <circle cx="256" cy="256" r="240" fill="url(#premium-grad-v4)" />
      <path d="M160 380V160H260C320 160 350 190 350 240C350 290 320 320 260 320H160" stroke="white" strokeWidth="40" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M240 320L360 400" stroke="white" strokeWidth="40" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="260" cy="240" r="40" fill="white" />
    </svg>
  ),
  Menu: (props: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" {...props}>
      <line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="6" x2="20" y2="6" /><line x1="4" y1="18" x2="20" y2="18" />
    </svg>
  ),
  Location: (props: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
    </svg>
  ),
  Route: (props: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" {...props}>
      <path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" />
    </svg>
  ),
  Profile: (props: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" {...props}>
      <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" /><circle cx="12" cy="7" r="4" />
    </svg>
  ),
  Community: (props: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" {...props}>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  Plus: (props: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" {...props}>
      <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
  Back: (props: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" {...props}>
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  ),
  Trash: (props: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
      <line x1="10" y1="11" x2="10" y2="17"></line>
      <line x1="14" y1="11" x2="14" y2="17"></line>
    </svg>
  ),
};
