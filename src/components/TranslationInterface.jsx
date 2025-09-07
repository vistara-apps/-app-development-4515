import React, { useState } from 'react';
import LanguageSelector from './LanguageSelector';
import TranslationInput from './TranslationInput';
import ResultDisplay from './ResultDisplay';
import LoadingIndicator from './LoadingIndicator';
import { ArrowUpDown } from 'lucide-react';

const TranslationInterface = ({ languagePacks, userPurchases }) => {
  const [sourceLanguage, setSourceLanguage] = useState('en');
  const [targetLanguage, setTargetLanguage] = useState('es');
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);

  // Get available languages (free + purchased)
  const getAvailableLanguages = () => {
    return languagePacks.filter(pack => 
      !pack.isPremium || userPurchases.includes(pack.packId)
    );
  };

  const handleTranslate = async () => {
    if (!inputText.trim()) return;

    setIsTranslating(true);
    
    // Simulate translation delay
    setTimeout(() => {
      // Mock translation logic - in a real app, this would use the actual translation API
      const mockTranslations = {
        'en-es': {
          'Hello': 'Hola',
          'How are you?': '¿Cómo estás?',
          'Thank you': 'Gracias',
          'Good morning': 'Buenos días',
          'Where is the bathroom?': '¿Dónde está el baño?',
        },
        'en-fr': {
          'Hello': 'Bonjour',
          'How are you?': 'Comment allez-vous?',
          'Thank you': 'Merci',
          'Good morning': 'Bonjour',
          'Where is the bathroom?': 'Où sont les toilettes?',
        },
        'es-en': {
          'Hola': 'Hello',
          '¿Cómo estás?': 'How are you?',
          'Gracias': 'Thank you',
          'Buenos días': 'Good morning',
        }
      };

      const translationKey = `${sourceLanguage}-${targetLanguage}`;
      const translation = mockTranslations[translationKey]?.[inputText] || 
                         `[Translated: ${inputText}]`;
      
      setTranslatedText(translation);
      setIsTranslating(false);
    }, 800);
  };

  const swapLanguages = () => {
    setSourceLanguage(targetLanguage);
    setTargetLanguage(sourceLanguage);
    setInputText(translatedText);
    setTranslatedText(inputText);
  };

  const availableLanguages = getAvailableLanguages();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-text-primary mb-2">
          Instant Offline Translation
        </h1>
        <p className="text-text-secondary">
          Translate text instantly without an internet connection
        </p>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <LanguageSelector
            value={sourceLanguage}
            onChange={setSourceLanguage}
            languages={availableLanguages}
            variant="desktop"
            label="From"
          />
          
          <button
            onClick={swapLanguages}
            className="p-2 rounded-md hover:bg-gray-100 transition-colors"
            aria-label="Swap languages"
          >
            <ArrowUpDown className="w-5 h-5 text-text-secondary" />
          </button>
          
          <LanguageSelector
            value={targetLanguage}
            onChange={setTargetLanguage}
            languages={availableLanguages}
            variant="desktop"
            label="To"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TranslationInput
            value={inputText}
            onChange={setInputText}
            onTranslate={handleTranslate}
            placeholder="Enter text to translate..."
            variant="primary"
          />
          
          <div className="relative">
            {isTranslating ? (
              <div className="flex items-center justify-center h-32">
                <LoadingIndicator variant="dots" />
              </div>
            ) : (
              <ResultDisplay
                text={translatedText}
                language={targetLanguage}
                variant="default"
              />
            )}
          </div>
        </div>
      </div>

      {availableLanguages.length < languagePacks.length && (
        <div className="card bg-accent/5 border border-accent/20">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              Unlock More Languages
            </h3>
            <p className="text-text-secondary mb-4">
              Get access to {languagePacks.length - availableLanguages.length} more languages 
              for offline translation
            </p>
            <button className="btn-primary">
              View Language Packs
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TranslationInterface;