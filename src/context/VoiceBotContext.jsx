import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

const VoiceBotContext = createContext(null);

export function VoiceBotProvider({ children }) {
  const [isMuted, setIsMuted] = useState(() => {
    const saved = localStorage.getItem('ecobot_muted');
    return saved ? JSON.parse(saved) : false;
  });
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentText, setCurrentText] = useState('');
  const utteranceRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('ecobot_muted', JSON.stringify(isMuted));
    if (isMuted) {
      synthCancel();
    }
  }, [isMuted]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      synthCancel();
    };
  }, []);

  const synthCancel = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setCurrentText('');
  };

  const speak = (text) => {
    synthCancel();
    if (isMuted || !text) return;

    if (typeof window !== 'undefined' && window.speechSynthesis) {
      setCurrentText(text);
      setIsSpeaking(true);

      const utterance = new SpeechSynthesisUtterance(text);
      
      // Auto-detect lang based on text content (e.g. check for French words)
      const isFrench = /bonjour|commencer|recyclage|eau|énergie|forêt|animal|apprenons|protéger|sauver|planète/i.test(text);
      utterance.lang = isFrench ? 'fr-FR' : 'en-US';
      
      // Find a matching voice if available
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(v => 
        v.lang.startsWith(isFrench ? 'fr' : 'en') && 
        (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Female'))
      ) || voices.find(v => v.lang.startsWith(isFrench ? 'fr' : 'en'));

      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      // Voice attributes optimized for kids (slightly slower, friendly pitch)
      utterance.rate = 0.95;
      utterance.pitch = 1.15;

      utterance.onend = () => {
        setIsSpeaking(false);
        setCurrentText('');
      };

      utterance.onerror = (e) => {
        console.error('SpeechSynthesis error:', e);
        setIsSpeaking(false);
        setCurrentText('');
      };

      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    }
  };

  const stop = () => {
    synthCancel();
  };

  const toggleMute = () => {
    setIsMuted(prev => !prev);
  };

  return (
    <VoiceBotContext.Provider
      value={{
        isMuted,
        isSpeaking,
        currentText,
        speak,
        stop,
        toggleMute,
      }}
    >
      {children}
    </VoiceBotContext.Provider>
  );
}

export function useVoiceBot() {
  const context = useContext(VoiceBotContext);
  if (!context) {
    throw new Error('useVoiceBot must be used within a VoiceBotProvider');
  }
  return context;
}
