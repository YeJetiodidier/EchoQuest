import React, { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import { useRanger } from '../context/RangerContext';
import TrashGameScene from '../game/TrashGameScene';

export default function TrashGame() {
  const { setActiveScreen, addXP, addCoins, setActiveMission } = useRanger();
  const gameRef = useRef(null);
  
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [gameState, setGameState] = useState('playing'); // playing, won, lost

  useEffect(() => {
    if (gameRef.current) return;

    const config = {
      type: Phaser.AUTO,
      width: 800,
      height: 480,
      parent: 'game-canvas-container',
      backgroundColor: '#0f172a',
      physics: {
        default: 'arcade',
        arcade: { debug: false }
      },
      scene: [TrashGameScene]
    };

    const game = new Phaser.Game(config);
    gameRef.current = game;

    // Start scene with callbacks
    const setupGameScene = () => {
      if (game.scene.keys.TrashGameScene) {
        game.scene.start('TrashGameScene', {
          onWin: () => {
            setGameState('won');
          },
          onLose: () => {
            setGameState('lost');
          },
          onScoreChange: (currScore) => {
            setScore(currScore);
          },
          onHeartsChange: (currHearts) => {
            setHearts(currHearts);
          }
        });
      } else {
        setTimeout(setupGameScene, 50);
      }
    };
    
    setupGameScene();

    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
    };
  }, []);

  const handleCollectRewards = () => {
    addXP(150);
    addCoins(50);
    setActiveMission(prev => ({
      ...prev,
      progress: 100
    }));
    setActiveScreen('dashboard');
  };

  const handleRestart = () => {
    setScore(0);
    setHearts(3);
    setGameState('playing');
    
    if (gameRef.current) {
      gameRef.current.scene.scenes[0].scene.restart({
        onWin: () => setGameState('won'),
        onLose: () => setGameState('lost'),
        onScoreChange: (s) => setScore(s),
        onHeartsChange: (h) => setHearts(h)
      });
    }
  };

  return (
    <div className="bg-[#0f172a] rounded-3xl p-6 border-4 border-[#022c22] shadow-2xl flex-1 flex flex-col min-h-[520px] select-none text-slate-100 relative">
      
      {/* Top Header Bar */}
      <div className="flex justify-between items-center bg-[#022c22] p-4 rounded-2xl border border-emerald-900 shadow-md mb-4 z-10">
        <div>
          <h2 className="text-xl font-black text-white flex items-center gap-2">
            🦝 Whispering Forest Cleanup
          </h2>
          <p className="text-xs text-emerald-350">
            Drag files/items into appropriate bins to earn badges!
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="bg-slate-900 px-3 py-1 text-xs font-bold rounded-lg border border-slate-800 text-yellow-400">
             Items Sorted: {score}/5
          </div>
          <div className="flex gap-0.5 text-lg">
             {Array.from({ length: 3 }).map((_, i) => (
               <span key={i}>{i < hearts ? '❤️' : '🖤'}</span>
             ))}
          </div>
          <button
            onClick={() => setActiveScreen('world_map')}
            className="rounded-xl border border-emerald-800 bg-emerald-950/70 hover:bg-emerald-900 px-3.5 py-1.5 text-xs font-bold text-emerald-300"
          >
            🏳️ Retreat
          </button>
        </div>
      </div>

      {/* Phaser Canvas container */}
      <div className="relative flex-1 bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 shadow-inner flex items-center justify-center min-h-[440px]">
        
        {/* Actual game canvas wrapper */}
        <div id="game-canvas-container" className="w-full h-full max-w-[800px] max-h-[480px]"></div>

        {/* CELEBRATION MODAL: MISSION COMPLETE */}
        {gameState === 'won' && (
          <div className="absolute inset-0 bg-[#022c22]/90 backdrop-blur-md z-30 flex items-center justify-center p-6 animate-fade-in">
            <div className="bg-gradient-to-b from-emerald-850 to-emerald-950 border-4 border-yellow-400 max-w-md w-full rounded-[2.5rem] p-6 text-center shadow-2xl relative overflow-hidden">
              
              {/* Confetti or Stars SVG Background decoration */}
              <div className="text-6xl animate-bounce mb-2">🎉</div>
              
              <h3 className="text-3xl font-black text-yellow-300 uppercase tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                Mission Complete!
              </h3>
              <p className="text-emerald-200 text-sm mt-1">Excellent job sorting the forest garbage!</p>

              {/* Reward stats cards */}
              <div className="my-6 bg-emerald-950/70 border border-emerald-800/80 rounded-3xl p-5 grid grid-cols-2 gap-4">
                
                <div className="bg-emerald-900/60 p-3 rounded-2xl flex flex-col items-center">
                  <span className="text-2xl">⭐</span>
                  <span className="text-lg font-black text-yellow-300 mt-1">+150 XP</span>
                  <span className="text-[10px] text-emerald-300">Level Boost</span>
                </div>

                <div className="bg-emerald-900/60 p-3 rounded-2xl flex flex-col items-center">
                  <span className="text-2xl">🪙</span>
                  <span className="text-lg font-black text-yellow-300 mt-1">+50 Coins</span>
                  <span className="text-[10px] text-emerald-300">Wallet Reward</span>
                </div>

                <div className="col-span-2 bg-[#022c22] border border-emerald-900 p-3 rounded-2xl flex items-center justify-center gap-3">
                  <span className="text-3xl">🏅</span>
                  <div className="text-left">
                    <span className="block text-xs font-black uppercase text-amber-400">New Badge Unlocked</span>
                    <span className="text-xs font-bold text-white">Tree Protector</span>
                  </div>
                </div>

              </div>

              {/* Action Button */}
              <button
                onClick={handleCollectRewards}
                className="w-full rounded-2xl bg-gradient-to-r from-green-400 to-emerald-500 hover:brightness-105 border-b-4 border-emerald-700 px-6 py-4 font-black text-white text-md shadow-lg active:scale-95 transition-all text-center"
              >
                Awesome! 🤠
              </button>

            </div>
          </div>
        )}

        {/* GENERAL LOOSE MODAL: GAME OVER */}
        {gameState === 'lost' && (
          <div className="absolute inset-0 bg-red-950/90 backdrop-blur-md z-30 flex items-center justify-center p-6">
            <div className="bg-gradient-to-b from-red-900 to-rose-950 border-4 border-red-500 max-w-sm w-full rounded-[2rem] p-6 text-center shadow-2xl">
              
              <div className="text-5xl mb-3">🪰</div>
              
              <h3 className="text-2xl font-black text-red-200 uppercase tracking-widest">
                Mission Failed
              </h3>
              <p className="text-red-300 text-xs mt-1">Too many sorting errors! Make sure you sort correctly.</p>

              <div className="my-6 grid grid-cols-2 gap-3">
                <button
                  onClick={handleRestart}
                  className="rounded-xl bg-amber-500 border-b-3 border-amber-700 font-bold py-3 text-slate-900 text-xs shadow-md"
                >
                  🔄 Try Again
                </button>
                <button
                  onClick={() => setActiveScreen('world_map')}
                  className="rounded-xl border border-red-800 bg-red-950/40 text-red-200 font-bold py-3 text-xs"
                >
                  🏳️ Exit
                </button>
              </div>

            </div>
          </div>
        )}

      </div>

    </div>
  );
}
