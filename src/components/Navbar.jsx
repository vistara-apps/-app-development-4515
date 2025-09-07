import React from 'react';
import { Languages, Globe, Book } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const Navbar = ({ currentView, onViewChange }) => {
  const navItems = [
    { id: 'translate', label: 'Translate', icon: Globe },
    { id: 'languages', label: 'Languages', icon: Languages },
    { id: 'phrasebook', label: 'Phrasebook', icon: Book },
  ];

  return (
    <nav className="bg-surface border-b border-gray-200 sticky top-0 z-50">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <Globe className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold text-text-primary">LinguaLink</span>
              <span className="text-sm text-text-secondary bg-accent/10 px-2 py-1 rounded-sm">
                Offline
              </span>
            </div>
            
            <div className="hidden md:flex space-x-1">
              {navItems.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => onViewChange(id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentView === id
                      ? 'bg-primary/10 text-primary'
                      : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <ConnectButton />
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-gray-200">
          <div className="flex justify-around py-2">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => onViewChange(id)}
                className={`flex flex-col items-center space-y-1 px-3 py-2 text-xs font-medium transition-colors ${
                  currentView === id
                    ? 'text-primary'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;