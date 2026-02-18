
import React from 'react';

export const AppLogo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`relative group ${className}`}>
      {/* Royal Shadow/Glow */}
      <div className="absolute inset-0 bg-amber-500/30 blur-[40px] rounded-full group-hover:bg-amber-400/50 transition-all duration-1000 animate-pulse"></div>
      
      <div className="relative w-full h-full glass-card rounded-[2.5rem] p-4 flex flex-col items-center justify-center border-2 border-amber-500/40 overflow-hidden shadow-2xl transition-all duration-700 group-hover:scale-105 group-hover:border-amber-400">
        {/* Subtle animated pattern inside logo box */}
        <div className="absolute inset-0 opacity-10 islamic-pattern group-hover:opacity-20 transition-opacity"></div>
        
        {/* Visual Element */}
        <div className="relative z-10 text-6xl md:text-7xl group-hover:scale-110 transition-transform duration-700 mb-2">
          🕌
        </div>
        
        {/* Logo Text / Badge */}
        <div className="relative z-10 bg-amber-500 text-emerald-950 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg">
          ALRAJAB
        </div>

        {/* Shine Overlay */}
        <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:left-full transition-all duration-1000 ease-in-out"></div>
      </div>
      
      {/* Exterior Ornaments */}
      <div className="absolute -top-3 -right-3 w-8 h-8 border-t-2 border-r-2 border-amber-500/60 rounded-tr-xl group-hover:w-10 group-hover:h-10 transition-all"></div>
      <div className="absolute -bottom-3 -left-3 w-8 h-8 border-b-2 border-l-2 border-amber-500/60 rounded-bl-xl group-hover:w-10 group-hover:h-10 transition-all"></div>
    </div>
  );
};
