import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaCookieBite, 
  FaQuestionCircle, 
  FaCogs, 
  FaListUl, 
  FaUsersCog, 
  FaSlidersH, 
  FaSyncAlt, 
  FaEnvelope,
  FaArrowLeft
} from 'react-icons/fa';

const CookiePolicy = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const sections = [
    {
      id: 1,
      icon: <FaQuestionCircle className="text-blue-500" />,
      title: "1. What Are Cookies",
      content: "Cookies are small pieces of data stored on your device when you visit a website. They are widely used to make websites work more efficiently and provide information to the owners of the site."
    },
    {
      id: 2,
      icon: <FaCogs className="text-green-500" />,
      title: "2. How We Use Cookies",
      content: "We use cookies to provide personalized predictions, remember your preferences, improve performance, analyze usage patterns, and deliver relevant advertisements."
    },
    {
      id: 3,
      icon: <FaListUl className="text-purple-500" />,
      title: "3. Types Of Cookies We Use",
      content: "We use Essential (for core functions), Analytical (for usage insights), Functionality (for settings), and Targeting (for advertising) cookies to enhance your experience."
    },
    {
      id: 4,
      icon: <FaUsersCog className="text-orange-500" />,
      title: "4. Third-Party Cookies",
      content: "We may use third-party tools like Google Analytics to analyze site usage. These third parties have their own privacy policies and cookie management practices."
    },
    {
      id: 5,
      icon: <FaSlidersH className="text-amber-500" />,
      title: "5. Managing Cookies",
      content: "Most browsers allow you to control cookies through their settings. You can find these in the 'options' or 'preferences' menu. Limiting cookies may affect site functionality."
    },
    {
      id: 6,
      icon: <FaSyncAlt className="text-indigo-500" />,
      title: "6. Changes To This Policy",
      content: "We may update our Cookie Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the date below."
    },
    {
      id: 7,
      icon: <FaEnvelope className="text-pink-500" />,
      title: "7. Contact Us",
      content: "If you have any questions about our Cookie Policy or how we handle your data, please contact our privacy team for detailed assistance."
    }
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 text-orange-700 text-sm font-bold mb-4">
            <FaCookieBite />
            <span>Cookie Usage</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">Cookie Policy</h1>
          <p className="text-slate-500 font-medium">Last updated: {new Date().toLocaleDateString()}</p>
        </motion.div>

        {/* Content Card */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="glass p-8 md:p-12 rounded-[2.5rem] border border-white/60 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
            <FaCookieBite size={200} />
          </div>

          <div className="space-y-12 relative z-10">
            {sections.map((section) => (
              <motion.section key={section.id} variants={itemVariants}>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-xl">
                    {section.icon}
                  </div>
                  <h2 className="text-2xl font-black text-slate-800 tracking-tight">{section.title}</h2>
                </div>
                <p className="text-slate-600 leading-relaxed font-medium pl-14">
                  {section.content}
                </p>
              </motion.section>
            ))}
          </div>

          {/* Footer Note */}
          <motion.div 
            variants={itemVariants}
            className="mt-16 pt-8 border-t border-slate-100 text-center"
          >
            <p className="text-sm text-slate-400 font-bold uppercase tracking-widest mb-8">
              We respect your digital footprint
            </p>
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-slate-900 text-white font-bold hover:bg-green-600 transition-all hover:shadow-xl active:scale-95"
            >
              <FaArrowLeft size={14} />
              <span>Back to Home</span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default CookiePolicy;