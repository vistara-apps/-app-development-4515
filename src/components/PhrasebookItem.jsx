import React, { useState } from 'react';
import { Volume2, Copy, Check } from 'lucide-react';

const PhrasebookItem = ({ phrase, variant }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  const handleSpeak = (text, language = 'en') => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language;
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="space-y-3">
        {/* English Phrase */}
        <div className="flex items-center justify-between">
          <p className="text-text-primary font-medium">{phrase.english}</p>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => handleSpeak(phrase.english, 'en')}
              className="p-1 rounded hover:bg-gray-100 transition-colors"
              aria-label="Speak English"
            >
              <Volume2 className="w-4 h-4 text-text-secondary" />
            </button>
            <button
              onClick={() => handleCopy(phrase.english)}
              className="p-1 rounded hover:bg-gray-100 transition-colors"
              aria-label="Copy English phrase"
            >
              {copied ? (
                <Check className="w-4 h-4 text-accent" />
              ) : (
                <Copy className="w-4 h-4 text-text-secondary" />
              )}
            </button>
          </div>
        </div>

        {/* Translation */}
        <div className="flex items-center justify-between bg-gray-50 rounded-md p-3">
          <div>
            <p className="text-text-primary font-medium">{phrase.translation}</p>
            {phrase.pronunciation && (
              <p className="text-sm text-text-secondary italic mt-1">
                {phrase.pronunciation}
              </p>
            )}
          </div>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => handleSpeak(phrase.translation, phrase.language || 'es')}
              className="p-1 rounded hover:bg-gray-200 transition-colors"
              aria-label="Speak translation"
            >
              <Volume2 className="w-4 h-4 text-text-secondary" />
            </button>
            <button
              onClick={() => handleCopy(phrase.translation)}
              className="p-1 rounded hover:bg-gray-200 transition-colors"
              aria-label="Copy translation"
            >
              <Copy className="w-4 h-4 text-text-secondary" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhrasebookItem;