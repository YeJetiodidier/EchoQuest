import React, { useState } from 'react';
import { useRanger } from '../context/RangerContext';
import RangerAvatar from './RangerAvatar';

export default function CustomizeRanger() {
  const {
    setActiveScreen,
    coins,
    inventory,
    equipped,
    buyItem,
    equipItem
  } = useRanger();

  const [activeTab, setActiveTab] = useState('hats'); // hats, outfits, backpacks

  const categories = [
    { id: 'hats', label: 'Hats', icon: '🤠' },
    { id: 'outfits', label: 'Outfits', icon: '👕' },
    { id: 'backpacks', label: 'Backpacks', icon: '🎒' }
  ];

  const handleItemAction = (item) => {
    if (item.owned) {
      equipItem(activeTab, item.id);
    } else {
      if (coins >= item.cost) {
        buyItem(activeTab, item.id, item.cost);
      } else {
        alert("Not enough coins! Play the Trash game to earn more! 🪙");
      }
    }
  };

  const currentItems = inventory[activeTab] || [];

  return (
    <div className="bg-[#0f172a] rounded-3xl p-6 border-4 border-[#022c22] shadow-2xl flex-1 flex flex-col md:flex-row gap-6 min-h-[520px] select-none text-slate-100 relative">
      
      {/* LEFT ASPECT: PREVIEW (5 cols on grid) */}
      <div className="flex-1 md:max-w-xs bg-slate-900/60 rounded-2xl border border-slate-800 p-6 flex flex-col items-center justify-between min-h-[300px]">
        <div className="w-full flex justify-between items-center pb-3 border-b border-slate-800">
          <span className="text-xs font-bold text-[#fbbf24] uppercase tracking-wider">Preview Outfit</span>
          <span className="text-sm">🤠</span>
        </div>

        {/* Ranger Preview */}
        <div className="my-8 relative flex items-center justify-center bg-gradient-to-b from-sky-400/10 to-emerald-500/10 rounded-full w-48 h-48 border border-slate-700/50 shadow-inner">
          <RangerAvatar
            hat={equipped.hat}
            outfit={equipped.outfit}
            backpack={equipped.backpack}
            scale={1.25}
            className="transform -translate-y-2"
          />
        </div>

        {/* Currency balance */}
        <div className="bg-[#022c22] border-b-2 border-emerald-950 px-5 py-2.5 rounded-2xl flex items-center justify-center gap-2 w-full font-bold shadow-md">
          <span className="text-yellow-400 text-lg">コイン 🪙</span>
          <span className="text-white text-base">{coins}</span>
        </div>
      </div>

      {/* RIGHT ASPECT: SHOP AND SELECTION */}
      <div className="flex-1 flex flex-col justify-between">
        
        {/* Category Tabs */}
        <div>
          <div className="flex gap-2 mb-4 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-850">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-extrabold text-xs sm:text-sm transition-all border-b-2 ${
                  activeTab === cat.id
                    ? 'bg-emerald-600 text-white border-emerald-700 shadow-md'
                    : 'text-slate-400 hover:text-white border-transparent'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Items Shop Grid */}
          <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 max-h-[300px] overflow-y-auto pr-1">
            {currentItems.map((item) => {
              const isEquipped = equipped[activeTab.replace(/s$/, '')] === item.id;
              
              return (
                <div
                  key={item.id}
                  className={`bg-slate-905 border-2 rounded-2xl p-3.5 flex items-center justify-between gap-4 transition-all ${
                    isEquipped 
                      ? 'border-emerald-500 bg-emerald-950/20' 
                      : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl font-bold shadow-inner" style={{ backgroundColor: `${item.color}33`, color: item.color }}>
                      ⚙️
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm">{item.name}</h4>
                      <p className="text-[10px] text-slate-400">
                        {item.owned ? 'Owned' : `Cost: 🪙 ${item.cost}`}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleItemAction(item)}
                    disabled={!item.owned && coins < item.cost}
                    className={`px-3 py-1.5 rounded-xl font-black text-xs transition-all shadow border-b-2 active:scale-95 disabled:opacity-50 disabled:pointer-events-none ${
                      isEquipped
                        ? 'bg-emerald-600 border-emerald-800 text-white cursor-default pointer-events-none'
                        : item.owned
                        ? 'bg-indigo-600 border-indigo-805 text-white hover:brightness-105'
                        : 'bg-amber-400 border-amber-605 text-slate-900 hover:brightness-105'
                    }`}
                  >
                    {isEquipped ? 'Equipped' : item.owned ? 'Equip' : `Buy`}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Keep looks / Save Bottom Bar */}
        <div className="flex justify-end gap-3 mt-6 border-t border-slate-800 pt-4">
          <button
            onClick={() => setActiveScreen('dashboard')}
            className="rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 border-b-4 border-emerald-850 px-8 py-3.5 font-black text-sm text-white shadow-lg hover:brightness-105 active:scale-95 transition-all text-center"
          >
            💾 Save Ranger Look
          </button>
        </div>

      </div>

    </div>
  );
}
