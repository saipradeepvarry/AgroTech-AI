import "../index.css";
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSeedling, FaMicrochip } from 'react-icons/fa';

const Preloader = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => (prev < 100 ? prev + 1 : 100));
    }, 45); // Approx 4.5s to reach 100% (matches the 5s timer in MainContent)
    return () => clearInterval(interval);
  }, []);

  const text = "AGRO TECH AI";

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#050805] overflow-hidden">
      {/* Dynamic Background Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/10 blur-[150px] rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-green-500/5 blur-[80px] rounded-full" />
      </div>

      <div className="relative flex flex-col items-center">
        {/* Animated Core Graphics */}
        <div className="relative mb-16">
          {/* Outer Pulsing Rings */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="w-40 h-40 border-[1px] border-emerald-500/20 rounded-full absolute -inset-0"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="w-40 h-40 border-t-2 border-emerald-500 rounded-full absolute -inset-0"
          />
          <motion.div 
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-56 h-56 bg-emerald-500/5 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          />

          {/* Central Glass Card for Icon */}
          <div className="w-40 h-40 bg-white/5 backdrop-blur-3xl rounded-full border border-white/10 flex items-center justify-center shadow-[0_0_50px_rgba(16,185,129,0.1)] relative z-10 overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 via-transparent to-white/5" />
             <motion.div
               animate={{ 
                y: [0, -10, 0],
                filter: ["drop-shadow(0 0 5px #10b981)", "drop-shadow(0 0 20px #10b981)", "drop-shadow(0 0 5px #10b981)"]
               }}
               transition={{ duration: 3, repeat: Infinity }}
               className="text-emerald-500 text-5xl"
             >
               <FaSeedling />
             </motion.div>
          </div>
        </div>

        {/* Sophisticated Typographic Entrance */}
        <div className="flex gap-2 mb-8">
            {text.split("").map((char, index) => (
                <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ delay: 0.1 + index * 0.05, duration: 0.8 }}
                    className="text-white text-5xl md:text-6xl font-black tracking-tighter"
                >
                    {char === " " ? "\u00A0" : char}
                </motion.span>
            ))}
        </div>

        {/* Shimmer/Pulse Element for Text */}
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-emerald-400 font-black uppercase tracking-[0.5em] text-[10px] mb-12 flex items-center gap-4"
        >
            <span className="w-12 h-[1px] bg-gradient-to-r from-transparent to-emerald-500" />
            Empowering Agriculture with Intelligence
            <span className="w-12 h-[1px] bg-gradient-to-l from-transparent to-emerald-500" />
        </motion.div>

        {/* Modern Progress Bar */}
        <div className="w-64 h-[2px] bg-white/5 rounded-full relative overflow-hidden">
            <motion.div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-emerald-400 to-green-600 shadow-[0_0_10px_#10b981]"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
            />
        </div>
        <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            className="mt-4 text-emerald-500 font-mono text-xs tracking-widest uppercase"
        >
            Initializing Neural Core {progress}%
        </motion.p>
      </div>

      {/* Background Micro-Particles (SVG) */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
         <svg width="100%" height="100%">
            {[...Array(20)].map((_, i) => (
                <motion.circle
                    key={i}
                    r={Math.random() * 2}
                    fill="#10b981"
                    initial={{ 
                        x: Math.random() * window.innerWidth, 
                        y: Math.random() * window.innerHeight 
                    }}
                    animate={{ 
                        y: [null, Math.random() * -100 - 50],
                        opacity: [0, 1, 0]
                    }}
                    transition={{ 
                        duration: Math.random() * 5 + 5, 
                        repeat: Infinity,
                        delay: Math.random() * 5
                    }}
                />
            ))}
         </svg>
      </div>
    </div>
  );
};

export default Preloader;
