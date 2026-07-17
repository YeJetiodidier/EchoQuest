import React, { useState, useEffect } from 'react';
import bgImg from '../assets/creator_bg.png';
import ecobotImg from '../assets/ecobot.png';
import { useVoiceBot } from '../context/VoiceBotContext';

const companionDetails = [
  {
    id: 'sprout',
    name: 'Sprout',
    title: 'AI Companion',
    badgeBg: '#4caf50',
    description: 'Your caring plant buddy who loves nature!',
    why: 'Sprout is an AI companion that adapts to your learning style and helps you grow into a real Eco Hero!',
    greeting: "Hi! I'm Sprout! I can't wait to explore and protect nature with you!",
    color: '#81c784',
    emoji: '🌱'
  },
  {
    id: 'foxy',
    name: 'Foxy',
    title: 'Forest Guide',
    badgeBg: '#e65100',
    description: 'Quick and clever, knows the forest like home!',
    why: 'Foxy helps you navigate mysterious trails, spot hidden wildlife, and teaches you how to map natural habitats!',
    greeting: "Hello explorer! I'm Foxy. Let's trace the wildlife paths and keep the forest safe together!",
    color: '#ffb74d',
    emoji: '🦊'
  },
  {
    id: 'aqua',
    name: 'Aqua',
    title: 'Water Spirit',
    badgeBg: '#0288d1',
    description: 'Bright and cheerful, protects rivers and oceans!',
    why: 'Aqua guides you through marine cleanup missions, water conservation practices, and checks the health of our rivers!',
    greeting: "Splish splash! I'm Aqua. Let's protect our lakes, oceans, and make sure every drop of water stays clean!",
    color: '#64b5f6',
    emoji: '💧'
  },
  {
    id: 'byte',
    name: 'Byte',
    title: 'Tech Buddy',
    badgeBg: '#7b1fa2',
    description: 'Loves gadgets and solving problems with you!',
    why: 'Byte uses cutting-edge green technology, eco-sensors, and recycling algorithms to optimize your planet-saving scores!',
    greeting: "Beep boop! Systems active! I'm Byte. Ready to scan recycled objects and engineer green tech solutions!",
    color: '#ba68c8',
    emoji: '🤖'
  }
];

