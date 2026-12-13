import { motion } from "framer-motion";
import editor from "../assets/prediction.webp";

const Showcase = () => {
  const editorData = {
    title: "Our Prediction Models",
    subheading: "Enhancing Accuracy with Data-Driven Insights",
    features: [
      {
        title: "Accurate Predictions",
        icon: "🎯",
        description:
          "Utilize our state-of-the-art prediction models to get accurate insights on crop yield, soil health, and pest outbreaks.",
      },
      {
        title: "Customizable Reports",
        icon: "📊",
        description:
          "Generate and customize detailed reports based on your specific requirements. Share these with stakeholders easily.",
      },
    ],
  };

  return (
    <section className="py-24 relative bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-slate-900 mb-4"
          >
            {editorData.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 font-medium"
          >
            {editorData.subheading}
          </motion.p>
        </div>

        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            {editorData.features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="glass p-8 rounded-[2rem] border-white group hover:bg-white transition-all duration-500 shadow-sm hover:shadow-xl"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-500">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed font-medium">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 relative"
          >
            <div className="absolute inset-0 bg-green-400 blur-[120px] opacity-10 rounded-full"></div>
            <div className="glass p-4 rounded-[2.5rem] border-white/60 shadow-2xl relative z-10 overflow-hidden">
              <img
                src={editor}
                alt="Prediction Models"
                className="w-full h-auto rounded-[1.5rem] shadow-inner transform hover:scale-[1.02] transition-transform duration-700"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
