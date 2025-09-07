import React from 'react';
import { Send } from 'lucide-react';

const TranslationInput = ({ value, onChange, onTranslate, placeholder, variant }) => {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onTranslate();
    }
  };

  const inputClasses = variant === 'secondary' 
    ? 'border-gray-200 focus:border-accent focus:ring-accent/20'
    : 'border-gray-300 focus:border-primary focus:ring-primary/20';

  return (
    <div className="space-y-3">
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          className={`w-full p-4 border ${inputClasses} rounded-md focus:ring-2 resize-none transition-colors`}
          rows={4}
        />
        <div className="flex justify-between items-center mt-2">
          <span className="text-sm text-text-secondary">
            {value.length}/500
          </span>
          <button
            onClick={onTranslate}
            disabled={!value.trim()}
            className="flex items-center space-x-2 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
            <span>Translate</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TranslationInput;