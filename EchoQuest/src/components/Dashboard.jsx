import React from 'react';
import { useRanger } from '../context/RangerContext';
import RangerAvatar from './RangerAvatar';

export default function Dashboard({ onLogout }) {
  const {
    setActiveScreen,
    rangerName,
    xp,
    level,
    xpNeeded,
    equipped,
    activeMission
  } = useRanger();

  return (
    <div className="grid gap-6 lg:grid-cols-12 flex-1 animate-fade-in select-none">
      
      {/* AVATAR HERO PANEL (Left 7 cols) */}
      <div className="lg:col-span-7 bg-emerald-900/80 rounded-3xl p-6 border border-emerald-850 shadow-xl flex flex-col justify-between min-h-[380px] relative overflow-hidden">
        
        {/* Forest tree theme backing */}
        <div className="absolute right-4 bottom-0 w-32 h-48 bg-emerald-950/20 rounded-t-[50%] -z-10"></div>
        
        <div className="flex justify-between items-start">
          <span className="bg-emerald-950/60 border border-emerald-800 text-emerald-250 text-xs font-semibold py-1 px-3 rounded-full">
            Level progress
          </span>
          <span className="text-emerald-350 text-2xl font-black">🌳</span>
        </div>

        {/* Central Character displays side by side */}
        <div className="flex items-center justify-center gap-12 my-6">
          
          {/* Ranger Avatar */}
          <div className="relative group cursor-pointer" onClick={() => setActiveScreen('customize')}>
            <RangerAvatar
              hat={equipped.hat}
              outfit={equipped.outfit}
              backpack={equipped.backpack}
              scale={1.15}
            />
            {/* Floating edit capsule */}
            <span className="absolute -bottom-2 translate-y-1/2 left-1/2 -translate-x-1/2 bg-amber-405 text-slate-900 font-extrabold text-[10px] px-2 py-0.5 rounded-full border border-amber-600 shadow-md group-hover:scale-105 transition-transform flex items-center gap-1">
              ✏️ Customize
            </span>
          </div>

          {/* Sprout (Mascot Robot) */}
          <div className="flex flex-col items-center animate-bounce duration-1000">
            <svg width="48" height="48" viewBox="0 0 64 64" fill="none">
              <path d="M32 2C32 2 34 8 36 10C38 12 42 12 42 12C42 12 38 14 36 17C34 20 32 24 32 24C32 24 30 20 28 17C26 14 22 12 22 12C22 12 26 12 28 10C30 8 32 2 32 2Z" fill="#22c55e" />
              <rect x="30" y="16" width="4" height="8" fill="#475569" />
              <rect x="18" y="22" width="28" height="24" rx="10" fill="#f8fafc" stroke="#64748b" strokeWidth="2" />
              <rect x="22" y="26" width="20" height="13" rx="6" fill="#0f172a" />
              <circle cx="28" cy="32" r="2" fill="#38bdf8" />
              <circle cx="36" cy="32" r="2" fill="#38bdf8" />
              <ellipse cx="32" cy="49" rx="8" ry="5" fill="#f8fafc" stroke="#64748b" strokeWidth="2" />
            </svg>
            <span className="mt-2 text-[10px] bg-emerald-950/60 font-bold px-2 py-0.5 rounded-full text-emerald-300">
              Sprout AI
            </span>
          </div>

        </div>

        {/* Level progress bar info */}
        <div className="space-y-2 mt-4 bg-emerald-950/40 p-4 rounded-2xl border border-emerald-900/60">
          <div className="flex items-center justify-between text-sm font-extrabold text-emerald-200">
            <div className="flex items-center gap-1.5">
              <span className="bg-purple-600 text-white rounded-lg w-7 h-7 flex items-center justify-center font-bold text-xs shadow-md border-b-2 border-purple-800">
                {level}
              </span>
              <span>Level {level} Ranger</span>
            </div>
            <span>{xp} / {xpNeeded} XP</span>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-emerald-950 h-5 rounded-full p-0.5 overflow-hidden shadow-inner border border-emerald-900">
              <div
                className="bg-gradient-to-r from-green-400 to-emerald-500 h-full rounded-full shadow-inner transition-all duration-500 ease-out"
                style={{ width: `${Math.min(100, (xp / xpNeeded) * 100)}%` }}
              />
            </div>
            <span className="text-xl animate-pulse cursor-pointer" title="Gift rewards!" onClick={() => alert("Keep playing to redeem level chest rewards!")}>🎁</span>
          </div>
        </div>

      </div>

      {/* CONTINUE ADVENTURE PANEL (Right 5 cols) */}
      <div className="lg:col-span-5 bg-emerald-900/80 rounded-3xl p-6 border border-emerald-850 shadow-xl flex flex-col justify-between">
        
        <div className="flex items-center justify-between border-b border-emerald-800/60 pb-3">
          <h3 className="font-extrabold text-sm uppercase tracking-wider text-emerald-300">
            Active Mission
          </h3>
          <span className="bg-amber-400/20 text-yellow-300 text-[10px] font-black tracking-wide px-2.5 py-0.5 rounded-full uppercase border border-yellow-400/20">
            {activeMission.difficulty}
          </span>
        </div>

        {/* Forest Cleanup card mockup */}
        <div className="my-5 bg-[#022c22]/50 p-4 rounded-2xl border border-emerald-950 flex gap-4 items-center relative overflow-hidden">
          <div className="absolute top-2 right-2 text-xs opacity-20 select-none">🦝</div>
          <div className="text-4xl bg-emerald-950/60 w-16 h-16 rounded-xl flex items-center justify-center border border-emerald-900">
            🦝
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-white text-base">{activeMission.name}</h4>
            <p className="text-xs text-emerald-300/80">Mission 4: Whispering Forest</p>
            
            {/* Progress state */}
            <div className="mt-3.5 space-y-1">
              <div className="flex justify-between text-[11px] font-black text-emerald-200">
                <span>Cleanup Progress</span>
                <span>{activeMission.progress}%</span>
              </div>
              <div className="w-full bg-emerald-950 h-3 rounded-full overflow-hidden p-0.5 border border-emerald-900">
                <div
                  className="bg-emerald-400 h-full rounded-full transition-all duration-300"
                  style={{ width: `${activeMission.progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Continue button */}
        <button
          onClick={() => setActiveScreen('trash_game')}
          className="w-full rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 border-b-4 border-emerald-850 px-6 py-4 font-black text-white text-md shadow-lg hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          🎮 Continue Mission
        </button>

      </div>

      {/* WOOD PANEL NAVIGATION GRID (Bottom 12 cols) */}
      <div className="lg:col-span-12 bg-gradient-to-b from-[#fed7aa] to-[#d97706] rounded-3xl p-6 shadow-xl border-t-4 border-amber-300 border-b-8 border-amber-800 grid gap-4 grid-cols-2 md:grid-cols-4">
        
        <button onClick={() => alert("Opening Daily Challenges!")} className="bg-amber-100 hover:bg-white text-amber-900 p-4 rounded-2xl border-b-4 border-amber-300 flex flex-col items-center justify-center text-center space-y-2 active:scale-95 transition-all shadow-md">
          <span className="text-3xl">📅</span>
          <span className="font-extrabold text-sm">Daily Challenge</span>
        </button>

        <button onClick={() => alert("Opening Rewards Vault!")} className="bg-amber-100 hover:bg-white text-amber-900 p-4 rounded-2xl border-b-4 border-amber-300 flex flex-col items-center justify-center text-center space-y-2 active:scale-95 transition-all shadow-md">
          <span className="text-3xl">🎁</span>
          <span className="font-extrabold text-sm">My Rewards</span>
        </button>

        <button onClick={() => alert("My Pets feature coming soon!")} className="bg-amber-100 hover:bg-white text-amber-900 p-4 rounded-2xl border-b-4 border-amber-300 flex flex-col items-center justify-center text-center space-y-2 active:scale-95 transition-all shadow-md">
          <span className="text-3xl">🦊</span>
          <span className="font-extrabold text-sm">My Pet</span>
        </button>

        <button onClick={() => setActiveScreen('customize')} className="bg-amber-100 hover:bg-white text-amber-900 p-4 rounded-2xl border-b-4 border-amber-300 flex flex-col items-center justify-center text-center space-y-2 active:scale-95 transition-all shadow-md">
          <span className="text-3xl">🏪</span>
          <span className="font-extrabold text-sm">Shop Stall</span>
        </button>

      </div>

    </div>
  );
}
