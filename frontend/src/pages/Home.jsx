import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import heroImage from '../assets/hero.png';
import Features from '../components/Features';
import About from './About';
import Showcase from '../components/Showcase';
import TestimonialSlider from '../components/TestimonialSlider';
import FAQ from '../components/FAQ';
import { FaComment } from "react-icons/fa";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AdvantagesDisadvantages from '../components/AdvDis'; // Import the new component
import "../styles/ChatbotButton.css";


export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);



  return (
    <div className="relative min-h-screen bg-[#fcfdfa] overflow-x-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-[800px] overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[60%] bg-green-100/40 blur-[120px] rounded-full"></div>
        <div className="absolute top-[10%] right-[-5%] w-[35%] h-[50%] bg-emerald-100/30 blur-[100px] rounded-full"></div>
      </div>

      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        toastClassName="custom-toast"
        bodyClassName="custom-toast-body"
        className="mt-16"
      />

      {/* Hero Section */}
      <div className="relative z-10 px-4 pt-32 pb-20 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-green-700 uppercase bg-green-100 rounded-full"
            >
              Seed to Success with AI
            </motion.div>
            <h1 className="text-5xl font-black tracking-tight text-slate-900 sm:text-6xl lg:text-7xl leading-[1.1]">
              Welcome to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-emerald-500">AgroTech AI</span>
            </h1>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl">
              Revolutionizing agriculture through intelligent insights. From precision crop prediction to deep soil analysis, we empower farmers with the world's most advanced AI tools.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/products"
                  className="px-8 py-4 text-lg font-bold text-white bg-green-600 border-2 border-transparent rounded-2xl shadow-[0_10px_20px_-5px_rgba(22,163,74,0.4)] hover:bg-green-700 transition-all flex items-center gap-2"
                >
                  Explore Now <span className="text-xl">→</span>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/about"
                  className="px-8 py-4 text-lg font-bold text-green-700 bg-white border-2 border-green-100 rounded-2xl hover:bg-green-50 transition-all flex items-center justify-center"
                >
                  Learn More
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Hero Image / Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute inset-0 bg-green-200 blur-[80px] opacity-30 rounded-full scale-110"></div>
            <div className="relative glass p-4 rounded-[2.5rem] border-white/50 overflow-hidden shadow-2xl">
              <img
                src={heroImage}
                alt="AgroTech AI Hero"
                className="w-full h-auto object-cover rounded-[2rem] transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-10 left-10 glass-dark px-6 py-4 rounded-2xl border-white/20">
                <p className="text-green-800 font-bold flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  98% Accuracy in Predictions
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* How It Works Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-4">How It Works</h2>
            <p className="text-slate-600">Three simple steps to smarter farming</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {[
              { step: "01", title: "Data Collection", desc: "Gather real-time data on soil, weather, and crop health using IoT sensors.", color: "from-green-500 to-emerald-600" },
              { step: "02", title: "Analysis", desc: "Our neural networks process millions of data points to find hidden patterns.", color: "from-emerald-500 to-teal-600" },
              { step: "03", title: "Optimization", desc: "Get precision recommendations to maximize yield and minimize costs.", color: "from-teal-500 to-cyan-600" }
            ].map((item, id) => (
              <motion.div
                key={id}
                whileHover={{ y: -10 }}
                className="group relative p-8 glass rounded-[2rem] border-white/40 hover:border-green-200/50 transition-all h-full"
              >
                <div className={`w-14 h-14 mb-6 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white text-2xl font-black shadow-lg`}>
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Components */}
      <Features />
      <About />
      <Showcase />
      <AdvantagesDisadvantages />
      <TestimonialSlider />
      <FAQ />
    </div>
  );
}
