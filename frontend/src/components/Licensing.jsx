import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaFileContract, 
  FaInfoCircle, 
  FaUserShield, 
  FaBan, 
  FaCopyright, 
  FaExclamationTriangle, 
  FaGavel, 
  FaTimesCircle, 
  FaEnvelope,
  FaArrowLeft
} from 'react-icons/fa';

const Licensing = () => {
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
      icon: <FaInfoCircle className="text-blue-500" />,
      title: "1. Introduction",
      content: "This Licensing Agreement outlines the terms and conditions under which you may use our agricultural services and software. By using our services, you agree to comply with the terms outlined in this agreement."
    },
    {
      id: 2,
      icon: <FaUserShield className="text-green-500" />,
      title: "2. License Grant",
      content: "We grant you a non-exclusive, non-transferable license to use our software and services for personal or commercial purposes as per the terms of this agreement."
    },
    {
      id: 3,
      icon: <FaBan className="text-red-500" />,
      title: "3. Usage Restrictions",
      content: "You agree not to reverse engineer or attempt to extract the source code, redistribute or resell access, or use the software for any illegal or unauthorized purpose."
    },
    {
      id: 4,
      icon: <FaCopyright className="text-amber-500" />,
      title: "4. Intellectual Property",
      content: "All intellectual property rights in our software and services, including trademarks, logos, and proprietary info, remain the sole property of AgroTech AI."
    },
    {
      id: 5,
      icon: <FaExclamationTriangle className="text-orange-500" />,
      title: "5. Warranty Disclaimer",
      content: "Our software and services are provided 'as is' without warranty of any kind. We disclaim all warranties, express or implied, including fitness for a particular purpose."
    },
    {
      id: 6,
      icon: <FaGavel className="text-indigo-500" />,
      title: "6. Limitation of Liability",
      content: "We shall not be liable for any damages resulting from the use or inability to use our services, including loss of data or business interruptions."
    },
    {
      id: 7,
      icon: <FaTimesCircle className="text-rose-500" />,
      title: "7. Termination",
      content: "We reserve the right to terminate this license agreement if you violate any terms. Upon termination, you must cease all use of our software and services."
    },
    {
      id: 8,
      icon: <FaEnvelope className="text-pink-500" />,
      title: "8. Contact Us",
      content: "If you have any questions or concerns about this Licensing Agreement, please contact our legal department via the contact details provided."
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 text-amber-700 text-sm font-bold mb-4">
            <FaFileContract />
            <span>Official License</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">Licensing Agreement</h1>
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
            <FaFileContract size={200} />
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
              Proper Licensing ensures quality and security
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

export default Licensing;
