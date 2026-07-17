import React, { useState } from 'react';
import { useRanger } from '../context/RangerContext';
import LandingPage from './LandingPage';
import Dashboard from './Dashboard';
import WorldMap from './WorldMap';
import CustomizeRanger from './CustomizeRanger';
import TrashGame from './TrashGame';

export default function GameWrapper() {
  const {
    activeScreen,
    setActiveScreen,
    rangerName,
    xp,
    level,
    coins,
    energy,
    maxEnergy,
    xpNeeded,
    addEnergy
  } = useRanger();

  const [hasStarted, setHasStarted] = useState(false);

  const handleStartAdventure = () => {
    setHasStarted(true);
    setActiveScreen('dashboard');
  };

  const handleLogout = () => {
    setHasStarted(false);
    setActiveScreen('landing');
  };

  const navItems = [
    { id: 'dashboard', label: 'Home', icon: '🏠', target: 'dashboard' },
    { id: 'world_map', label: 'World Map', icon: '🗺️', target: 'world_map' },
    { id: 'trash_game', label: 'Missions', icon: '🎯', target: 'trash_game' },
    { id: 'rewards', label: 'Rewards', icon: '🏆', target: 'rewards' },
    { id: 'customize', label: 'Avatar', icon: '👦', target: 'customize' },
  ];

  const handleNavClick = (id) => {
    if (id === 'rewards') {
      alert(`🏆 Rewards Summary:\n- Total XP: ${xp}\n- Coins: 🪙 ${coins}\n- Badges Unlocked: Tree Protector`);
    } else {
      setActiveScreen(id);
    }
  };

  const isCurrentActive = (id) => {
    return activeScreen === id;
  };

  // Render guest landing page directly
  if (activeScreen === 'landing') {
    return <LandingPage onStartAdventure={handleStartAdventure} />;
  }

  return (
    <div className="min-h-screen bg-[#064e3b] text-slate-100 flex flex-col antialiased font-sans">
      
      {/* 1. PERSISTENT GLOBAL HUD BAR */}
      <header className="sticky top-0 z-40 bg-[#064e3b]/95 backdrop-blur-md border-b border-emerald-850 px-6 py-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4 shadow-md select-none">
        <div className="flex items-center space-x-2">
          <div className="bg-emerald-500 text-white p-1.5 rounded-xl shadow-md border-b-2 border-emerald-700 text-sm">
            🍃
          </div>
          <span className="text-xl font-black bg-gradient-to-r from-emerald-400 to-green-300 bg-clip-text text-transparent">
            EcoQuest<span className="text-amber-400 font-extrabold">AI</span>
          </span>
        </div>

        {/* Ranger welcome sub info */}
        <div className="hidden xl:block text-center mr-auto ml-8">
          <span className="text-sm font-semibold text-emerald-200">
             Welcome, <span className="text-white font-extrabold">{rangerName}</span> | Level {level} Ranger 🤠
          </span>
        </div>

        {/* Stats metrics */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* XP Pill */}
          <div className="bg-[#022c22] border-b-2 border-emerald-950 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-inner">
            <span className="text-amber-400 font-extrabold text-xs">⭐ XP</span>
            <span className="text-[11px] font-bold text-slate-200">{xp}</span>
          </div>

          {/* Coins Pill */}
          <div className="bg-[#022c22] border-b-2 border-emerald-950 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-inner">
            <span className="text-yellow-400 font-extrabold text-xs">🪙 Coins</span>
            <span className="text-[11px] font-bold text-slate-200">{coins}</span>
          </div>

          {/* Energy Hearts */}
          <div className="bg-[#022c22] border-b-2 border-emerald-950 px-3 py-1 rounded-full flex items-center gap-2 shadow-inner">
            <span className="text-rose-500 font-extrabold text-xs">❤️ Energy</span>
            <div className="flex gap-0.5">
              {Array.from({ length: maxEnergy }).map((_, i) => (
                <span key={i} className="text-[10px]">
                  {i < energy ? '❤️' : '🖤'}
                </span>
              ))}
            </div>
            <button
              onClick={() => {
                if (!addEnergy()) {
                  alert("Needs 10 coins and energy under 5 to recharge!");
                }
              }}
              className="bg-emerald-500 hover:bg-emerald-400 text-white rounded-full w-4.5 h-4.5 flex items-center justify-center font-black text-[10px] shadow active:scale-90 select-none pb-0.5 border-b border-emerald-700"
              title="Refill 1 Energy (10 coins)"
            >
              +
            </button>
          </div>

          {/* Gear settings */}
          <button
            onClick={() => alert("Settings panel loading...")}
            className="bg-[#022c22] hover:bg-[#022c22]/80 text-emerald-300 p-1.5 rounded-xl border border-emerald-800 transition-colors text-xs"
          >
            ⚙️
          </button>
        </div>
      </header>

      {/* 2. BODY SECTION (SIDEBAR + MAIN VIEWPORT) */}
      <div className="flex-1 flex flex-col md:flex-row relative">
        
        {/* DESKTOP LEFT SIDEBAR */}
        <aside className="hidden md:flex md:w-60 bg-[#022c22] border-r border-emerald-950 flex-col p-5 space-y-6 select-none">
          <nav className="flex-1 space-y-1.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.target)}
                className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  isCurrentActive(item.target)
                    ? 'bg-emerald-700/80 text-emerald-100 border-l-4 border-emerald-400 shadow-md'
                    : 'text-emerald-300/70 hover:bg-emerald-950 hover:text-emerald-100'
                }`}
              >
                <span className="text-base">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="pt-4 border-t border-emerald-900/60">
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs font-bold text-red-400 hover:bg-red-950/40 transition-colors"
            >
              <span>🚪</span>
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* SCROLLABLE MAIN GAME PORT */}
        <main className="flex-1 bg-[#047857]/90 p-4 md:p-6 overflow-y-auto flex flex-col">
          {activeScreen === 'dashboard' && (
            <Dashboard onLogout={handleLogout} />
          )}

          {activeScreen === 'world_map' && (
            <WorldMap />
          )}

          {activeScreen === 'customize' && (
            <CustomizeRanger />
          )}

          {activeScreen === 'trash_game' && (
            <TrashGame />
          )}
        </main>

      </div>

      {/* 3. MOBILE BOTTOM PERSISTENT TABS */}
      <div className="bg-[#15803d] border-t-4 border-emerald-800 py-3 px-4 sticky bottom-0 z-50 shadow-2xl flex justify-center md:hidden select-none">
        <div className="w-full max-w-sm bg-white rounded-2xl flex justify-between p-1.5 border border-emerald-100 shadow-md">
          {navItems.map((item) => {
            const active = isCurrentActive(item.target);
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.target)}
                className={`flex-1 flex flex-col items-center justify-center py-2 rounded-xl font-black text-[9px] transition-all active:scale-95 ${
                  active
                    ? 'bg-[#15803d] text-white shadow'
                    : 'text-[#15803d]/70 hover:bg-emerald-50'
                }`}
              >
                <span className="text-base mb-0.5">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}
