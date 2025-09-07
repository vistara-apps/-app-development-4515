import React from 'react';

const PhrasebookCategory = ({ category, isSelected, onClick, variant }) => {
  const categoryNames = {
    greetings: 'Greetings',
    travel: 'Travel',
    food: 'Food & Dining',
    emergency: 'Emergency',
    shopping: 'Shopping',
    directions: 'Directions',
    accommodation: 'Accommodation',
    numbers: 'Numbers'
  };

  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        isSelected
          ? 'bg-primary text-white'
          : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
      }`}
    >
      {categoryNames[category] || category}
    </button>
  );
};

export default PhrasebookCategory;