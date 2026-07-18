import React, { useState, useEffect } from 'react';
import bgImg from '../assets/creator_bg.png';
import ecobotImg from '../assets/ecobot.png';
import characterBoy from '../assets/ranger_boy_full.png';
import characterGirl from '../assets/ranger_girl_full.png';
import iconFaceBoy from '../assets/icon_face_boy.png';
import iconFaceGirl from '../assets/icon_face_girl.png';
import iconShirt from '../assets/icon_shirt_green.png';
import { useVoiceBot } from '../context/VoiceBotContext';

export default function RangerCreatorPage({ onBack, onSave }) {
  const { speak, isSpeaking, currentText } = useVoiceBot();

  const [lookIndex, setLookIndex] = useState(0);
  const [outfitIndex, setOutfitIndex] = useState(0);
  const [accessoryIndex, setAccessoryIndex] = useState(0);

  useEffect(() => {
    speak("Crée ton Éco Ranger ! Choisis son visage, sa tenue de ranger et son accessoire pour commencer l'aventure.");
  }, []);

  const randomize = () => {
    setLookIndex(Math.floor(Math.random() * 5));
    setOutfitIndex(Math.floor(Math.random() * 5));
    setAccessoryIndex(Math.floor(Math.random() * 5));
    speak("Personnage aléatoire créé !");
  };

  const handleContinue = () => {
    speak("Super ! Ton personnage est prêt. En route pour sauver la planète !");
    if (onSave) onSave({ lookIndex, outfitIndex, accessoryIndex });
  };

  const faceFilters = [
    'none', 'none', 'brightness(0.95) saturate(1.2)', 'hue-rotate(20deg) brightness(0.9)', 'hue-rotate(-15deg) contrast(1.1)'
  ];
  
  const getOutfitFilter = (idx) => {
    switch (idx) {
      case 0: return 'none'; // Green
      case 1: return 'hue-rotate(45deg) saturate(0.6) brightness(1.2)'; // Khaki
      case 2: return 'hue-rotate(180deg) saturate(1.2)'; // Blue
      case 3: return 'hue-rotate(-45deg) saturate(1.5)'; // Orange
      case 4: return 'hue-rotate(280deg) brightness(0.8)'; // Purple
      default: return 'none';
    }
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative', fontFamily: "'Poppins', sans-serif", overflowX: 'hidden', background: '#dcedc8', paddingBottom: 60 }}>
      <img src={bgImg} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.15, zIndex: 0 }} />

      <header style={{ position: 'relative', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 24px', background: 'rgba(255, 255, 255, 0.95)', borderBottom: '2px solid #aed581' }}>
        <button onClick={onBack} onMouseEnter={() => speak("Retourner à l'accueil")} style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#f1f8e9', border: '2px solid #aed581', borderRadius: 50, padding: '8px 20px', fontWeight: 700, color: '#33691e', cursor: 'pointer', transition: 'transform 0.15s' }}>⬅ Back</button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#4caf50', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>1</div>
              <span style={{ fontWeight: 700, color: '#1b5e20', fontSize: 14 }}>Create Ranger</span>
            </div>
            <div style={{ width: 100, height: 3, background: '#a5d6a7', borderRadius: 9 }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, opacity: 0.5 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#9e9e9e', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>2</div>
              <span style={{ fontWeight: 600, color: '#333', fontSize: 14 }}>Choose Companion</span>
            </div>
            <div style={{ width: 100, height: 3, background: '#e0e0e0', borderRadius: 9 }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, opacity: 0.5 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#9e9e9e', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>3</div>
              <span style={{ fontWeight: 600, color: '#333', fontSize: 14 }}>Start Adventure</span>
            </div>
          </div>
        </div>
        <div onMouseEnter={() => speak("250 points feuilles.")} style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'white', border: '2px solid #aed581', borderRadius: 50, padding: '8px 22px', fontWeight: 700, color: '#33691e' }}>🌿 250</div>
      </header>

      <main style={{ position: 'relative', zIndex: 5, maxWidth: 1200, margin: '32px auto 0', padding: '0 24px', display: 'grid', gridTemplateColumns: 'minmax(400px, 1fr) 1fr', gap: 32 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <h1 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800, color: '#263238', lineHeight: 1.1 }}>Create Your <br/><span style={{ color: '#2e7d32' }}>Eco Ranger!</span></h1>
            <p style={{ color: '#455a64', fontSize: 16, marginTop: 8, fontWeight: 500 }}>Design your character and begin your journey to save the planet!</p>
          </div>
          <div style={{ position: 'relative', borderRadius: 24, border: '8px solid white', boxShadow: '0 12px 36px rgba(0,0,0,0.1)', overflow: 'hidden', aspectRatio: '1.2', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#e8f5e9' }}>
            <img src={bgImg} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(1.1) saturate(1.2)' }} />
            <img 
              src={lookIndex % 2 === 0 ? characterBoy : characterGirl} 
              alt="Character Preview" 
              style={{ position: 'relative', zIndex: 2, height: '95%', objectFit: 'contain', 
                       filter: `drop-shadow(0 12px 16px rgba(0,0,0,0.3)) ${faceFilters[lookIndex]}`, 
                       mixBlendMode: 'multiply' }} 
              className="animate-[float_4s_ease-in-out_infinite]"
            />
            <div style={{ position: 'absolute', left: 20, bottom: 90, zIndex: 3, background: '#a1887f', border: '3px solid #5d4037', borderRadius: 8, padding: '8px 14px', color: '#fff', fontWeight: 700, fontSize: 14, transform: 'rotate(-6deg)', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>📍 The adventure<br/>awaits you!</div>
            <button onClick={randomize} onMouseEnter={() => speak("Mélanger")} style={{ position: 'absolute', left: 20, bottom: 20, zIndex: 10, width: 54, height: 54, borderRadius: '50%', background: 'white', border: '3px solid #81c784', fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>🔄</button>
            <button onClick={randomize} onMouseEnter={() => speak("Au hasard")} style={{ position: 'absolute', right: 20, bottom: 20, zIndex: 10, width: 54, height: 54, borderRadius: '50%', background: 'white', border: '3px solid #81c784', fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>🎲</button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {/* LOOK SELECTOR */}
          <div style={{ background: 'rgba(255,255,255,0.95)', borderRadius: 24, padding: '24px', boxShadow: '0 8px 32px rgba(0,0,0,0.06)' }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#37474f', marginBottom: 16 }}>Choose Your Look</h2>
            <div style={{ display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 8 }}>
              {[0, 1, 2, 3, 4].map((idx) => {
                const img = idx % 2 === 0 ? iconFaceBoy : iconFaceGirl;
                return (
                  <button key={idx} onClick={() => setLookIndex(idx)} onMouseEnter={() => speak("Apparence " + (idx+1))}
                    style={{ flexShrink: 0, width: 84, height: 84, borderRadius: 20, background: '#fff', border: lookIndex === idx ? '4px solid #66bb6a' : '2px solid #cfd8dc', position: 'relative', overflow: 'hidden' }}>
                    <img src={img} alt="Face" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: faceFilters[idx] }} />
                    {lookIndex === idx && <div style={{ position: 'absolute', right: -4, bottom: -4, background: '#66bb6a', borderRadius: '50%', width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 14 }}>✓</div>}
                  </button>
                )
              })}
            </div>
          </div>

          {/* OUTFIT SELECTOR */}
          <div style={{ background: 'rgba(255,255,255,0.95)', borderRadius: 24, padding: '24px', boxShadow: '0 8px 32px rgba(0,0,0,0.06)' }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#37474f', marginBottom: 16 }}>Choose Your Outfit</h2>
            <div style={{ display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 8 }}>
              {[0, 1, 2, 3, 4].map((idx) => (
                <button key={idx} onClick={() => setOutfitIndex(idx)} onMouseEnter={() => speak("Tenue " + (idx+1))}
                  style={{ flexShrink: 0, width: 84, height: 96, borderRadius: 20, background: '#fff', border: outfitIndex === idx ? '4px solid #66bb6a' : '2px solid #cfd8dc', position: 'relative', overflow: 'hidden' }}>
                  <img src={iconShirt} alt="Outfit" style={{ width: '100%', height: '100%', objectFit: 'contain', filter: getOutfitFilter(idx) }} />
                  {outfitIndex === idx && <div style={{ position: 'absolute', right: -4, bottom: -4, background: '#66bb6a', borderRadius: '50%', width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 14 }}>✓</div>}
                </button>
              ))}
            </div>
          </div>

          {/* ACCESSORIES SELECTOR */}
          <div style={{ background: 'rgba(255,255,255,0.95)', borderRadius: 24, padding: '24px', boxShadow: '0 8px 32px rgba(0,0,0,0.06)' }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#37474f', marginBottom: 16 }}>Pick Accessories</h2>
            <div style={{ display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 8 }}>
              {["🎒", "🔭", "🍼", "🧭", "📷"].map((emoji, idx) => (
                <button key={idx} onClick={() => setAccessoryIndex(idx)} onMouseEnter={() => speak("Accessoire " + (idx+1))}
                  style={{ flexShrink: 0, width: 84, height: 84, borderRadius: 20, background: '#fff', border: accessoryIndex === idx ? '4px solid #66bb6a' : '2px solid #cfd8dc', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36 }}>
                  {emoji}
                  {accessoryIndex === idx && <div style={{ position: 'absolute', right: -4, bottom: -4, background: '#66bb6a', borderRadius: '50%', width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 14 }}>✓</div>}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 50, background: 'rgba(255, 255, 255, 0.95)', borderTop: '2px solid #c5e1a5', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <img src={ecobotImg} alt="EcoBot" style={{ width: 60, mixBlendMode: 'multiply' }} className="animate-[float_2.5s_ease-in-out_infinite]" />
          <div style={{ position: 'relative', background: '#f1f8e9', border: '2px solid #aed581', borderRadius: 20, padding: '12px 20px', fontSize: 15, color: '#33691e', fontWeight: 600 }}>
            {isSpeaking ? currentText : "Wow! Can't wait to explore the worlds with you! 🌿"}
            <div style={{ position: 'absolute', left: -14, top: '40%', width: 0, height: 0, borderTop: '8px solid transparent', borderBottom: '8px solid transparent', borderRight: '14px solid #f1f8e9' }} />
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <button onClick={handleContinue} onMouseEnter={() => speak("Continuer")} style={{ background: '#4caf50', border: 'none', borderRadius: 50, padding: '14px 48px', color: 'white', fontSize: 18, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 16px rgba(76,175,80,0.4)' }}>Continue ➔</button>
          <span style={{ fontSize: 12, color: '#78909c' }}>🛡️ Your progress is safe with us!</span>
        </div>
      </footer>
    </div>
  );
}
