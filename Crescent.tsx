
import React from 'react';

export const Crescent: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_15px_rgba(251,191,36,0.6)]">
        <path
          d="M50 10 A40 40 0 1 0 50 90 A30 30 0 1 1 50 10"
          fill="url(#goldGradient)"
          className="animate-[pulse_4s_ease-in-out_infinite]"
        />
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="50%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>
        <circle cx="65" cy="35" r="2" fill="white" className="animate-ping" />
        <circle cx="75" cy="50" r="1.5" fill="white" className="animate-pulse" />
      </svg>
    </div>
  );
};