export default function CompanionPage({ onBack, onContinue }) {
  const { speak, isSpeaking, currentText } = useVoiceBot();
  const [selectedId, setSelectedId] = useState('sprout');

  const selectedCompanion = companionDetails.find(c => c.id === selectedId) || companionDetails[0];

  useEffect(() => {
    speak("Choose your companion! Your AI friend will guide you on every mission.");
  }, []);

  const handleSelectCompanion = (companion) => {
    setSelectedId(companion.id);
    speak(`${companion.name}, ${companion.title}. ${companion.description}`);
  };

  const handleContinue = () => {
    speak(`Great selection! Let's start the adventure with ${selectedCompanion.name}!`);
    if (onContinue) {
      onContinue(selectedCompanion.id);
    }
  };

  // Rendering vector illustrations for each companion dynamically
  const renderCompanionVector = (id, size = "100%") => {
    if (id === 'sprout') {
      return (
        <svg viewBox="0 0 120 120" style={{ width: size, height: size, mixBlendMode: 'multiply' }}>
          <ellipse cx="60" cy="110" rx="30" ry="6" fill="rgba(0,0,0,0.15)" />
          {/* Stem & Leaves */}
          <path d="M60 40 Q55 20 40 18 Q55 24 60 40 Z" fill="#4caf50" />
          <path d="M60 40 Q65 20 80 18 Q65 24 60 40 Z" fill="#388e3c" />
          <line x1="60" y1="40" x2="60" y2="48" stroke="#37474f" strokeWidth="3" />
          {/* Head & Body */}
          <circle cx="60" cy="74" r="28" fill="#f1f8e9" stroke="#689f38" strokeWidth="2.5" />
          <ellipse cx="60" cy="94" rx="16" ry="12" fill="#dcedc8" />
          {/* Eyes */}
          <circle cx="50" cy="70" r="4.5" fill="#212121" />
          <circle cx="52" cy="68" r="1.5" fill="#fff" />
          <circle cx="70" cy="70" r="4.5" fill="#212121" />
          <circle cx="72" cy="68" r="1.5" fill="#fff" />
          {/* Cheek Blush */}
          <ellipse cx="43" cy="77" rx="4" ry="2.5" fill="rgba(239,83,80,0.4)" />
          <ellipse cx="77" cy="77" rx="4" ry="2.5" fill="rgba(239,83,80,0.4)" />
          {/* Little green scarf */}
          <path d="M42 86 C50 92 70 92 78 86 C82 92 68 100 60 100 C52 100 38 92 42 86 Z" fill="#689f38" />
          {/* Smiling Mouth */}
          <path d="M56 78 Q60 84 64 78" stroke="#3e2723" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );
    }
    if (id === 'foxy') {
      return (
        <svg viewBox="0 0 120 120" style={{ width: size, height: size, mixBlendMode: 'multiply' }}>
          <ellipse cx="60" cy="110" rx="32" ry="6" fill="rgba(0,0,0,0.15)" />
          {/* Ears */}
          <path d="M35 55 L25 22 L52 46 Z" fill="#d84315" stroke="#bf360c" strokeWidth="2.5" />
          <path d="M38 52 L31 28 L50 45 Z" fill="#ffe0b2" />
          <path d="M85 55 L95 22 L68 46 Z" fill="#d84315" stroke="#bf360c" strokeWidth="2.5" />
          <path d="M82 52 L89 28 L70 45 Z" fill="#ffe0b2" />
          {/* Face structure */}
          <path d="M30 65 Q60 98 90 65 Q95 85 60 98 Q25 85 30 65 Z" fill="#ff7043" stroke="#bf360c" strokeWidth="2.5" />
          {/* White cheeks */}
          <path d="M30 65 Q45 80 60 80 Q75 80 90 65 Q85 86 60 92 Q35 86 30 65 Z" fill="#fff" />
          {/* Eyes */}
          <circle cx="46" cy="62" r="5" fill="#212121" />
          <circle cx="48" cy="60" r="1.5" fill="#fff" />
          <circle cx="74" cy="62" r="5" fill="#212121" />
          <circle cx="76" cy="60" r="1.5" fill="#fff" />
          {/* Nose */}
          <circle cx="60" cy="80" r="3.5" fill="#212121" />
          {/* Smile */}
          <path d="M57 84 Q60 87 63 84" stroke="#212121" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    }
    if (id === 'aqua') {
      return (
        <svg viewBox="0 0 120 120" style={{ width: size, height: size, mixBlendMode: 'multiply' }}>
          <ellipse cx="60" cy="110" rx="26" ry="6" fill="rgba(0,0,0,0.15)" />
          {/* Droplet Body */}
          <path d="M60 22 C28 72 28 98 60 98 C92 98 92 72 60 22 Z" fill="#29b6f6" stroke="#0288d1" strokeWidth="2.5" />
          {/* Water reflection highlight */}
          <path d="M78 54 C84 64 84 82 72 88 C70 82 74 68 78 54 Z" fill="#e1f5fe" opacity="0.6" />
          {/* Eyes */}
          <circle cx="50" cy="74" r="5" fill="#01579b" />
          <circle cx="52" cy="72" r="1.8" fill="#fff" />
          <circle cx="70" cy="74" r="5" fill="#01579b" />
          <circle cx="72" cy="72" r="1.8" fill="#fff" />
          {/* Smile */}
          <path d="M55 82 Q60 88 65 82" stroke="#01579b" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    }
    if (id === 'byte') {
      return (
        <svg viewBox="0 0 120 120" style={{ width: size, height: size, mixBlendMode: 'multiply' }}>
          <ellipse cx="60" cy="110" rx="34" ry="7" fill="rgba(0,0,0,0.18)" />
          {/* Aerial */}
          <line x1="60" y1="20" x2="60" y2="40" stroke="#7b1fa2" strokeWidth="3" />
          <circle cx="60" cy="16" r="5" fill="#ab47bc" />
          {/* Robot Head Body */}
          <rect x="30" y="38" width="60" height="52" rx="16" fill="#f3e5f5" stroke="#7b1fa2" strokeWidth="2.5" />
          {/* Dark glowing screen */}
          <rect x="38" y="46" width="44" height="34" rx="8" fill="#120024" />
          {/* Glowing Eyes */}
          <ellipse cx="50" cy="62" rx="4" ry="6" fill="#00e5ff" className="animate-pulse" />
          <circle cx="51" cy="60" r="1.2" fill="#fff" />
          <ellipse cx="70" cy="62" rx="4" ry="6" fill="#00e5ff" className="animate-pulse" />
          <circle cx="71" cy="60" r="1.2" fill="#fff" />
          {/* Small green chest badge */}
          <rect x="52" y="94" width="16" height="12" rx="4" fill="#ab47bc" />
          <circle cx="60" cy="100" r="2.5" fill="#00e5ff" />
        </svg>
      );
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        position: 'relative',
        fontFamily: "'Poppins', sans-serif",
        background: '#e8f5e9',
        paddingBottom: 110,
        overflowX: 'hidden'
      }}
    >
      <img
        src={bgImg}
        alt=""
        style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%',
          objectFit: 'cover', opacity: 0.18, zIndex: 0
        }}
      />

      {/* HEADER */}
      <header
        style={{
          position: 'relative', zIndex: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '16px 24px',
          background: 'rgba(255, 255, 255, 0.95)',
          borderBottom: '2px solid #aed581'
        }}
      >
        <button
          onClick={onBack}
          onMouseEnter={() => speak("Go back to character customization")}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: '#fff', border: '2px solid #aed581', borderRadius: 50,
            padding: '8px 20px', fontWeight: 700, color: '#33691e',
            cursor: 'pointer', transition: 'transform 0.15s'
          }}
          className="hover:scale-105"
        >
          ⬅ Back
        </button>

        {/* TOP STATUS PROGRESS */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#4caf50', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>✓</div>
              <span style={{ fontWeight: 600, color: '#558b2f', fontSize: 14 }}>1. Create Ranger</span>
            </div>
            <div style={{ width: 100, height: 3, background: '#81c784', borderRadius: 9 }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#ff9800', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>2</div>
              <span style={{ fontWeight: 700, color: '#ef6c00', fontSize: 14 }}>2. Choose Companion</span>
            </div>
            <div style={{ width: 100, height: 3, background: '#ffe082', borderRadius: 9 }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, opacity: 0.5 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#9e9e9e', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>3</div>
              <span style={{ fontWeight: 600, color: '#333', fontSize: 14 }}>3. Start Adventure</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'white', border: '2px solid #aed581', borderRadius: 50, padding: '8px 22px', fontWeight: 700, color: '#33691e' }}>
          🌿 250
        </div>
      </header>

      {/* TWO PANEL CONTENT */}
      <main
        style={{
          position: 'relative', zIndex: 5,
          maxWidth: 1200, margin: '32px auto 0',
          padding: '0 24px',
          display: 'grid',
          gridTemplateColumns: 'minmax(360px, 420px) 1fr',
          gap: 32,
          alignItems: 'start'
        }}
      >
        {/* LEFT COMPANION PREVIEW CARD */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: 28,
            border: '4px solid #aed581',
            boxShadow: '0 12px 32px rgba(85,139,47,0.15)',
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            gap: 20
          }}
        >
          {/* Greeting Bubble */}
          <div
            style={{
              position: 'relative',
              background: '#f1f8e9',
              border: '2px solid #aed581',
              borderRadius: 18,
              padding: '12px 18px',
              fontSize: 14,
              fontWeight: 600,
              color: '#33691e',
              boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
            }}
          >
            {selectedCompanion.greeting}
            <div
              style={{
                position: 'absolute',
                bottom: -10, left: '50%', transform: 'translateX(-50%)',
                width: 0, height: 0,
                borderLeft: '10px solid transparent',
                borderRight: '10px solid transparent',
                borderTop: '10px solid #f1f8e9'
              }}
            />
          </div>

          {/* Core Animated Companion Vector Frame */}
          <div
            style={{
              height: 200,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'radial-gradient(circle, #f1f8e9 20%, #dcedc8 100%)',
              borderRadius: 20,
              border: '2px solid #dcedc8',
              overflow: 'hidden'
            }}
          >
            <div style={{ width: 140, height: 140 }} className="animate-[float_3.5s_ease-in-out_infinite]">
              {renderCompanionVector(selectedCompanion.id)}
            </div>
          </div>

          {/* 4 Feature Tags Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div style={{ background: '#fafafa', border: '1px solid #f0f0f0', borderRadius: 14, padding: '10px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, textAlign: 'center' }}>
              <span style={{ fontSize: 20 }}>🧠</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#37474f' }}>Smart Guidance</span>
            </div>
            <div style={{ background: '#fafafa', border: '1px solid #f0f0f0', borderRadius: 14, padding: '10px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, textAlign: 'center' }}>
              <span style={{ fontSize: 20 }}>💬</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#37474f' }}>Helpful Hints</span>
            </div>
            <div style={{ background: '#fafafa', border: '1px solid #f0f0f0', borderRadius: 14, padding: '10px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, textAlign: 'center' }}>
              <span style={{ fontSize: 20 }}>⭐</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#37474f' }}>Celebrates Wins</span>
            </div>
            <div style={{ background: '#fafafa', border: '1px solid #f0f0f0', borderRadius: 14, padding: '10px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, textAlign: 'center' }}>
              <span style={{ fontSize: 20 }}>❤️</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#37474f' }}>Learns With You</span>
            </div>
          </div>

          {/* Description Section */}
          <div style={{ borderTop: '2px dashed #f0f0f0', paddingTop: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#558b2f', marginBottom: 6 }}>
              🛡️ Why {selectedCompanion.name}?
            </div>
            <p style={{ fontSize: 12, color: '#546e7a', lineHeight: 1.5, margin: 0 }}>
              {selectedCompanion.why}
            </p>
          </div>
        </div>

        {/* RIGHT CHOOSE COMPANION GRID */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div>
            <h1 style={{ fontSize: 'clamp(28px, 3.5vw, 42px)', fontWeight: 800, color: '#263238', marginBottom: 6 }}>
              Choose Your <span style={{ color: '#4caf50' }}>Companion!</span>
            </h1>
            <p style={{ color: '#546e7a', fontSize: 15, fontWeight: 500, margin: 0 }}>
              Your <strong style={{ color: '#2e7d32' }}>AI friend</strong> will guide you on every mission!
            </p>
          </div>

          {/* Clean lists of companions */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 16 }}>
            {companionDetails.map((c) => (
              <button
                key={c.id}
                onClick={() => handleSelectCompanion(c)}
                onMouseEnter={() => speak(`${c.name}, ${c.title}`)}
                style={{
                  background: 'white',
                  border: selectedId === c.id ? `3px solid #66bb6a` : '2px solid #cfd8dc',
                  borderRadius: 22,
                  padding: 16,
                  cursor: 'pointer',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  minHeight: 220,
                  boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
                  transition: 'transform 0.2s, border-color 0.2s',
                  textAlign: 'center'
                }}
                className="hover:scale-105 transition-all"
              >
                {/* Active check bubble overlay */}
                {selectedId === c.id && (
                  <div style={{ position: 'absolute', right: 8, top: 8, background: '#66bb6a', borderRadius: '50%', width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 12, fontWeight: 700 }}>✓</div>
                )}
                <div style={{ width: 80, height: 80, marginTop: 10 }}>
                  {renderCompanionVector(c.id, "100%")}
                </div>
                <div style={{ fontWeight: 700, fontSize: 15, color: '#37474f', marginTop: 12 }}>{c.name}</div>
                <span style={{ fontSize: 10, fontWeight: 700, color: 'white', background: c.badgeBg, padding: '2px 8px', borderRadius: 20, marginTop: 4 }}>{c.title}</span>
                <p style={{ fontSize: 11, color: '#78909c', margin: '8px 0 0 0', lineHeight: 1.4 }}>{c.description}</p>
              </button>
            ))}
          </div>

          {/* Locked / Silhouettes Section */}
          <div
            style={{
              background: '#f5f5f5',
              borderRadius: 22,
              border: '2px dashed #cfd8dc',
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16
            }}
          >
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <span style={{ fontSize: 32 }}>🔒</span>
              <div>
                <strong style={{ fontSize: 13, color: '#37474f', display: 'block' }}>More companions coming soon!</strong>
                <span style={{ fontSize: 11, color: '#78909c' }}>Keep exploring to unlock new AI friends.</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {['👤', '👤', '👤'].map((sil, i) => (
                <div key={i} style={{ width: 44, height: 44, borderRadius: '50%', background: '#e0e0e0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, color: '#9e9e9e', border: '1px solid #d6d6d6' }}>
                  ❓
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* CONTINUOUS BOTTOM BAR */}
      <footer
        style={{
          position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 50,
          background: 'rgba(255, 255, 255, 0.95)',
          borderTop: '2px solid #aeb581',
          padding: '16px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <img src={ecobotImg} alt="EcoBot" style={{ width: 55, mixBlendMode: 'multiply' }} className="animate-[float_2.5s_ease-in-out_infinite]" />
          <div style={{ position: 'relative', background: '#f1f8e9', border: '2px solid #aed581', borderRadius: 20, padding: '10px 18px', fontSize: 14, color: '#33691e', fontWeight: 650 }}>
            {isSpeaking ? currentText : "Choose a buddy to guide you on your journey! 🌍"}
            <div style={{ position: 'absolute', left: -14, top: '40%', width: 0, height: 0, borderTop: '8px solid transparent', borderBottom: '8px solid transparent', borderRight: '14px solid #f1f8e9' }} />
          </div>
        </div>

        <button
          onClick={handleContinue}
          onMouseEnter={() => speak("Continue adventure with " + selectedCompanion.name)}
          style={{
            background: 'linear-gradient(135deg, #4caf50, #2e7d32)',
            color: 'white', border: 'none', borderRadius: 50,
            padding: '12px 48px', fontSize: 17, fontWeight: 700,
            cursor: 'pointer', boxShadow: '0 4px 15px rgba(76,175,80,0.4)',
            transition: 'transform 0.1s'
          }}
          className="hover:scale-105 active:scale-95"
        >
          Continue ➔
        </button>
      </footer>
    </div>
  );
}
