import React from 'react';

export const WaveformVisualizer = ({ isActive = false, count = 24, height = 36, color = 'orange' }) => {
  const bars = Array.from({ length: count });

  const getColorClasses = () => {
    switch (color) {
      case 'cyan':
        return 'bg-cyan-400 shadow-[0_0_8px_rgba(56,189,248,0.6)]';
      case 'emerald':
        return 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]';
      case 'purple':
        return 'bg-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.6)]';
      default:
        return 'bg-iqoo-orange shadow-[0_0_10px_rgba(255,107,0,0.8)]';
    }
  };

  return (
    <div 
      className="flex items-center justify-center gap-[3px] py-1"
      style={{ height: `${height}px` }}
    >
      {bars.map((_, i) => {
        // Generate pseudo-random animated heights when active
        const animDelay = (i * 0.05).toFixed(2);
        const animDuration = (0.4 + (i % 5) * 0.15).toFixed(2);
        const staticHeight = isActive ? `${20 + ((i * 17) % 75)}%` : '15%';

        return (
          <div
            key={i}
            className={`w-[3px] rounded-full transition-all duration-150 ${getColorClasses()}`}
            style={{
              height: staticHeight,
              animation: isActive ? `pulseHeight ${animDuration}s ease-in-out infinite alternate` : 'none',
              animationDelay: `${animDelay}s`
            }}
          />
        );
      })}
      <style>{`
        @keyframes pulseHeight {
          0% { height: 15%; opacity: 0.5; }
          50% { height: 95%; opacity: 1; }
          100% { height: 35%; opacity: 0.7; }
        }
      `}</style>
    </div>
  );
};
