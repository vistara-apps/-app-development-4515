import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import TranslationInterface from './components/TranslationInterface';
import LanguageManager from './components/LanguageManager';
import Phrasebook from './components/Phrasebook';
import { initializeLanguagePacks } from './utils/languageData';

function App() {
  const [currentView, setCurrentView] = useState('translate');
  const [languagePacks, setLanguagePacks] = useState([]);
  const [userPurchases, setUserPurchases] = useState([]);

  useEffect(() => {
    // Initialize language packs and load user purchases
    setLanguagePacks(initializeLanguagePacks());
    
    // Load user purchases from localStorage
    const savedPurchases = localStorage.getItem('lingualink_purchases');
    if (savedPurchases) {
      setUserPurchases(JSON.parse(savedPurchases));
    }
  }, []);

  const handlePurchase = (packId) => {
    const newPurchases = [...userPurchases, packId];
    setUserPurchases(newPurchases);
    localStorage.setItem('lingualink_purchases', JSON.stringify(newPurchases));
  };

  const renderView = () => {
    switch (currentView) {
      case 'translate':
        return <TranslationInterface languagePacks={languagePacks} userPurchases={userPurchases} />;
      case 'languages':
        return (
          <LanguageManager 
            languagePacks={languagePacks} 
            userPurchases={userPurchases}
            onPurchase={handlePurchase}
          />
        );
      case 'phrasebook':
        return <Phrasebook />;
      default:
        return <TranslationInterface languagePacks={languagePacks} userPurchases={userPurchases} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar currentView={currentView} onViewChange={setCurrentView} />
      <main className="container py-6">
        {renderView()}
      </main>
    </div>
  );
}

export default App;