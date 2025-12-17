import React from 'react';

interface SketchyWrapperProps {
  children: React.ReactNode;
  className?: string;
  intensity?: 'low' | 'medium' | 'high';
}

export const SketchyWrapper: React.FC<SketchyWrapperProps> = ({ children, className = '', intensity = 'medium' }) => {
  // We apply an animation that cycles through the SVG filters defined in index.html
  // Creating a "boiling line" animation effect common in hand-drawn animation.
  
  const animationName = `squiggly-anim`;
  
  // Inline style for the keyframes injection (since Tailwind doesn't support this specific SVG filter trick easily)
  const style = {
    animation: `${animationName} 0.4s infinite linear`,
  };

  return (
    <div className={`${className} relative`} style={style}>
      <style>{`
        @keyframes ${animationName} {
          0% { filter: url('#squiggly-0'); }
          25% { filter: url('#squiggly-1'); }
          50% { filter: url('#squiggly-2'); }
          75% { filter: url('#squiggly-3'); }
          100% { filter: url('#squiggly-4'); }
        }
      `}</style>
      {children}
    </div>
  );
};
