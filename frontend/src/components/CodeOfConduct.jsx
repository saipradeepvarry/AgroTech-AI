import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaHandshake, 
  FaBullseye, 
  FaCheckCircle, 
  FaBan, 
  FaFlag, 
  FaExclamationCircle, 
  FaSync, 
  FaEnvelope,
  FaArrowLeft
} from 'react-icons/fa';

const CodeOfConduct = () => {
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
      icon: <FaBullseye className="text-blue-500" />,
      title: "1. Purpose",
      content: "Our Code of Conduct is designed to promote respectful, inclusive, and productive interactions among users, partners, and staff members. By engaging with our community, you agree to uphold these standards."
    },
    {
      id: 2,
      icon: <FaCheckCircle className="text-green-500" />,
      title: "2. Expected Behavior",
      content: "All participants are expected to be respectful, provide constructive feedback, respect diverse viewpoints, and follow the policies of the platform and community spaces."
    },
    {
      id: 3,
      icon: <FaBan className="text-red-500" />,
      title: "3. Unacceptable Behavior",
      content: "Harassment, discrimination, or offensive comments are prohibited. Disruptive behaviors, spamming, trolling, or sharing inappropriate content will not be tolerated."
    },
    {
      id: 4,
      icon: <FaFlag className="text-orange-500" />,
      title: "4. Reporting Violations",
      content: "If you witness behavior that violates this Code, please report it to our support team. All reports are handled with maximum confidentiality and respect."
    },
    {
      id: 5,
      icon: <FaExclamationCircle className="text-amber-500" />,
      title: "5. Consequences",
      content: "Participants who violate this Code may be subject to corrective actions, including warnings, temporary suspension, or permanent removal from the platform."
    },
    {
      id: 6,
      icon: <FaSync className="text-indigo-500" />,
      title: "6. Commitment",
      content: "We are committed to maintaining a safe environment. This Code may be updated periodically, and we encourage everyone to stay informed of its guidelines."
    },
    {
      id: 7,
      icon: <FaEnvelope className="text-pink-500" />,
      title: "7. Reach Out",
      content: "If you have any questions or need to report an incident, please contact our community management team immediately."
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
            <FaHandshake />
            <span>Community Standards</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">Code of Conduct</h1>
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
            <FaHandshake size={200} />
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
              Building a safer community together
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

export default CodeOfConduct;
