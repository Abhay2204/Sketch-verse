import React from 'react';
import { motion } from 'framer-motion';
import { Artwork } from '../types';

interface GalleryProps {
  artworks: Artwork[];
}

export const Gallery: React.FC<GalleryProps> = ({ artworks }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 px-4 max-w-7xl mx-auto">
      {artworks.map((art, index) => (
        <motion.div
          key={art.id}
          initial={{ opacity: 0, y: 100, rotate: index % 2 === 0 ? -5 : 5 }}
          whileInView={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -2 : 2 }}
          viewport={{ once: true, margin: "-50px" }}
          whileHover={{ 
            scale: 1.05, 
            rotate: 0, 
            zIndex: 10,
            transition: { type: "spring", stiffness: 300 } 
          }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          className="group relative"
        >
          {/* Paper Frame */}
          <div className="bg-white p-4 pb-12 border-2 border-black shadow-[10px_10px_0px_rgba(0,0,0,0.8)] relative overflow-hidden">
            
            {/* Tape Effect */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-8 bg-[#ffffffaa] border border-gray-300 rotate-1 shadow-sm z-20 backdrop-blur-sm"></div>

            <div className="relative overflow-hidden border-2 border-black aspect-[3/4] grayscale group-hover:grayscale-0 transition-all duration-500">
               <img 
                 src={art.imageUrl} 
                 alt={art.title} 
                 className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
               />
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/canvas-orange.png')] opacity-30 pointer-events-none mix-blend-multiply"></div>
            </div>

            <div className="mt-4 text-center">
              <h3 className="font-['Permanent_Marker'] text-2xl mb-1">{art.title}</h3>
              <p className="font-['Architects_Daughter'] text-gray-600 text-sm">{art.medium} • {art.year}</p>
            </div>

            {/* Scribble decoration */}
            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
               <svg width="40" height="20" viewBox="0 0 100 50">
                  <path d="M0,25 Q25,0 50,25 T100,25" fill="none" stroke="#ef4444" strokeWidth="4" />
               </svg>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
