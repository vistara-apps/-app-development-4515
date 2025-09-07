import React, { useState } from 'react';
import { Copy, Volume2, Check } from 'lucide-react';

const ResultDisplay = ({ text, language, variant }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  const handleSpeak = () => {
    if ('speechSynthesis' in window && text) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language;
      speechSynthesis.speak(utterance);
    }
  };

  if (!text) {
    return (
      <div className="h-32 border-2 border-dashed border-gray-200 rounded-md flex items-center justify-center">
        <p className="text-text-secondary">Translation will appear here</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="p-4 bg-gray-50 border border-gray-200 rounded-md min-h-[120px] flex items-start">
        <p className="text-text-primary leading-relaxed">{text}</p>
      </div>
      
      <div className="flex items-center space-x-2">
        <button
          onClick={handleCopy}
          className="flex items-center space-x-1 px-3 py-1 text-sm text-text-secondary hover:text-text-primary transition-colors"
        >
          {copied ? (
            <Check className="w-4 h-4 text-accent" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
          <span>{copied ? 'Copied!' : 'Copy'}</span>
        </button>
        
        <button
          onClick={handleSpeak}
          className="flex items-center space-x-1 px-3 py-1 text-sm text-text-secondary hover:text-text-primary transition-colors"
        >
          <Volume2 className="w-4 h-4" />
          <span>Speak</span>
        </button>
      </div>
    </div>
  );
};

export default ResultDisplay;