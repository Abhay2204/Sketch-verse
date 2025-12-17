import React from 'react';
import { motion } from 'framer-motion';
import { PenTool, Layers, Coffee, Brush } from 'lucide-react';

const steps = [
  { id: 1, title: "The Spark", icon: Coffee, desc: "Caffeine-fueled brainstorming session." },
  { id: 2, title: "Rough Sketch", icon: PenTool, desc: "Chaotic lines finding form on the canvas." },
  { id: 3, title: "Inking", icon: Layers, desc: "Committing to the shadows and structure." },
  { id: 4, title: "Polish", icon: Brush, desc: "Final textures, lighting, and details." },
];

export const ProcessTimeline: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="relative">
        {/* Horizontal Connection Line (Desktop) */}
        <div className="hidden md:block absolute top-[60px] left-10 right-10 h-3 bg-gray-100 -translate-y-1/2 rounded-full border-2 border-dashed border-gray-400 z-0"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.2, type: "spring", stiffness: 100 }}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              {/* Icon Container */}
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 15, backgroundColor: "#fff" }}
                className="w-28 h-28 bg-[#fdfbf7] border-4 border-black rounded-full flex items-center justify-center shadow-[6px_6px_0px_#000] mb-8 relative z-10 transition-colors"
              >
                <step.icon size={40} strokeWidth={2.5} />
                
                {/* Floating mini-icons */}
                <motion.div 
                   className="absolute -top-2 -right-2 w-8 h-8 bg-red-400 rounded-full border-2 border-black z-[-1]"
                   animate={{ scale: [1, 1.2, 1] }}
                   transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                />
              </motion.div>

              {/* Card */}
              <div className="bg-white p-6 border-2 border-black rotate-1 shadow-[8px_8px_0px_rgba(0,0,0,0.1)] group-hover:shadow-[12px_12px_0px_rgba(0,0,0,1)] group-hover:-rotate-1 transition-all duration-300 w-full max-w-xs relative">
                 {/* Pushpin */}
                 <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 bg-black rounded-full border-2 border-white shadow-md z-20"></div>
                 
                 <h3 className="font-['Permanent_Marker'] text-2xl mb-3">{step.title}</h3>
                 <p className="font-['Architects_Daughter'] text-gray-600 text-lg leading-tight">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};