import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaShieldAlt, 
  FaInfoCircle, 
  FaDatabase, 
  FaUserLock, 
  FaShareAlt, 
  FaLock, 
  FaUserCheck, 
  FaSyncAlt, 
  FaEnvelope,
  FaArrowLeft
} from 'react-icons/fa';

const PrivacyPolicy = () => {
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
      content: "This Privacy Policy outlines how we collect, use, and protect your personal information when you use our agricultural services. By using our services, you consent to the practices described in this policy."
    },
    {
      id: 2,
      icon: <FaDatabase className="text-green-500" />,
      title: "2. Information We Collect",
      content: "We may collect personal identification information (name, email), data related to agricultural activities and soil quality, and technical information about your device and usage patterns."
    },
    {
      id: 3,
      icon: <FaUserLock className="text-purple-500" />,
      title: "3. How We Use Your Information",
      content: "The information we collect is used to improve our services, provide accurate soil quality predictions, and offer personalized guidelines for farmers. We may also use it to contact you regarding updates."
    },
    {
      id: 4,
      icon: <FaShareAlt className="text-orange-500" />,
      title: "4. Data Sharing and Disclosure",
      content: "We do not share your personal information with third parties unless required by law or to protect our rights and services. We take all necessary steps to ensure that your data is protected."
    },
    {
      id: 5,
      icon: <FaLock className="text-red-500" />,
      title: "5. Data Security",
      content: "We implement robust security measures to protect your data from unauthorized access, alteration, or disclosure. However, no system is completely secure, and we cannot guarantee absolute security."
    },
    {
      id: 6,
      icon: <FaUserCheck className="text-teal-500" />,
      title: "6. Your Rights",
      content: "You have the right to access, correct, or delete the personal data we hold about you. If you wish to exercise these rights, please contact us at the details below."
    },
    {
      id: 7,
      icon: <FaSyncAlt className="text-indigo-500" />,
      title: "7. Changes to this Policy",
      content: "We may update this Privacy Policy from time to time. Any changes will be posted on this page, and we encourage you to review it periodically to stay informed."
    },
    {
      id: 8,
      icon: <FaEnvelope className="text-pink-500" />,
      title: "8. Contact Us",
      content: "If you have any questions or concerns about our Privacy Policy or data practices, please reach out to our support team."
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-bold mb-4">
            <FaShieldAlt />
            <span>Privacy First</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">Privacy Policy</h1>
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
            <FaShieldAlt size={200} />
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
              Thank you for trusting AgroTech AI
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

export default PrivacyPolicy;
