import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import about from '../assets/about.png';

function About() {
  return (
    <section className="w-full py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
        
        {/* Image Section - Takes 5/12 columns */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-5 relative"
        >
          <div className="absolute inset-0 bg-green-200 blur-[100px] opacity-20 rounded-full scale-110"></div>
          <img 
            className="relative w-full h-auto rounded-[3rem] shadow-2xl hover:rotate-2 transition-transform duration-500 z-10" 
            src={about} 
            alt="About Us" 
          />
        </motion.div>

        {/* Text Section - Takes 7/12 columns */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">
              Empowering Agriculture <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-400">Through Innovation</span>
            </h2>
          </motion.div>

          {/* Mission Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass p-8 rounded-[2rem] border-white/40 mb-8 hover:shadow-xl transition-shadow group"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-green-600 text-2xl group-hover:scale-110 transition-transform">
                🌟
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Our Mission</h3>
                <p className="text-slate-600 leading-relaxed font-medium">
                  We aim to empower farmers with innovative solutions that harness the power of AI, enabling them to achieve better yields, reduce waste, and promote sustainable farming practices globally.
                </p>
              </div>
            </div>
          </motion.div>

          {/* How It Works Section with Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass-dark p-8 rounded-[2rem] border-white/10 mb-8"
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="text-green-600">☑️</span> Seamless Integration
            </h3>
            <ul className="space-y-3 text-slate-600 font-medium">
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                Access various ML models for crop & soil analysis
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                Informed decisions on management & pest control
              </li>
            </ul>
          </motion.div>

          {/* Explore Button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-slate-900 text-white py-4 px-10 rounded-2xl shadow-lg hover:bg-slate-800 transition-all font-bold text-lg"
            >
              Explore Products <span>→</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
