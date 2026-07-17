import React, { useState, useEffect } from 'react';
import ecobotImg from '../assets/ecobot.png';
import planetImg from '../assets/planet.png';
import bgImg from '../assets/bg.png';
import missionRecyclingImg from '../assets/mission_recycling.png';
import missionWaterImg from '../assets/mission_water.png';
import missionEnergyImg from '../assets/mission_energy.png';
import rangerHeroImg from '../assets/ranger_boy_full.png';
import { useVoiceBot } from '../context/VoiceBotContext';

// ─── Keyframe animations injected via a style tag ────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;700;800&family=Poppins:wght@400;600;700&display=swap');

  * { box-sizing: border-box; }

  body { margin: 0; font-family: 'Poppins', sans-serif; }

  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50%       { transform: translateY(-12px); }
  }
  @keyframes floatSlow {
    0%, 100% { transform: translateY(0px) rotate(-2deg); }
    50%       { transform: translateY(-8px) rotate(2deg); }
  }
  @keyframes pulse-cta {
    0%, 100% { transform: scale(1); box-shadow: 0 6px 24px #f5a62388; }
    50%       { transform: scale(1.05); box-shadow: 0 12px 36px #f5a623cc; }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes slideUp {
    from { opacity: 0; transform: translateY(30px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .float      { animation: float 3s ease-in-out infinite; }
  .float-slow { animation: floatSlow 4s ease-in-out infinite; }
  .pulse-cta  { animation: pulse-cta 2s ease-in-out infinite; }
  .slide-up   { animation: slideUp 0.6s ease both; }

  .ecotitle {
    font-family: 'Baloo 2', cursive;
    font-weight: 800;
    background: linear-gradient(135deg, #2e7d32, #66bb6a, #1b5e20);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-shadow: none;
    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.15));
  }

  .mission-card {
    border-radius: 20px;
    overflow: hidden;
    cursor: pointer;
    transition: transform 0.2s, box-shadow 0.2s;
    position: relative;
  }
  .mission-card:hover { transform: translateY(-6px); box-shadow: 0 16px 40px rgba(0,0,0,0.2); }
  .mission-card.locked::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(0,0,0,0.38);
    border-radius: 20px;
  }

  .nav-btn:hover { opacity: 0.8; }
  .progress-bar { height: 12px; border-radius: 99px; background: #e0e0e0; overflow: hidden; }
  .progress-fill { height: 100%; border-radius: 99px; background: linear-gradient(90deg, #4caf50, #8bc34a); transition: width 1s ease; }

  .bottom-nav { backdrop-filter: blur(10px); background: rgba(255,255,255,0.95); }
`;

// ─── Mission card data ────────────────────────────────────────────────────────
const missions = [
  {
    id: 1, title: 'Recycling', subtitle: 'Level 1',
    img: missionRecyclingImg, locked: false,
    bg: 'linear-gradient(135deg, #388e3c, #66bb6a)',
    badge: '⭐',
  },
  {
    id: 2, title: 'Water Conservation', subtitle: 'Locked',
    img: missionWaterImg, locked: true,
    bg: 'linear-gradient(135deg, #1565c0, #42a5f5)',
    badge: '🔒',
  },
  {
    id: 3, title: 'Energy Saving', subtitle: 'Locked',
    img: missionEnergyImg, locked: true,
    bg: 'linear-gradient(135deg, #f57f17, #ffca28)',
    badge: '🔒',
  },
  {
    id: 4, title: 'Forest Protection', subtitle: 'Locked',
    img: null, locked: true, emoji: '🌳',
    bg: 'linear-gradient(135deg, #2e7d32, #81c784)',
    badge: '🔒',
  },
  {
    id: 5, title: 'Animal Protection', subtitle: 'Locked',
    img: null, locked: true, emoji: '🐘',
    bg: 'linear-gradient(135deg, #6a1b9a, #ab47bc)',
    badge: '🔒',
  },
];

// ─── Nav tab data ─────────────────────────────────────────────────────────────
const navTabs = [
  { id: 'home',     icon: '🏠', label: 'Home',     active: true  },
  { id: 'missions', icon: '🗺️', label: 'Missions', active: false },
  { id: 'badges',   icon: '⭐', label: 'Badges',   active: false },
  { id: 'profile',  icon: '👤', label: 'Profile',  active: false },
];

// ─── Component ────────────────────────────────────────────────────────────────
export default function HomePage({ onStart }) {
  const [activeTab, setActiveTab] = useState('home');
  const [showBubble, setShowBubble] = useState(true);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const lastScrollY = React.useRef(0);
  const { isMuted, isSpeaking, currentText, speak, stop, toggleMute } = useVoiceBot();

  // Welcome announcement on mount
  useEffect(() => {
    speak("Welcome to EcoQuest! I'm EcoBot, your eco companion. Together, we'll complete missions to save our planet! Hover over cards or buttons to hear me explain.");
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY.current && currentScrollY > 50) {
        setIsNavVisible(false);
      } else if (currentScrollY < lastScrollY.current) {
        setIsNavVisible(true);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <style>{styles}</style>

      {/* ── Outermost wrapper: fixed game canvas, max 1440px ── */}
      <div
        style={{
          minHeight: '100vh',
          position: 'relative',
          fontFamily: "'Poppins', sans-serif",
          overflowX: 'hidden',
          background: '#d7f0d7',
        }}
      >
        {/* ── Background ── */}
        <img
          src={bgImg}
          alt=""
          aria-hidden
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%',
            objectFit: 'cover', objectPosition: 'center',
            zIndex: 0,
          }}
        />
        {/* Rich sky gradient overlay — adds depth and vibrancy */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 1,
          background: [
            'linear-gradient(180deg, rgba(80,180,255,0.45) 0%, rgba(130,210,100,0.12) 50%, rgba(255,220,100,0.08) 100%)',
          ].join(','),
        }} />
        {/* Bottom ground shadow for depth */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '28%', zIndex: 2,
          background: 'linear-gradient(0deg, rgba(50,120,30,0.55) 0%, transparent 100%)',
          pointerEvents: 'none',
        }} />

        {/* ── TOP NAVBAR ── */}
        <header
          style={{
            position: 'relative', zIndex: 50,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '10px 20px',
            background: 'rgba(255,255,255,0.75)',
            backdropFilter: 'blur(12px)',
            borderBottom: '2px solid rgba(76,175,80,0.2)',
          }}
        >
          {/* Player info card */}
          <div
            onMouseEnter={() => speak("You are the Eco-Hero ranger, level 5. Keep up the great work for our planet!")}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              background: 'white', borderRadius: 16, padding: '8px 14px',
              boxShadow: '0 2px 12px rgba(0,0,0,0.1)',
              border: '2px solid #c8e6c9',
              cursor: 'pointer',
            }}
          >
            {/* Avatar */}
            <div
              style={{
                width: 44, height: 44, borderRadius: '50%',
                background: 'linear-gradient(135deg, #5d4037, #8d6e63)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22, border: '2px solid #4caf50',
              }}
            >
              👦🏾
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 13, color: '#1b5e20' }}>Hello,<br />Eco-Hero!</div>
              <div
                style={{
                  display: 'flex', alignItems: 'center', gap: 6, marginTop: 4,
                  fontSize: 11, color: '#555',
                }}
              >
                <span style={{ fontWeight: 600 }}>Level 5</span>
                <div style={{ width: 80, height: 7, borderRadius: 99, background: '#e8f5e9', overflow: 'hidden' }}>
                  <div style={{ width: '70%', height: '100%', background: 'linear-gradient(90deg,#4caf50,#8bc34a)', borderRadius: 99 }} />
                </div>
              </div>
            </div>
          </div>

          {/* Logo (center) */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div
              className="ecotitle"
              style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1, marginBottom: 2 }}
            >
              EcoQuest
            </div>
            <div style={{ fontSize: 'clamp(10px, 1.5vw, 14px)', color: '#2e7d32', fontWeight: 600, letterSpacing: 1 }}>
              AI
            </div>
          </div>

          {/* Stats bar (right) */}
          <div
            onMouseEnter={() => speak("You've collected 320 stars, 18 eco leaves, and 10 water drops. Great job!")}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              background: 'white', borderRadius: 50, padding: '8px 16px',
              boxShadow: '0 2px 12px rgba(0,0,0,0.1)',
              border: '2px solid #e0e0e0',
              cursor: 'pointer',
            }}
          >
            <span title="Étoiles" style={{ display: 'flex', alignItems: 'center', gap: 4, fontWeight: 700, fontSize: 14, color: '#f9a825' }}>
              ⭐ <span style={{ color: '#333' }}>320</span>
            </span>
            <div style={{ width: 1, height: 18, background: '#e0e0e0' }} />
            <span title="Feuilles" style={{ display: 'flex', alignItems: 'center', gap: 4, fontWeight: 700, fontSize: 14, color: '#4caf50' }}>
              🌿 <span style={{ color: '#333' }}>18</span>
            </span>
            <div style={{ width: 1, height: 18, background: '#e0e0e0' }} />
            <span title="Gouttes" style={{ display: 'flex', alignItems: 'center', gap: 4, fontWeight: 700, fontSize: 14, color: '#29b6f6' }}>
              💧 <span style={{ color: '#333' }}>10</span>
            </span>
            <button
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute" : "Mute"}
              title={isMuted ? "Unmute" : "Mute"}
              style={{
                marginLeft: 8, width: 34, height: 34, borderRadius: '50%',
                background: isMuted ? '#ffebee' : '#e8f5e9',
                border: isMuted ? '1px solid #ffcdd2' : '1px solid #c8e6c9',
                cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'background 0.2s',
              }}
            >
              {isMuted ? '🔇' : '🔊'}
            </button>
            <button
              aria-label="Settings"
              style={{
                marginLeft: 8, width: 34, height: 34, borderRadius: '50%',
                background: '#f5f5f5', border: '1px solid #e0e0e0',
                cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              ⚙️
            </button>
          </div>
        </header>

        {/* ── MAIN HERO AREA ── */}
        <main
          style={{
            position: 'relative', zIndex: 10,
            maxWidth: 1440, margin: '0 auto',
            padding: '16px 20px 100px',
            display: 'grid',
            gridTemplateColumns: '1fr auto 1fr',
            gridTemplateRows: 'auto auto',
            gap: '16px 24px',
            alignItems: 'start',
          }}
        >
          {/* LEFT: EcoBot + speech bubble */}
          <div
            className="slide-up"
            style={{
              gridColumn: '1', gridRow: '1',
              display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
              gap: 12,
            }}
          >
            {/* Speech bubble */}
            {showBubble && (
              <div
                style={{
                  position: 'relative',
                  background: 'white',
                  border: '2px solid #c8e6c9',
                  borderRadius: 18,
                  padding: '12px 16px',
                  maxWidth: 240,
                  boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
                  fontSize: 13,
                  color: '#1b5e20',
                  marginLeft: 80,
                  lineHeight: 1.5,
                }}
              >
                <button
                  onClick={() => setShowBubble(false)}
                  style={{
                    position: 'absolute', top: 6, right: 8,
                    background: 'none', border: 'none', cursor: 'pointer',
                    fontSize: 14, color: '#aaa',
                  }}
                >×</button>
                {isSpeaking ? (
                  <>
                    <strong style={{ color: '#4caf50' }}>🔊 EcoBot parle:</strong><br />
                    {currentText}
                  </>
                ) : (
                  <>
                    <strong>Salut ! Je suis EcoBot.</strong><br />
                    Passe le curseur sur un élément pour que je te l'explique !
                  </>
                )}
                {/* Tail */}
                <div
                  style={{
                    position: 'absolute', left: -18, bottom: 18,
                    width: 0, height: 0,
                    borderTop: '10px solid transparent',
                    borderBottom: '10px solid transparent',
                    borderRight: '18px solid white',
                    filter: 'drop-shadow(-2px 0 2px rgba(0,0,0,0.06))',
                  }}
                />
              </div>
            )}
            {/* EcoBot character */}
            <img
              src={ecobotImg}
              alt="EcoBot"
              className={isSpeaking ? "float" : "float-slow"}
              onMouseEnter={() => speak("I'm your virtual assistant EcoBot. I help you understand the environment and ecology!")}
              style={{
                width: 'clamp(120px, 15vw, 200px)',
                mixBlendMode: 'multiply',
                filter: isSpeaking
                  ? 'drop-shadow(0 12px 28px rgba(76,175,80,0.6)) saturate(1.3) brightness(1.05)'
                  : 'drop-shadow(0 8px 24px rgba(76,175,80,0.4)) saturate(1.2)',
                cursor: 'pointer',
                transition: 'filter 0.3s',
              }}
            />
          </div>

          {/* CENTER: Title + tagline + CTA button */}
          <div
            className="slide-up"
            onMouseEnter={() => speak("Learn Today. Learn today to protect tomorrow!")}
            style={{
              gridColumn: '2', gridRow: '1',
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              gap: 10, textAlign: 'center',
            }}
          >
            {/* Game title */}
            <div
              className="ecotitle"
              style={{
                fontSize: 'clamp(36px, 5vw, 70px)',
                lineHeight: 1.0,
                letterSpacing: '-1px',
              }}
            >
              Learn<br />
              <span style={{ color: '#1565c0', WebkitTextFillColor: '#1565c0' }}>Daeui</span>
              <span className="ecotitle">le</span>
            </div>

            {/* Tagline badge */}
            <div
              style={{
                background: 'rgba(255,255,255,0.85)',
                border: '2px solid #a5d6a7',
                borderRadius: 50,
                padding: '6px 20px',
                fontSize: 'clamp(12px, 1.4vw, 15px)',
                color: '#2e7d32',
                fontWeight: 600,
              }}
            >
              Learn today,<br />To protect tomorrow!
            </div>

            {/* CTA */}
            <button
              className="pulse-cta"
              onClick={onStart}
              onMouseEnter={() => speak("Click Start to begin your eco adventure!")}
              style={{
                background: 'linear-gradient(135deg, #f9a825, #fb8c00)',
                border: 'none', borderRadius: 50,
                color: 'white', fontFamily: "'Poppins', sans-serif",
                fontWeight: 700, fontSize: 'clamp(16px, 2vw, 22px)',
                padding: 'clamp(12px, 1.5vw, 18px) clamp(32px, 4vw, 56px)',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 10,
                letterSpacing: 0.5,
              }}
            >
              <span style={{ fontSize: '1.2em' }}>▶</span> Start
            </button>

            {/* ── Hero Boy Ranger character ── */}
            <img
              src={rangerHeroImg}
              alt="Eco Ranger Hero"
              className="float"
              style={{
                width: 'clamp(140px, 18vw, 240px)',
                marginTop: 8,
                filter: 'drop-shadow(0 16px 32px rgba(0,100,0,0.35))',
                animationDelay: '0.4s',
                mixBlendMode: 'multiply',
              }}
            />
          </div>

          {/* RIGHT: Planet globe + Ma Planète card */}
          <div
            className="slide-up"
            style={{
              gridColumn: '3', gridRow: '1',
              display: 'flex', flexDirection: 'column', alignItems: 'flex-end',
              gap: 12,
            }}
          >
            <img
              src={planetImg}
              alt="Ma planète"
              className="float-slow"
              style={{
                width: 'clamp(160px, 20vw, 280px)',
                mixBlendMode: 'multiply',
                filter: 'drop-shadow(0 12px 32px rgba(0,128,64,0.35)) saturate(1.15) brightness(1.05)',
              }}
            />
            {/* Planet progress card */}
            <div
              onMouseEnter={() => speak("Your planet is 65 percent healthy. Complete more missions to heal and grow it!")}
              style={{
                background: 'rgba(255,255,255,0.92)',
                borderRadius: 16, padding: '12px 18px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
                border: '2px solid #c8e6c9',
                width: 'clamp(180px, 22vw, 260px)',
                cursor: 'pointer',
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 15, color: '#1b5e20', marginBottom: 8 }}>
                🌍 My Planet
              </div>
              <div className="progress-bar" style={{ height: 12, borderRadius: 99, background: '#e0e0e0', overflow: 'hidden' }}>
                <div className="progress-fill" style={{ width: '65%', height: '100%', background: 'linear-gradient(90deg,#4caf50,#8bc34a)', borderRadius: 99 }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 12, color: '#555' }}>
                <span>Keep completing missions to make the planet green!</span>
                <span style={{ fontWeight: 700, color: '#2e7d32', flexShrink: 0, marginLeft: 6 }}>65%</span>
              </div>
            </div>
          </div>

          {/* MISSION CARDS ROW */}
          <div
            style={{
              gridColumn: '1 / -1', gridRow: '2',
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: 16,
              marginTop: 8,
            }}
          >
            {missions.map((m, i) => {
              const getMissionAudioText = (mission) => {
                if (mission.id === 1) return "Recycling Mission, Level 1. Learn to sort plastic, cans, and paper to save nature.";
                if (mission.id === 2) return "Water Conservation Mission. Learn to save every drop of water. This mission is currently locked.";
                if (mission.id === 3) return "Energy Saving Mission. Learn to turn off the lights. This mission is currently locked.";
                if (mission.id === 4) return "Forest Protection Mission. Heal the trees and greenery. This mission is currently locked.";
                if (mission.id === 5) return "Animal Protection Mission. Help save our animal friends. This mission is currently locked.";
                return "";
              };
              return (
                <div
                  key={m.id}
                  className={`mission-card${m.locked ? ' locked' : ''}`}
                  onMouseEnter={() => speak(getMissionAudioText(m))}
                  style={{ background: m.bg, animationDelay: `${i * 0.1}s` }}
                >
                  {/* Card image */}
                  {m.img ? (
                    <img
                      src={m.img}
                      alt={m.title}
                      style={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', display: 'block' }}
                    />
                  ) : (
                    <div
                      style={{
                        width: '100%', aspectRatio: '1 / 1',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 'clamp(48px, 6vw, 80px)',
                      }}
                    >
                      {m.emoji}
                    </div>
                  )}
                  {/* Card label */}
                  <div
                    style={{
                      background: 'rgba(0,0,0,0.45)',
                      padding: '8px 10px',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: 13, color: 'white' }}>{m.title}</div>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.85)', marginTop: 2 }}>
                      {m.locked ? '🔒 Locked' : `${m.badge} ${m.subtitle}`}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </main>

        {/* ── BOTTOM NAVIGATION ── */}
        <nav
          className="bottom-nav"
          style={{
            position: 'fixed', bottom: 0, left: 0, right: 0,
            zIndex: 100,
            borderTop: '2px solid rgba(76,175,80,0.2)',
            display: 'flex', justifyContent: 'space-around', alignItems: 'center',
            padding: '10px 0 max(10px, env(safe-area-inset-bottom))',
            transform: isNavVisible ? 'translateY(0)' : 'translateY(100%)',
            transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          {navTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                background: 'none', border: 'none', cursor: 'pointer',
                color: activeTab === tab.id ? '#4caf50' : '#888',
                fontFamily: "'Poppins', sans-serif",
                fontWeight: activeTab === tab.id ? 700 : 400,
                fontSize: 12,
                padding: '4px 20px',
                borderTop: activeTab === tab.id ? '3px solid #4caf50' : '3px solid transparent',
                transition: 'color 0.2s',
              }}
            >
              <span style={{ fontSize: 22 }}>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </>
  );
}
