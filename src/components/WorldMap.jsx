import React from 'react';
import { useRanger } from '../context/RangerContext';

const mapZones = [
  {
    id: 'forest',
    name: 'Whispering Forest',
    icon: '🌲',
    x: '22%',
    y: '52%',
    locked: false,
    completed: true,
    desc: 'Mission 4: Forest Cleanup. Keep the woodland clean!',
    targetScreen: 'trash_game'
  },
  {
    id: 'coral',
    name: 'Coral Island',
    icon: '🏝️',
    x: '52%',
    y: '22%',
    locked: true,
    completed: false,
    desc: 'Mission 8: Coral Revitalization. Unlocks at Level 10.'
  },
  {
    id: 'desert',
    name: 'Solar Desert',
    icon: '🌵',
    x: '38%',
    y: '78%',
    locked: true,
    completed: false,
    desc: 'Mission 12: Solar Grid Setup. Unlocks at Level 12.'
  },
  {
    id: 'city',
    name: 'Green City',
    icon: '🏙️',
    x: '75%',
    y: '58%',
    locked: true,
    completed: false,
    desc: 'Mission 15: Urban Recycling. Unlocks at Level 15.'
  },
  {
    id: 'mountain',
    name: 'Ice Mountain',
    icon: '🏔️',
    x: '15%',
    y: '25%',
    locked: true,
    completed: false,
    desc: 'Mission 18: Glacier Monitoring. Unlocks at Level 18.'
  },
  {
    id: 'volcano',
    name: 'Volcano Valley',
    icon: '🌋',
    x: '62%',
    y: '85%',
    locked: true,
    completed: false,
    desc: 'Mission 22: Geothermal Control. Unlocks at level 20.'
  }
];

