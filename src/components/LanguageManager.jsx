import React, { useState } from 'react';
import LanguagePackCard from './LanguagePackCard';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Search, Crown } from 'lucide-react';

const LanguageManager = ({ languagePacks, userPurchases, onPurchase }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showLifetimeModal, setShowLifetimeModal] = useState(false);
  const { createSession } = usePaymentContext();

  const filteredPacks = languagePacks.filter(pack =>
    pack.languageName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const freePacks = filteredPacks.filter(pack => !pack.isPremium);
  const premiumPacks = filteredPacks.filter(pack => pack.isPremium);
  const purchasedCount = userPurchases.length;
  const totalPremiumPacks = languagePacks.filter(pack => pack.isPremium).length;

  const handleLifetimePurchase = async () => {
    try {
      await createSession();
      // Unlock all premium packs
      const allPremiumPackIds = languagePacks
        .filter(pack => pack.isPremium)
        .map(pack => pack.packId);
      
      allPremiumPackIds.forEach(packId => {
        if (!userPurchases.includes(packId)) {
          onPurchase(packId);
        }
      });
      
      setShowLifetimeModal(false);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-text-primary mb-2">
          Language Packs
        </h1>
        <p className="text-text-secondary">
          Download and manage offline language packs
        </p>
      </div>

      {/* Search and Lifetime Offer */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Search languages..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        
        <button
          onClick={() => setShowLifetimeModal(true)}
          className="flex items-center space-x-2 bg-accent text-white px-6 py-2 rounded-md font-medium hover:bg-accent/90 transition-colors"
        >
          <Crown className="w-4 h-4" />
          <span>Lifetime Access $19.99</span>
        </button>
      </div>

      {/* Statistics */}
      <div className="card bg-primary/5 border border-primary/20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-primary">{freePacks.length}</div>
            <div className="text-sm text-text-secondary">Free Languages</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-accent">{purchasedCount}</div>
            <div className="text-sm text-text-secondary">Purchased</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-text-primary">{totalPremiumPacks}</div>
            <div className="text-sm text-text-secondary">Premium Available</div>
          </div>
        </div>
      </div>

      {/* Free Language Packs */}
      {freePacks.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold text-text-primary mb-4">
            Free Languages
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {freePacks.map(pack => (
              <LanguagePackCard
                key={pack.packId}
                pack={pack}
                isPurchased={userPurchases.includes(pack.packId)}
                onPurchase={onPurchase}
                variant="available"
              />
            ))}
          </div>
        </div>
      )}

      {/* Premium Language Packs */}
      {premiumPacks.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold text-text-primary mb-4">
            Premium Languages
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {premiumPacks.map(pack => (
              <LanguagePackCard
                key={pack.packId}
                pack={pack}
                isPurchased={userPurchases.includes(pack.packId)}
                onPurchase={onPurchase}
                variant={userPurchases.includes(pack.packId) ? "purchased" : "locked"}
              />
            ))}
          </div>
        </div>
      )}

      {/* Lifetime Purchase Modal */}
      {showLifetimeModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-text-primary mb-4">
              Lifetime Access
            </h3>
            <p className="text-text-secondary mb-6">
              Unlock all {totalPremiumPacks} premium language packs forever. 
              Perfect for frequent travelers and language enthusiasts.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowLifetimeModal(false)}
                className="flex-1 btn-outline"
              >
                Cancel
              </button>
              <button
                onClick={handleLifetimePurchase}
                className="flex-1 btn-primary"
              >
                Purchase $19.99
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguageManager;