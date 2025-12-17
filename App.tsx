import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Navigation } from './components/Navigation';
import { Gallery } from './components/Gallery';
import { ChatInterface } from './components/ChatInterface';
import { SketchyWrapper } from './components/SketchyWrapper';
import { Marquee } from './components/Marquee';
import { ProcessTimeline } from './components/ProcessTimeline';
import { Services } from './components/Services';
import { SectionId, Artwork } from './types';
import { Mail, Github, Instagram, Twitter } from 'lucide-react';

const mockArtworks: Artwork[] = [
  {
    id: '1',
    title: 'Urban Chaos',
    description: 'A study of city lines.',
    imageUrl: 'https://picsum.photos/seed/art1/600/800',
    year: '2023',
    medium: 'Digital Ink',
    tags: ['city', 'bw']
  },
  {
    id: '2',
    title: 'Silent Noise',
    description: 'Loud colors in a quiet room.',
    imageUrl: 'https://picsum.photos/seed/art2/600/800',
    year: '2024',
    medium: 'Mixed Media',
    tags: ['abstract', 'color']
  },
  {
    id: '3',
    title: 'The Architect',
    description: 'Planning the impossible.',
    imageUrl: 'https://picsum.photos/seed/art3/600/600',
    year: '2022',
    medium: 'Charcoal',
    tags: ['portrait', 'bw']
  },
  {
    id: '4',
    title: 'Dream State',
    description: 'Where logic fails.',
    imageUrl: 'https://picsum.photos/seed/art4/600/900',
    year: '2023',
    medium: 'Oil on Canvas',
    tags: ['surreal', 'color']
  },
  {
    id: '5',
    title: 'Wireframe Soul',
    description: 'Structure underneath.',
    imageUrl: 'https://picsum.photos/seed/art5/600/700',
    year: '2024',
    medium: 'Digital',
    tags: ['tech', 'bw']
  },
  {
    id: '6',
    title: 'Lost in Texture',
    description: 'Feeling the grain.',
    imageUrl: 'https://picsum.photos/seed/art6/600/800',
    year: '2023',
    medium: 'Pencil',
    tags: ['texture', 'bw']
  },
];

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionId>(SectionId.HOME);

  const homeRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const chatRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  
  // Intersection Observer to update active section in nav
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Simple mapping logic
          if (entry.target === homeRef.current) setActiveSection(SectionId.HOME);
          if (entry.target === galleryRef.current) setActiveSection(SectionId.GALLERY);
          if (entry.target === processRef.current) setActiveSection(SectionId.PROCESS);
          if (entry.target === servicesRef.current) setActiveSection(SectionId.SERVICES);
          if (entry.target === aboutRef.current) setActiveSection(SectionId.ABOUT);
          if (entry.target === chatRef.current) setActiveSection(SectionId.CHAT);
        }
      });
    }, { threshold: 0.3 });

    [homeRef, galleryRef, processRef, servicesRef, aboutRef, chatRef].forEach(ref => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: SectionId) => {
    setActiveSection(id);
    const refs = {
      [SectionId.HOME]: homeRef,
      [SectionId.GALLERY]: galleryRef,
      [SectionId.PROCESS]: processRef,
      [SectionId.SERVICES]: servicesRef,
      [SectionId.ABOUT]: aboutRef,
      [SectionId.CHAT]: chatRef,
    };
    refs[id]?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#fdfbf7] selection:bg-black selection:text-white overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-2 bg-gradient-to-r from-red-500 via-yellow-400 to-blue-500 origin-left z-[100]"
        style={{ scaleX }}
      />

      <Navigation activeSection={activeSection} scrollToSection={scrollToSection} />

      {/* Grid Background */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-5" 
           style={{ backgroundImage: 'linear-gradient(#000 2px, transparent 2px), linear-gradient(90deg, #000 2px, transparent 2px)', backgroundSize: '60px 60px' }}>
      </div>

      {/* Floating Ink Splatters (Parallax) */}
      <motion.div style={{ y: useTransform(scrollYProgress, [0, 1], [0, -200]) }} className="fixed top-20 left-10 w-64 h-64 bg-black/5 rounded-full blur-3xl pointer-events-none z-0" />
      <motion.div style={{ y: useTransform(scrollYProgress, [0, 1], [0, -400]) }} className="fixed top-[40%] right-10 w-96 h-96 bg-cyan-200/10 rounded-full blur-3xl pointer-events-none z-0" />
      <motion.div style={{ y: useTransform(scrollYProgress, [0, 1], [0, -100]) }} className="fixed bottom-10 left-[20%] w-48 h-48 bg-yellow-400/10 rounded-full blur-3xl pointer-events-none z-0" />

      {/* Hero Section */}
      <section ref={homeRef} className="relative min-h-screen flex items-center justify-center overflow-hidden z-10 pt-20">
        <motion.div style={{ y: backgroundY }} className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
           <h1 className="text-[30vw] font-bold font-['Permanent_Marker'] leading-none">ART</h1>
        </motion.div>
        
        {/* Top Left Sticky Note */}
        <motion.div 
          className="absolute top-24 left-8 md:left-16 z-30"
          initial={{ x: -100, opacity: 0, rotate: -10 }}
          animate={{ x: 0, opacity: 1, rotate: -8 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <motion.div 
            className="bg-yellow-300 p-3 w-40 shadow-lg transform border-2 border-yellow-400"
            whileHover={{ rotate: 0, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="font-['Permanent_Marker'] text-xs text-black">
              <div className="text-[10px] mb-1 text-gray-600">LATEST</div>
              <div className="font-bold text-sm">Urban Chaos</div>
              <div className="text-[10px] mt-1">Digital • 2024</div>
            </div>
            <div className="absolute -top-2 left-3 w-6 h-3 bg-gray-200 opacity-70 rotate-12 border border-gray-300"></div>
          </motion.div>
        </motion.div>

        {/* Top Right Sticky Note */}
        <motion.div 
          className="absolute top-32 right-8 md:right-16 z-30"
          initial={{ x: 100, opacity: 0, rotate: 10 }}
          animate={{ x: 0, opacity: 1, rotate: 6 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <motion.div 
            className="bg-pink-300 p-3 w-40 shadow-lg transform border-2 border-pink-400"
            whileHover={{ rotate: 0, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="font-['Permanent_Marker'] text-xs text-black">
              <div className="text-[10px] mb-1 text-gray-600">FEATURED</div>
              <div className="font-bold text-sm">Silent Noise</div>
              <div className="text-[10px] mt-1">Mixed Media</div>
            </div>
            <div className="absolute -top-2 right-4 w-6 h-3 bg-gray-200 opacity-70 -rotate-12 border border-gray-300"></div>
          </motion.div>
        </motion.div>

        {/* Bottom Left Sticky Note */}
        <motion.div 
          className="absolute bottom-32 left-12 md:left-20 z-30"
          initial={{ x: -100, opacity: 0, rotate: 8 }}
          animate={{ x: 0, opacity: 1, rotate: 5 }}
          transition={{ delay: 1.4, duration: 0.8 }}
        >
          <motion.div 
            className="bg-green-300 p-3 w-40 shadow-lg transform border-2 border-green-400"
            whileHover={{ rotate: 0, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="font-['Permanent_Marker'] text-xs text-black">
              <div className="text-[10px] mb-1 text-gray-600">COMMISSION</div>
              <div className="font-bold text-sm">The Architect</div>
              <div className="text-[10px] mt-1">Charcoal • 2022</div>
            </div>
            <div className="absolute -top-2 left-5 w-6 h-3 bg-gray-200 opacity-70 rotate-45 border border-gray-300"></div>
          </motion.div>
        </motion.div>

        {/* Bottom Right Sticky Note */}
        <motion.div 
          className="absolute bottom-24 right-12 md:right-20 z-30"
          initial={{ x: 100, opacity: 0, rotate: -6 }}
          animate={{ x: 0, opacity: 1, rotate: -4 }}
          transition={{ delay: 1.6, duration: 0.8 }}
        >
          <motion.div 
            className="bg-blue-300 p-3 w-40 shadow-lg transform border-2 border-blue-400"
            whileHover={{ rotate: 0, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="font-['Permanent_Marker'] text-xs text-black">
              <div className="text-[10px] mb-1 text-gray-600">PORTFOLIO</div>
              <div className="font-bold text-sm">Dream State</div>
              <div className="text-[10px] mt-1">Oil • 2023</div>
            </div>
            <div className="absolute -top-2 right-3 w-6 h-3 bg-gray-200 opacity-70 -rotate-6 border border-gray-300"></div>
          </motion.div>
        </motion.div>

        {/* Center Right Stats Note */}
        <motion.div 
          className="absolute top-1/2 right-4 md:right-8 -translate-y-1/2 z-30"
          initial={{ x: 100, opacity: 0, rotate: 12 }}
          animate={{ x: 0, opacity: 1, rotate: 8 }}
          transition={{ delay: 1.8, duration: 0.8 }}
        >
          <motion.div 
            className="bg-orange-300 p-3 w-36 shadow-lg transform border-2 border-orange-400"
            whileHover={{ rotate: 0, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="font-['Permanent_Marker'] text-xs text-black">
              <div className="text-[10px] mb-1 text-gray-600">STATS</div>
              <div className="font-bold text-sm">50+ Works</div>
              <div className="text-[10px] mt-1">15 Exhibitions</div>
            </div>
            <div className="absolute -top-2 left-6 w-6 h-3 bg-gray-200 opacity-70 rotate-12 border border-gray-300"></div>
          </motion.div>
        </motion.div>
        
        <div className="relative z-20 text-center px-4">
          <SketchyWrapper>
            <motion.div 
              initial={{ scale: 0.8, opacity: 0, rotate: -2 }} 
              animate={{ scale: 1, opacity: 1, rotate: 0 }} 
              transition={{ duration: 0.8, ease: "circOut" }}
              className="border-8 border-black p-8 md:p-20 bg-white shadow-[20px_20px_0px_#000] relative"
            >
              {/* Decorative Corner Screws */}
              <div className="absolute top-4 left-4 w-4 h-4 bg-gray-300 rounded-full border border-black flex items-center justify-center"><div className="w-full h-[1px] bg-black rotate-45"></div></div>
              <div className="absolute top-4 right-4 w-4 h-4 bg-gray-300 rounded-full border border-black flex items-center justify-center"><div className="w-full h-[1px] bg-black rotate-12"></div></div>
              <div className="absolute bottom-4 left-4 w-4 h-4 bg-gray-300 rounded-full border border-black flex items-center justify-center"><div className="w-full h-[1px] bg-black rotate-90"></div></div>
              <div className="absolute bottom-4 right-4 w-4 h-4 bg-gray-300 rounded-full border border-black flex items-center justify-center"><div className="w-full h-[1px] bg-black rotate-0"></div></div>

              <motion.h1 
                className="text-6xl md:text-9xl font-['Permanent_Marker'] mb-4 leading-[0.9] tracking-tighter"
                initial={{ x: -50 }} animate={{ x: 0 }}
              >
                SKETCH<br/>VERSE
              </motion.h1>
              <motion.div 
                 className="h-2 bg-black w-1/2 mx-auto my-6 rounded-full"
                 initial={{ width: 0 }} animate={{ width: "50%" }} transition={{ delay: 0.5 }}
              />
              <motion.p 
                className="text-xl md:text-3xl font-['Architects_Daughter'] text-gray-600 max-w-lg mx-auto"
                initial={{ x: 50 }} animate={{ x: 0 }}
              >
                A 3D journey through 2D chaos.
              </motion.p>
            </motion.div>
          </SketchyWrapper>
        </div>


      </section>

      <div className="py-8">
        <Marquee text="OPEN FOR COMMISSIONS" direction="left" className="bg-[#ff4757] text-white border-black" />
      </div>

      {/* Gallery Section */}
      <section ref={galleryRef} className="py-32 relative z-10">
         <div className="container mx-auto mb-20 px-4 relative">
            <h2 className="text-6xl md:text-8xl font-['Gloria_Hallelujah'] text-center mb-6 relative z-10">
              <span className="relative inline-block">
                The Works
                <svg className="absolute w-full h-6 -bottom-2 left-0 text-yellow-400 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h2>
            <p className="text-center font-['Architects_Daughter'] text-2xl text-gray-500 max-w-2xl mx-auto">
              Hand-picked pixels from the void. Hover to interact.
            </p>
         </div>
         <Gallery artworks={mockArtworks} />
      </section>

      {/* Process Section */}
      <section ref={processRef} className="py-32 bg-[#f4f4f4] relative z-10 border-y-4 border-black overflow-hidden">
        {/* Background Scribbles */}
        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/notebook.png')]"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center mb-16">
            <div className="bg-black text-white px-6 py-2 rotate-2 mb-4 font-['Permanent_Marker'] text-xl">HOW IT WORKS</div>
            <h2 className="text-5xl md:text-7xl font-['Permanent_Marker'] text-center">THE PROCESS</h2>
          </div>
          <ProcessTimeline />
        </div>
      </section>

      {/* Services Section */}
      <section ref={servicesRef} className="py-32 relative z-10">
         <div className="container mx-auto mb-20 px-4">
             <h2 className="text-5xl md:text-7xl font-['Gloria_Hallelujah'] text-center mb-6">
               Commissions
             </h2>
             <p className="text-center font-['Architects_Daughter'] text-xl text-gray-500">
               Want your own piece of the verse? Select a tier.
             </p>
         </div>
         <Services />
      </section>

      <div className="py-8 transform -rotate-1">
        <Marquee text="LATEST EXHIBITION: MUMBAI ART DISTRICT 2025" direction="right" className="bg-black text-yellow-400" />
      </div>

      {/* About Section */}
      <section ref={aboutRef} className="py-32 bg-[#1a1a1a] text-[#fdfbf7] relative z-10 clip-path-polygon-[0_0_100%_5%_100%_100%_0_95%]">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="relative order-2 md:order-1"
          >
            <div className="absolute inset-0 bg-white translate-x-6 translate-y-6 border-4 border-gray-600"></div>
            <div className="absolute inset-0 bg-red-500/20 translate-x-3 translate-y-3 mix-blend-screen"></div>
            <img 
              src="https://picsum.photos/id/64/800/1000" 
              alt="Artist" 
              className="relative z-10 w-full grayscale contrast-125 border-4 border-white shadow-2xl"
            />
            {/* Hand drawn tape */}
            <div className="absolute -top-6 -right-6 w-40 h-12 bg-yellow-300/90 rotate-12 z-20 shadow-lg flex items-center justify-center font-['Permanent_Marker'] text-black text-xl border-2 border-black/20">
              EST. 199X
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <div className="inline-block border-b-4 border-red-500 mb-6">
              <h2 className="text-6xl font-['Permanent_Marker'] text-white">THE ARTIST</h2>
            </div>
            
            <div className="mb-6">
              <h3 className="text-4xl font-['Permanent_Marker'] text-yellow-400 mb-2">Naina Roy...</h3>
            </div>
            
            <div className="space-y-6 font-['Architects_Daughter'] text-xl leading-relaxed text-gray-300">
              <p>
                <span className="text-4xl text-white font-['Permanent_Marker'] float-left mr-2 mt-[-10px]">I</span>
                believe that perfection is boring. The world is messy, sketched out in rough lines and bold mistakes. 
              </p>
              <p>
                Based in the digital ether, I create works that bridge the gap between structure and chaos. Using a mix of code, charcoal, and caffeine, I try to find the ghost in the machine.
              </p>
              <p>
                My tools are simple: a tablet, a worn-out stylus, and an obsession with high-contrast aesthetics.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4 mt-10">
               <a href="#" className="flex items-center gap-2 border-2 border-white px-6 py-3 font-['Permanent_Marker'] hover:bg-white hover:text-black transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_#fff]">
                  <Instagram size={20} /> INSTAGRAM
               </a>
               <a href="#" className="flex items-center gap-2 border-2 border-white px-6 py-3 font-['Permanent_Marker'] hover:bg-white hover:text-black transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_#fff]">
                  <Twitter size={20} /> TWITTER
               </a>
               <a href="#" className="flex items-center gap-2 border-2 border-white px-6 py-3 font-['Permanent_Marker'] hover:bg-white hover:text-black transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_#fff]">
                  <Github size={20} /> GITHUB
               </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Chat / Contact Section */}
      <section ref={chatRef} className="py-40 relative z-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-['Gloria_Hallelujah'] mb-4 bg-white inline-block px-4 border-2 border-black rotate-1 shadow-[4px_4px_0px_#000]">
              Ask the Artist
            </h2>
            <p className="mt-6 font-['Architects_Daughter'] text-xl text-gray-600 bg-white inline-block px-2">
              (Powered by an AI with an attitude)
            </p>
          </div>
          <ChatInterface />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t-8 border-black pt-16 pb-8 relative overflow-hidden">
        {/* Footer Texture */}
        <div className="absolute top-0 left-0 w-full h-4 bg-[repeating-linear-gradient(45deg,black,black_10px,white_10px,white_20px)] opacity-20"></div>

        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-12 text-center md:text-left">
           <div>
             <h3 className="font-['Permanent_Marker'] text-3xl mb-4">SKETCH.VERSE</h3>
             <p className="font-['Architects_Daughter'] text-gray-600">
               Creating digital chaos since 2024. All rights reserved, or whatever.
             </p>
           </div>
           
           <div className="flex flex-col gap-2 font-['Architects_Daughter'] text-lg items-center">
              <span className="font-bold mb-2 font-['Permanent_Marker']">LINKS</span>
              <a href="#" className="hover:underline decoration-wavy decoration-red-500">Gallery</a>
              <a href="#" className="hover:underline decoration-wavy decoration-red-500">Commission</a>
              <a href="#" className="hover:underline decoration-wavy decoration-red-500">Shop (Soon)</a>
           </div>

           <div className="flex flex-col gap-4 items-center md:items-end">
              <a href="mailto:hello@sketchverse.com" className="flex items-center gap-2 font-['Permanent_Marker'] text-xl hover:text-red-500 transition-colors">
                hello@sketchverse.com <Mail size={20}/> 
              </a>
              <div className="flex gap-4">
                 <div className="w-10 h-10 bg-black text-white flex items-center justify-center rounded-full hover:bg-red-500 transition-colors cursor-pointer"><Instagram size={20}/></div>
                 <div className="w-10 h-10 bg-black text-white flex items-center justify-center rounded-full hover:bg-red-500 transition-colors cursor-pointer"><Twitter size={20}/></div>
                 <div className="w-10 h-10 bg-black text-white flex items-center justify-center rounded-full hover:bg-red-500 transition-colors cursor-pointer"><Github size={20}/></div>
              </div>
           </div>
        </div>
        
        <div className="text-center mt-12 pt-8 border-t-2 border-gray-100 font-['Architects_Daughter'] text-gray-400 text-sm">
           Designed with chaos. Built with code.
        </div>
      </footer>
    </div>
  );
};

export default App;