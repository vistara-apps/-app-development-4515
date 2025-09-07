import React from 'react';

const LoadingIndicator = ({ variant = 'spinner' }) => {
  if (variant === 'dots') {
    return (
      <div className="flex items-center space-x-1">
        <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
        <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.1s' }}></div>
        <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
        <span className="ml-2 text-text-secondary">Translating...</span>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-2">
      <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
      <span className="text-text-secondary">Processing...</span>
    </div>
  );
};

export default LoadingIndicator;