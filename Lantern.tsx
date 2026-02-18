
import React from 'react';

export const Lantern: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 100 150" className="w-full h-full">
        <defs>
          <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>
        
        {/* Glow behind */}
        <circle cx="50" cy="75" r="40" fill="url(#lanternGlow)" className="animate-pulse" />

        {/* Handle */}
        <path d="M40 20 Q50 5 60 20" fill="none" stroke="#fbbf24" strokeWidth="3" />
        
        {/* Top */}
        <path d="M30 40 L50 20 L70 40 Z" fill="#92400e" stroke="#fbbf24" strokeWidth="2" />
        
        {/* Body */}
        <path d="M25 40 L75 40 L85 110 L15 110 Z" fill="#b45309" stroke="#fbbf24" strokeWidth="2" />
        
        {/* Windows */}
        <rect x="35" y="50" width="10" height="50" fill="#fde68a" opacity="0.9" />
        <rect x="55" y="50" width="10" height="50" fill="#fde68a" opacity="0.9" />
        
        {/* Inner Light */}
        <circle cx="50" cy="75" r="8" fill="#fff" className="blur-[2px] animate-pulse" />

        {/* Base */}
        <rect x="25" y="110" width="50" height="10" fill="#92400e" stroke="#fbbf24" strokeWidth="2" />
      </svg>
    </div>
  );
};
