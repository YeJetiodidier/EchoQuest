import React, { useState } from 'react';
import HomePage from './components/HomePage';
import RangerCreatorPage from './components/RangerCreatorPage';
import CompanionPage from './components/CompanionPage';
import { VoiceBotProvider } from './context/VoiceBotContext';

export default function App() {
  const [screen, setScreen] = useState('home'); // 'home' | 'creator' | 'companion'

  return (
    <VoiceBotProvider>
      {screen === 'home' && (
        <HomePage onStart={() => setScreen('creator')} />
      )}
      {screen === 'creator' && (
        <RangerCreatorPage
          onBack={() => setScreen('home')}
          onSave={(ranger) => {
            console.log('Saved Ranger character config:', ranger);
            setScreen('companion'); // Transition to Step 2 Companion selection screen
          }}
        />
      )}
      {screen === 'companion' && (
        <CompanionPage
          onBack={() => setScreen('creator')}
          onContinue={(companionId) => {
            console.log('Selected companion buddy:', companionId);
            setScreen('home'); // Completed setup flow, return to homepage
          }}
        />
      )}
    </VoiceBotProvider>
  );
}
