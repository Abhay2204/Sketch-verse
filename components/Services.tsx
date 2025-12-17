import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';

const services = [
  { 
    title: "Quick Sketch", 
    price: "₹4,000", 
    description: "Digital charcoal on virtual paper.",
    features: ["B&W Only", "Rough Style", "High Res JPG", "1 Revision"],
    color: "bg-white"
  },
  { 
    title: "Full Illustration", 
    price: "₹12,000", 
    description: "Full color detailed scene.",
    features: ["Full Color", "Detailed Background", "Source File", "Commercial Use"],
    color: "bg-yellow-50"
  },
  { 
    title: "3D Concept", 
    price: "₹25,000", 
    description: "Character turnaround & renders.",
    features: ["Model Sheet", "Texture Map", "3D Render", "Turnaround Video"],
    color: "bg-cyan-50"
  },
];

export const Services: React.FC = () => {
  return (
    <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto px-4">
      {services.map((service, index) => (
        <motion.div
          key={service.title}
          initial={{ opacity: 0, y: 50, rotate: index % 2 === 0 ? -2 : 2 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ 
            y: -15, 
            boxShadow: "16px 16px 0px #000",
            rotate: index % 2 === 0 ? 1 : -1
          }}
          className={`${service.color} border-4 border-black p-8 shadow-[8px_8px_0px_#000] flex flex-col relative overflow-visible h-full`}
        >
          {/* Decorative Tape */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-pink-500/80 -rotate-2 border border-black/10 backdrop-blur-sm z-10"></div>
          
          {/* Header */}
          <div className="mt-4 border-b-2 border-black border-dashed pb-4 mb-4">
            <h3 className="font-['Permanent_Marker'] text-3xl mb-1">{service.title}</h3>
            <p className="font-['Architects_Daughter'] text-gray-600 text-sm">{service.description}</p>
          </div>

          {/* Price */}
          <div className="text-5xl font-bold font-['Permanent_Marker'] mb-6 text-black relative inline-block self-start">
            {service.price}
            <Star className="absolute -top-2 -right-6 text-yellow-400 fill-yellow-400 w-8 h-8 animate-pulse" />
          </div>
          
          {/* Features */}
          <ul className="flex-1 space-y-4 mb-8 font-['Architects_Daughter'] text-lg">
            {service.features.map(f => (
              <li key={f} className="flex items-center gap-3">
                <div className="w-4 h-4 border-2 border-black bg-black rounded-sm" /> {f}
              </li>
            ))}
          </ul>
          
          {/* Button */}
          <button className="w-full py-4 border-4 border-black font-['Permanent_Marker'] text-xl flex items-center justify-center gap-2 hover:bg-black hover:text-white transition-all active:scale-95 bg-white relative z-20">
            COMMISSION <ArrowRight className="group-hover:translate-x-1 transition-transform" size={24} />
          </button>
        </motion.div>
      ))}
    </div>
  );
};