export default function WorldMap() {
  const { setActiveScreen, coins, energy, useEnergy } = useRanger();
  const [hoveredZone, setHoveredZone] = React.useState(null);

  const handleZoneClick = (zone) => {
    if (zone.locked) return;
    if (energy <= 0) {
      alert("No energy left! Restore energy in the Home tab using Coins.");
      return;
    }
    useEnergy(1);
    setActiveScreen(zone.targetScreen);
  };

  return (
    <div className="bg-[#0f172a] rounded-3xl p-6 border-4 border-[#022c22] shadow-2xl flex-1 flex flex-col min-h-[520px] select-none text-slate-100 relative">
      
      {/* Header Info */}
      <div className="flex justify-between items-center bg-[#022c22] p-4 rounded-2xl border border-emerald-900 shadow-md mb-6">
        <div>
          <h2 className="text-2xl font-black text-white flex items-center gap-2">
            🗺️ World Map
          </h2>
          <p className="text-xs text-emerald-350">
            Select a region to start your environmental mission!
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-emerald-950 px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-bold text-emerald-300">
            ⚡ Energy: {energy}/5
          </div>
          <button 
            onClick={() => setActiveScreen('dashboard')}
            className="rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 border-b-2 border-amber-700 px-4 py-2 text-xs font-extrabold text-slate-900 shadow-md active:scale-95 transition-all"
          >
            ↩ Home Panel
          </button>
        </div>
      </div>

      {/* Main Map Container */}
      <div className="relative flex-1 bg-[#1e293b]/90 rounded-2xl border-4 border-slate-800 shadow-inner overflow-hidden flex items-center justify-center min-h-[400px]">
        
        {/* Cartoon Water & Island Graphic Background */}
        <div className="absolute inset-0 bg-[#0ea5e9]/40 opacity-75 backdrop-blur-[1px]"></div>
        
        {/* Stylized Island Grid lines or land draw maps */}
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" className="absolute inset-0 w-full h-full -z-10 pointer-events-none">
          {/* Paths connecting the levels */}
          <path d="M 176 125 Q 180 200 176 260 T 304 390 T 496 425 T 600 290 T 560 110" fill="none" stroke="#22c55e" strokeWidth="8" strokeDasharray="12 8" opacity="0.6"/>
          
          {/* Big Green Landmasses */}
          <path d="M-50 300 Q150 150 250 280 T150 480 Z" fill="#22c55e" opacity="0.75" />
          <path d="M350 50 Q520 200 480 300 T650 350 Z" fill="#22c55e" opacity="0.7" />
          <path d="M250 400 Q400 300 500 450 Z" fill="#84cc16" opacity="0.65" />
          <path d="M600 80 Q760 120 720 280 T750 490 Z" fill="#15803d" opacity="0.8" />
        </svg>

        {/* Level Pins */}
        {mapZones.map((zone) => (
          <div
            key={zone.id}
            className="absolute z-20 cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
            style={{ left: zone.x, top: zone.y }}
            onMouseEnter={() => setHoveredZone(zone)}
            onMouseLeave={() => setHoveredZone(null)}
            onClick={() => handleZoneClick(zone)}
          >
            {/* Pulsing indicator if unlocked */}
            {!zone.locked && (
              <span className="absolute inset-0 rounded-full bg-emerald-400 opacity-60 animate-ping scale-150"></span>
            )}
            
            {/* The Badge */}
            <div className={`relative flex items-center justify-center w-14 h-14 rounded-full border-4 shadow-xl transition-all select-none hover:scale-110 active:scale-95 ${
              zone.locked 
                ? 'bg-slate-700/80 border-slate-500 cursor-not-allowed opacity-80' 
                : 'bg-emerald-500 border-yellow-300 text-white cursor-pointer'
            }`}>
              <span className="text-2xl">{zone.icon}</span>
              
              {/* Checkmark or Lock overlay */}
              {!zone.locked && zone.completed && (
                <span className="absolute -top-1.5 -right-1 text-xs bg-emerald-600 border border-yellow-300 rounded-full w-5 h-5 flex items-center justify-center text-white font-extrabold shadow-md">
                   ✓
                </span>
              )}
              {zone.locked && (
                <span className="absolute -top-1.5 -right-1 text-xs bg-slate-800 border border-slate-600 rounded-full w-5 h-5 flex items-center justify-center text-slate-300 font-extrabold shadow-md">
                   🔒
                </span>
              )}
            </div>
            
            {/* Title tag below the level marker */}
            <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-900/85 px-2.5 py-0.5 rounded-full border border-slate-800 text-[10px] sm:text-xs font-black shadow-md">
              {zone.name}
            </div>
          </div>
        ))}

        {/* Sprout (cute visual helper robot mascot) */}
        <div className="absolute bottom-4 left-4 bg-slate-900/80 p-3 rounded-2xl border border-slate-850 max-w-[200px] flex gap-2.5 items-center">
          <svg width="24" height="24" viewBox="0 0 64 64" fill="none">
            <path d="M32 2C32 2 34 8 36 10C38 12 42 12 42 12C42 12 38 14 36 17C34 20 32 24 32 24C32 24 30 20 28 17C26 14 22 12 22 12C22 12 26 12 28 10Z" fill="#22c55e" />
            <ellipse cx="28" cy="32" rx="2" ry="2" fill="#38bdf8" />
            <ellipse cx="36" cy="32" rx="2" ry="2" fill="#38bdf8" />
            <rect x="18" y="24" width="28" height="22" rx="6" fill="#f8fafc" stroke="#94a3b8" />
          </svg>
          <div className="text-[10px] text-emerald-300 font-bold leading-tight">
            Click on <span className="text-yellow-400">{mapZones.find(z => !z.locked).name}</span> to start your mission!
          </div>
        </div>
      </div>

      {/* Description Hover Card */}
      <div className="mt-4 bg-[#022c22] border border-emerald-900/60 p-4 rounded-xl min-h-[72px] flex flex-col justify-center text-center">
        {hoveredZone ? (
          <div>
            <h4 className="font-extrabold text-sm text-yellow-400">{hoveredZone.name}</h4>
            <p className="text-xs text-slate-300 mt-1">{hoveredZone.desc}</p>
          </div>
        ) : (
          <p className="text-xs text-emerald-250 italic">Hover over any mission zone marker to read details</p>
        )}
      </div>

    </div>
  );
}
