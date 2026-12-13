import React from "react";
import { motion } from "framer-motion";
import { 
  FaRocket, 
  FaLightbulb, 
  FaUsers, 
  FaSeedling, 
  FaHandHoldingHeart, 
  FaMicrochip 
} from "react-icons/fa";
import aboutusIcon from "../assets/favicon2.png";
import aboutImage from '../assets/about.png';
import editorImage from "../assets/editor.png";

const AboutUs = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    transition: { staggerChildren: 0.2 }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 bg-gradient-to-b from-green-50 to-white overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-30 pointer-events-none">
          <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-green-200 rounded-full blur-[120px]" />
          <div className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] bg-blue-100 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-700 text-sm font-bold mb-6"
          >
            <FaRocket className="text-green-600" />
            <span>Redefining Agriculture</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight"
          >
            Empowering Farmers <br />
            <span className="text-green-600">Through AI Innovation</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed"
          >
            AgroTech AI is at the forefront of the agricultural revolution, 
            blending deep tech with deep roots to solve the world's most 
            pressing food security challenges.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-green-100 rounded-[2rem] -rotate-3 z-0" />
              <img 
                src={aboutImage} 
                alt="AgroTech Team" 
                className="relative z-10 rounded-[2rem] shadow-2xl w-full object-cover aspect-video lg:aspect-square"
              />
              <div className="absolute -bottom-10 -right-10 bg-white p-6 rounded-2xl shadow-xl z-20 hidden md:block border border-green-50 max-w-[240px]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center text-white">
                    <FaMicrochip />
                  </div>
                  <span className="font-bold text-slate-800 tracking-tight">AI Integrated</span>
                </div>
                <p className="text-sm text-slate-500 font-medium italic">"Predicting the future of farming, one harvest at a time."</p>
              </div>
            </motion.div>

            <div className="space-y-8">
              <motion.div {...fadeInUp}>
                <h2 className="text-4xl font-black text-slate-900 mb-6">Our Mission 🌿</h2>
                <div className="glass p-8 rounded-3xl border border-white/60 shadow-xl relative overflow-hidden group hover:shadow-2xl transition-all duration-500">
                  <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-500">
                    <FaLightbulb size={120} />
                  </div>
                  <p className="text-lg text-slate-700 leading-relaxed mb-6 font-medium">
                    "We aim to empower farmers with innovative solutions that harness the power of AI, 
                    enabling them to achieve better yields, reduce waste, and promote sustainable 
                    farming practices globally."
                  </p>
                  <div className="flex gap-6">
                    <div className="flex flex-col">
                      <span className="text-3xl font-black text-green-600">85%</span>
                      <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Efficiency</span>
                    </div>
                    <div className="h-10 w-px bg-slate-200" />
                    <div className="flex flex-col">
                      <span className="text-3xl font-black text-green-600">10k+</span>
                      <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Farmers</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div {...fadeInUp} className="space-y-6">
                <div className="flex gap-4 p-4 rounded-2xl bg-white shadow-sm border border-slate-100 hover:border-green-200 transition-all cursor-default">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                    <FaUsers />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 mb-1">Collaborative Growth</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">Working closely with agronomists and industry experts to build practical tools.</p>
                  </div>
                </div>
                
                <div className="flex gap-4 p-4 rounded-2xl bg-white shadow-sm border border-slate-100 hover:border-green-200 transition-all cursor-default">
                  <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center shrink-0">
                    <FaSeedling />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 mb-1">Sustainable Future</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">Prioritizing ecological balance alongside profitability in agriculture.</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Why We Do It Section */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
                Revolutionizing <span className="text-green-500">Agri-Logic</span> <br />
                For The Modern Age
              </h2>
              <div className="space-y-6">
                <p className="text-slate-400 text-lg leading-relaxed">
                  AgroTech AI provides scalable, adaptable technology that helps businesses 
                  thrive in an ever-changing environment. We believe that technology should 
                  be accessible to all, regardless of the farm size.
                </p>
                <ul className="space-y-4">
                  {[
                    "AI-Driven Crop Predictions",
                    "Advanced Soil Analysis Models",
                    "Sustainable Resource Management",
                    "Global Food Security Impact"
                  ].map((item, i) => (
                    <motion.li 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3 text-slate-300 font-bold"
                    >
                      <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center text-slate-900 text-[10px]">✓</div>
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-10 bg-green-500/20 rounded-full blur-[100px]" />
              <img 
                src={editorImage} 
                alt="AgroTech Ecosystem" 
                className="relative z-10 rounded-3xl shadow-2xl border border-white/10"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-black text-slate-900 mb-4">Driven By Values</h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-sm italic">Innovation • Transparency • Sustainability</p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8"
        >
          {[
            { 
              icon: <FaHandHoldingHeart />, 
              title: "Farmer First", 
              desc: "Every line of code we write is dedicated to making a farmer's life easier and more productive.",
              color: "bg-red-50 text-red-600"
            },
            { 
              icon: <FaMicrochip />, 
              title: "Cutting Edge AI", 
              desc: "We leverage the latest in machine learning to provide high-fidelity agricultural insights.",
              color: "bg-blue-50 text-blue-600"
            },
            { 
              icon: <FaUsers />, 
              title: "Global Community", 
              desc: "Building a network of technology-enabled farmers across continents to share knowledge.",
              color: "bg-purple-50 text-purple-600"
            }
          ].map((value, i) => (
            <motion.div 
              key={i} 
              variants={fadeInUp}
              className="p-10 rounded-[2.5rem] bg-[#f8fafc] border border-slate-100 hover:bg-white hover:shadow-2xl transition-all duration-500 group"
            >
              <div className={`w-14 h-14 ${value.color} rounded-2xl flex items-center justify-center text-2xl mb-8 group-hover:scale-110 transition-transform duration-500 shadow-sm`}>
                {value.icon}
              </div>
              <h3 className="text-2xl font-black text-slate-800 mb-4 tracking-tight">{value.title}</h3>
              <p className="text-slate-500 font-medium leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Footer Branding */}
      <div className="py-20 text-center bg-green-50">
        <div className="flex items-center justify-center gap-2 mb-4 opacity-50">
          <img src={aboutusIcon} alt="Icon" className="w-8 h-8 grayscale" />
          <span className="text-xl font-black tracking-tight text-slate-900">AgroTech AI</span>
        </div>
        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Innovation for a sustainable tomorrow</p>
      </div>
    </div>
  );
};

export default AboutUs;
