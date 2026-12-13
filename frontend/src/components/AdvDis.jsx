import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import aiImage from '../assets/ai.jpg';

const AdvantagesDisadvantages = () => {
  const navigate = useNavigate();

  const points = [
    "Predicting the best crop based on soil and climate data",
    "Real-time crop monitoring using AI-powered sensors",
    "Precision farming for optimizing irrigation usage",
    "Detailed soil health analysis to enhance growth",
    "Accurate weather forecasting for plan planting",
    "Advanced yield prediction for resource planning",
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Section */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            <div className="absolute inset-0 bg-emerald-400 blur-[100px] opacity-10 rounded-full scale-110"></div>
            <div className="relative glass p-4 rounded-[3rem] border-white/60 shadow-2xl z-10">
              <img 
                src={aiImage} 
                alt="AI in Agriculture" 
                className="w-full h-auto rounded-[2.5rem] shadow-sm transform hover:scale-[1.02] transition-transform duration-700" 
              />
            </div>
          </motion.div>

          {/* Points Section */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">
              Why Choose <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-400">AI for Agriculture?</span>
            </h2>
            
            <div className="space-y-4 mb-10">
              {points.map((point, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-2xl glass-dark border-white/5 hover:bg-green-50/50 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center text-green-600 font-bold group-hover:scale-110 transition-transform">
                    ✓
                  </div>
                  <p className="text-slate-700 font-medium">{point}</p>
                </motion.div>
              ))}
            </div>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/whyai')}
              className="px-10 py-4 bg-green-600 text-white font-bold rounded-2xl shadow-lg hover:bg-green-700 transition-all flex items-center gap-2"
            >
              Learn More About AI <span className="text-xl">→</span>
            </motion.button>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AdvantagesDisadvantages;
