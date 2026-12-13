import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaClipboardCheck, 
  FaHandshake, 
  FaTools, 
  FaUserCircle, 
  FaLock, 
  FaLightbulb, 
  FaBan, 
  FaEdit, 
  FaEnvelope,
  FaArrowLeft
} from 'react-icons/fa';

const TermsAndConditions = () => {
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
      icon: <FaHandshake className="text-blue-500" />,
      title: "1. Acceptance of Terms",
      content: "By accessing or using our agricultural services, including soil quality prediction and farmer guidelines, you agree to be bound by these Terms and Conditions."
    },
    {
      id: 2,
      icon: <FaTools className="text-green-500" />,
      title: "2. Use of Services",
      content: "Our services provide information to assist farmers. Predictions are based on models and may not be 100% accurate. Use them as a supplement to professional advice."
    },
    {
      id: 3,
      icon: <FaUserCircle className="text-purple-500" />,
      title: "3. User Accounts",
      content: "You are responsible for maintaining the confidentiality of your account and password. You agree to accept responsibility for all activities that occur under your account."
    },
    {
      id: 4,
      icon: <FaLock className="text-orange-500" />,
      title: "4. Data Privacy",
      content: "We collect and use your data in accordance with our Privacy Policy. By using our services, you consent to such processing and warrant all data provided is accurate."
    },
    {
      id: 5,
      icon: <FaLightbulb className="text-amber-500" />,
      title: "5. Intellectual Property",
      content: "All content, features, and functionality of our service are owned by us and protected by international copyright, trademark, and patent laws."
    },
    {
      id: 6,
      icon: <FaBan className="text-red-500" />,
      title: "6. Termination",
      content: "We may terminate or suspend your account immediately, without prior notice, for any reason whatsoever, including but not limited to a breach of the Terms."
    },
    {
      id: 7,
      icon: <FaEdit className="text-indigo-500" />,
      title: "7. Changes to Terms",
      content: "We reserve the right to modify or replace these Terms at any time. We will provide at least 30 days' notice prior to any new terms taking effect."
    },
    {
      id: 8,
      icon: <FaEnvelope className="text-pink-500" />,
      title: "8. Contact Us",
      content: "If you have any questions about these Terms, please reach out to our dedicated support team through our contact page or email."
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
            <FaClipboardCheck />
            <span>Service Agreement</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">Terms & Conditions</h1>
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
            <FaClipboardCheck size={200} />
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
              Transparency Build Trust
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

export default TermsAndConditions;