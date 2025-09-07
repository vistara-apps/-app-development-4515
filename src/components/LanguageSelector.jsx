import React from 'react';
import { ChevronDown } from 'lucide-react';

const LanguageSelector = ({ value, onChange, languages, variant, label }) => {
  const selectedLanguage = languages.find(lang => lang.isoCode === value);

  if (variant === 'mobile') {
    return (
      <div className="w-full">
        <label className="block text-sm font-medium text-text-secondary mb-1">
          {label}
        </label>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
        >
          {languages.map((lang) => (
            <option key={lang.isoCode} value={lang.isoCode}>
              {lang.languageName}
            </option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-text-secondary mb-2">
        {label}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="appearance-none bg-surface border border-gray-300 rounded-md px-4 py-2 pr-8 text-text-primary focus:ring-2 focus:ring-primary focus:border-transparent min-w-[140px]"
        >
          {languages.map((lang) => (
            <option key={lang.isoCode} value={lang.isoCode}>
              {lang.languageName}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary pointer-events-none" />
      </div>
    </div>
  );
};

export default LanguageSelector;