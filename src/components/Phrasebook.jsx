import React, { useState } from 'react';
import PhrasebookCategory from './PhrasebookCategory';
import PhrasebookItem from './PhrasebookItem';
import { phrasebookData } from '../utils/phrasebookData';
import { Search } from 'lucide-react';

const Phrasebook = () => {
  const [selectedCategory, setSelectedCategory] = useState('greetings');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = Object.keys(phrasebookData);
  const currentPhrases = phrasebookData[selectedCategory] || [];

  const filteredPhrases = currentPhrases.filter(phrase =>
    phrase.english.toLowerCase().includes(searchTerm.toLowerCase()) ||
    phrase.translation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-text-primary mb-2">
          Essential Phrases
        </h1>
        <p className="text-text-secondary">
          Common phrases and expressions for travelers
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-md mx-auto">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
        <input
          type="text"
          placeholder="Search phrases..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Categories Sidebar */}
        <div className="lg:col-span-1">
          <h2 className="text-lg font-semibold text-text-primary mb-4">Categories</h2>
          <div className="space-y-2">
            {categories.map(category => (
              <PhrasebookCategory
                key={category}
                category={category}
                isSelected={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                variant="default"
              />
            ))}
          </div>
        </div>

        {/* Phrases List */}
        <div className="lg:col-span-3">
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-text-primary capitalize">
              {selectedCategory.replace(/([A-Z])/g, ' $1')}
            </h2>
            
            {filteredPhrases.length > 0 ? (
              <div className="space-y-2">
                {filteredPhrases.map((phrase, index) => (
                  <PhrasebookItem
                    key={index}
                    phrase={phrase}
                    variant="default"
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-text-secondary">
                  {searchTerm ? 'No phrases found matching your search.' : 'No phrases available in this category.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Phrasebook;