import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, Loader2 } from 'lucide-react';
import { ChatMessage } from '../types';
import { getArtistChatResponse } from '../services/geminiService';

export const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hey there! I'm the digital spirit of this portfolio. Ask me anything about the art, my process, or why I refuse to use a ruler.", timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    // Context from the page (mocked here, but could be dynamic)
    const context = "The user is viewing a portfolio of sketchy, high-contrast digital art. Themes include urban decay, surrealism, and coffee stains.";
    
    const responseText = await getArtistChatResponse(input, context);
    
    const aiMsg: ChatMessage = { role: 'model', text: responseText, timestamp: Date.now() };
    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto w-full">
      <div className="bg-white border-[3px] border-black shadow-[15px_15px_0px_#2d2d2d] rounded-sm overflow-hidden transform rotate-1">
        
        {/* Chat Header */}
        <div className="bg-[#2d2d2d] text-white p-4 flex items-center justify-between border-b-[3px] border-black">
          <div className="flex items-center gap-2">
            <Sparkles className="text-yellow-400" size={20} />
            <h2 className="font-['Permanent_Marker'] text-xl tracking-widest">ASK THE ARTIST</h2>
          </div>
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500 border border-white"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500 border border-white"></div>
            <div className="w-3 h-3 rounded-full bg-green-500 border border-white"></div>
          </div>
        </div>

        {/* Messages Area */}
        <div 
          ref={scrollRef}
          className="h-[400px] overflow-y-auto p-6 bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] bg-[#f4f4f4]"
        >
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div
                key={msg.timestamp}
                initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className={`mb-6 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`
                    max-w-[80%] p-4 relative font-['Architects_Daughter'] text-lg shadow-md
                    ${msg.role === 'user' 
                      ? 'bg-black text-white rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl rotate-1' 
                      : 'bg-white text-black border-2 border-black rounded-tr-2xl rounded-br-2xl rounded-bl-2xl -rotate-1'}
                  `}
                >
                  {msg.text}
                  
                  {/* Speech bubble tail */}
                  <div 
                    className={`absolute bottom-0 w-4 h-4 
                      ${msg.role === 'user' 
                        ? 'right-[-8px] bg-black [clip-path:polygon(0_0,0_100%,100%_100%)]' 
                        : 'left-[-8px] bg-white border-l-2 border-b-2 border-black [clip-path:polygon(100%_0,0_100%,100%_100%)]'}
                    `}
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isLoading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
               <div className="bg-gray-200 p-3 rounded-lg flex items-center gap-2 font-['Architects_Daughter'] border-2 border-gray-400">
                 <Loader2 className="animate-spin" size={16} />
                 <span>Mixing colors...</span>
               </div>
            </motion.div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t-[3px] border-black flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className="flex-1 font-['Architects_Daughter'] text-xl bg-transparent border-b-2 border-gray-300 focus:border-black outline-none px-2 py-1 placeholder-gray-400"
          />
          <button
            onClick={handleSend}
            disabled={isLoading}
            className="bg-black text-white p-3 rounded-full hover:bg-gray-800 transition-colors disabled:opacity-50"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};
