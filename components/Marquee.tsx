import React from 'react';
import { motion } from 'framer-motion';

interface MarqueeProps {
  text: string;
  className?: string;
  direction?: 'left' | 'right';
}

export const Marquee: React.FC<MarqueeProps> = ({ text, className = '', direction = 'left' }) => {
  return (
    <div className={`relative overflow-hidden py-3 border-y-4 border-black z-20 shadow-[0_4px_0_rgba(0,0,0,0.1)] ${className}`}>
      {/* Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-50 mix-blend-overlay"></div>
      
      <motion.div
        className="whitespace-nowrap flex gap-8 items-center"
        animate={{ x: direction === 'left' ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
      >
        {[...Array(10)].map((_, i) => (
          <span key={i} className="text-3xl md:text-4xl text-inherit font-['Permanent_Marker'] tracking-wider flex items-center gap-4">
            {text} <span className="text-2xl opacity-50">★</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};