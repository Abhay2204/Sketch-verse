import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { SectionId } from '../types';

interface NavigationProps {
  activeSection: SectionId;
  scrollToSection: (id: SectionId) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeSection, scrollToSection }) => {
  const [hidden, setHidden] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
      setIsOpen(false);
    } else {
      setHidden(false);
    }
  });

  const navItems = [
    { id: SectionId.HOME, label: 'Start' },
    { id: SectionId.GALLERY, label: 'Work' },
    { id: SectionId.PROCESS, label: 'Process' },
    { id: SectionId.SERVICES, label: 'Services' },
    { id: SectionId.ABOUT, label: 'Artist' },
    { id: SectionId.CHAT, label: 'Ask AI' },
  ];

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: -100 },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4 flex justify-between items-center pointer-events-none"
    >
      {/* Logo Area */}
      <div 
        onClick={() => scrollToSection(SectionId.HOME)}
        className="cursor-pointer pointer-events-auto bg-white border-2 border-black p-2 rotate-[-2deg] shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:rotate-0 transition-transform duration-300 hover:bg-yellow-100"
      >
        <h1 className="font-['Permanent_Marker'] text-xl md:text-2xl tracking-tighter select-none">SKETCH<span className="text-red-500">.</span>VERSE</h1>
      </div>

      {/* Desktop Menu */}
      <div className="hidden lg:flex gap-4 pointer-events-auto bg-white/95 backdrop-blur-sm border-2 border-black px-6 py-3 rounded-full shadow-[4px_4px_0px_rgba(0,0,0,1)]">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className={`font-['Architects_Daughter'] text-lg px-2 transition-all duration-200 hover:scale-110 ${
              activeSection === item.id 
                ? 'underline decoration-wavy decoration-red-500 text-black font-bold decoration-2' 
                : 'text-gray-600 hover:text-black'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Mobile Menu Button */}
      <div className="lg:hidden pointer-events-auto">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-white border-2 border-black p-2 shadow-[4px_4px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="absolute top-20 right-4 w-64 bg-white border-4 border-black shadow-[8px_8px_0px_rgba(0,0,0,1)] p-6 flex flex-col gap-4 lg:hidden pointer-events-auto origin-top-right rotate-1 z-50"
        >
           {/* Tape */}
           <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-gray-200/80 rotate-3 border border-gray-300"></div>

          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                scrollToSection(item.id);
                setIsOpen(false);
              }}
              className="font-['Permanent_Marker'] text-2xl text-left hover:text-red-600 border-b-2 border-dashed border-gray-200 pb-2 active:pl-2 transition-all"
            >
              {item.label}
            </button>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
};