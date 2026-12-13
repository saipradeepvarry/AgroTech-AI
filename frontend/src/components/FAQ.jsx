import React, { useState } from "react";
import { BiChevronDown } from 'react-icons/bi';
import { motion, AnimatePresence } from "framer-motion";

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "What is AgroTech AI?",
      answer: "AgroTech AI is a platform that integrates advanced technologies like AI and machine learning into agriculture to help farmers optimize their crop yields, manage resources, and make data-driven decisions."
    },
    {
      question: "How can drones be used in farming?",
      answer: "Drones can be used for precision spraying, aerial mapping, monitoring crop health, and assessing soil conditions. They help farmers gain insights into crop status efficiently."
    },
    {
      question: "What data is required for soil analysis?",
      answer: "Soil analysis requires data like nitrogen, phosphorus, potassium levels, pH value, and moisture content. This data helps in recommending suitable crops."
    },
    {
      question: "Can AgroTech AI help with crop recommendation?",
      answer: "Yes, AgroTech AI can recommend crops based on soil analysis data, climate conditions, and past performance to maximize yield and maintain soil health."
    }
  ];

  return (
    <section className="py-24 relative bg-white overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-slate-900 mb-4"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 font-medium"
          >
             Deep dive into everything you need to know about our technology
          </motion.p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-[2rem] border-white/60 overflow-hidden"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="flex justify-between items-center w-full p-8 text-left transition-colors hover:bg-white/40"
              >
                <span className="text-xl font-bold text-slate-900">{faq.question}</span>
                <BiChevronDown
                  className={`w-8 h-8 text-green-600 transition-transform duration-500 ${activeIndex === index ? 'rotate-180' : ''}`}
                />
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                  >
                    <div className="px-8 pb-8 text-lg text-slate-600 font-medium leading-relaxed border-t border-white/20 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
