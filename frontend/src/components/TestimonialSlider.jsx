import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TestimonialSlider = () => {
  const [index, setIndex] = useState(0);
  const items = [
    {
      img: "https://www.gravatar.com/avatar/2c7d99fe281ecd3bcd65ab915bac6dd5?s=250",
      stars: "★★★★★",
      text: "The AgroTech AI platform has completely transformed the way I approach agricultural data analysis. The AI-driven insights are accurate, user-friendly, and truly empowering for farmers.",
      name: "Arjun Sharma",
      jobTitle: "Data Analyst",
      location: "Bengaluru, India"
    },
    {
      img: "https://img.freepik.com/free-vector/illustration-user-avatar-icon_53876-5907.jpg?ga=GA1.1.713761379.1679213202&semt=ais_hybrid",
      stars: "★★★★",
      text: "Working with AgroTech AI has opened new possibilities for crop management. The platform’s predictive models help me recommend tailored solutions for farmers, which they find incredibly helpful.",
      name: "Priya Desai",
      jobTitle: "Agronomist",
      location: "Mumbai, India"
    },
    {
      img: "https://img.freepik.com/free-vector/gradient-professional-sarah-smith-linkedin-personal-profile-picture_742173-13011.jpg?ga=GA1.1.713761379.1679213202&semt=ais_hybrid",
      stars: "★★★★★",
      text: "AgroTech AI’s pest control recommendations have been a game-changer for our farm. We can now manage pests more effectively and sustainably. It's a must-have for anyone in agriculture!",
      name: "Rohan Patel",
      jobTitle: "Farm Manager",
      location: "Ahmedabad, India"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [items.length]);

  return (
    <section className="py-24 relative bg-slate-50/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-slate-900 mb-4"
          >
            What Our Users Say
          </motion.h2>
          <div className="flex justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-yellow-400 text-2xl">★</span>
            ))}
          </div>
        </div>

        <div className="relative h-[450px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9, x: 100 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, x: -100 }}
              transition={{ duration: 0.5, ease: "anticipate" }}
              className="glass p-12 rounded-[3.5rem] border-white max-w-2xl w-full shadow-2xl relative"
            >
              <div className="absolute top-[-40px] left-1/2 -translate-x-1/2 w-24 h-24 rounded-[2rem] border-4 border-white overflow-hidden shadow-xl">
                <img src={items[index].img} alt={items[index].name} className="w-full h-full object-cover" />
              </div>

              <div className="mt-8 text-center">
                <p className="text-xl md:text-2xl text-slate-700 italic leading-relaxed mb-8">
                  "{items[index].text}"
                </p>
                <h3 className="text-2xl font-bold text-slate-900">{items[index].name}</h3>
                <p className="text-green-600 font-bold uppercase tracking-wider text-sm mt-1">
                  {items[index].jobTitle} • {items[index].location}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="absolute bottom-0 flex gap-4">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${index === i ? 'w-10 bg-green-600' : 'bg-slate-300 hover:bg-slate-400'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSlider;