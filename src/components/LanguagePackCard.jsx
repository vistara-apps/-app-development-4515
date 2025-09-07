import React, { useState } from 'react';
import { Download, Check, Lock, Star } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const LanguagePackCard = ({ pack, isPurchased, onPurchase, variant }) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [isDownloaded, setIsDownloaded] = useState(isPurchased || !pack.isPremium);
  const { createSession } = usePaymentContext();

  const handleDownload = async () => {
    if (pack.isPremium && !isPurchased) {
      // Handle purchase
      try {
        await createSession();
        onPurchase(pack.packId);
        setIsDownloaded(true);
      } catch (error) {
        console.error('Purchase failed:', error);
      }
      return;
    }

    // Simulate download
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      setIsDownloaded(true);
    }, 2000);
  };

  const getCardStyles = () => {
    switch (variant) {
      case 'purchased':
        return 'border-accent bg-accent/5';
      case 'locked':
        return 'border-gray-200 bg-gray-50';
      default:
        return 'border-gray-200 bg-surface hover:shadow-lg';
    }
  };

  const getButtonContent = () => {
    if (isDownloading) {
      return (
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
          <span>Downloading...</span>
        </div>
      );
    }

    if (isDownloaded) {
      return (
        <div className="flex items-center space-x-2 text-accent">
          <Check className="w-4 h-4" />
          <span>Downloaded</span>
        </div>
      );
    }

    if (pack.isPremium && !isPurchased) {
      return (
        <div className="flex items-center space-x-2">
          <Lock className="w-4 h-4" />
          <span>Purchase ${pack.price}</span>
        </div>
      );
    }

    return (
      <div className="flex items-center space-x-2">
        <Download className="w-4 h-4" />
        <span>Download</span>
      </div>
    );
  };

  return (
    <div className={`card transition-all duration-250 ${getCardStyles()}`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-text-primary flex items-center space-x-2">
            <span>{pack.languageName}</span>
            {pack.isPremium && <Star className="w-4 h-4 text-accent" />}
          </h3>
          <p className="text-sm text-text-secondary">{pack.isoCode.toUpperCase()}</p>
        </div>
        <span className="text-xs text-text-secondary bg-gray-100 px-2 py-1 rounded">
          {pack.sizeInMB}MB
        </span>
      </div>

      <button
        onClick={handleDownload}
        disabled={isDownloading || isDownloaded}
        className={`w-full py-2 px-4 rounded-md font-medium transition-colors ${
          isDownloaded 
            ? 'bg-accent/10 text-accent cursor-default'
            : pack.isPremium && !isPurchased
            ? 'btn-primary'
            : 'btn-outline hover:bg-primary hover:text-white'
        } disabled:opacity-50`}
      >
        {getButtonContent()}
      </button>
    </div>
  );
};

export default LanguagePackCard;