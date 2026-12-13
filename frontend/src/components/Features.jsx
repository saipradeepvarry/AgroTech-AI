import { RiTailwindCssFill } from "react-icons/ri";
import { MdLeaderboard } from "react-icons/md";
import { BiSolidCustomize } from "react-icons/bi";
import { FaLaptopFile } from "react-icons/fa6";
import { motion } from "framer-motion";

const featureData = [
  {
    icon: <RiTailwindCssFill size={32} />,
    title: "Responsive Design",
    description: "Our platform is designed to be fully responsive, ensuring a seamless experience on any device. Farmers can access our tools and resources on-the-go.",
    gradient: "from-green-500/20 to-emerald-500/20",
    border: "border-green-200/50",
    span: "md:col-span-2",
  },
  {
    icon: <MdLeaderboard size={32} />,
    title: "AI Models",
    description: "AgroTech AI offers state-of-the-art machine learning models for accurate predictions.",
    gradient: "from-blue-500/20 to-indigo-500/20",
    border: "border-blue-200/50",
    span: "md:col-span-1",
  },
  {
    icon: <FaLaptopFile size={32} />,
    title: "Intuitive UI",
    description: "An interface built for everyone. Simple, fast, and accessible even with limited technical knowledge.",
    gradient: "from-purple-500/20 to-fuchsia-500/20",
    border: "border-purple-200/50",
    span: "md:col-span-1",
  },
  {
    icon: <BiSolidCustomize size={32} />,
    title: "Customizable Solutions",
    description: "Tailored to the unique needs of each farm. Adjust parameters to get the most relevant AI insights for your specific conditions.",
    gradient: "from-orange-500/20 to-red-500/20",
    border: "border-orange-200/50",
    span: "md:col-span-2",
  },
];

const Features = () => {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-slate-900 mb-4"
          >
            What We Offer to Farmers
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            Explore our cutting-edge AI-driven solutions crafted to transform farming practices for the better.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featureData.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`${feature.span} relative group overflow-hidden glass rounded-[2.5rem] border ${feature.border} p-8 flex flex-col justify-between h-[320px] shadow-sm hover:shadow-xl transition-all duration-500`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-green-600 mb-6 group-hover:scale-110 transition-transform duration-500">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed font-medium">
                  {feature.description}
                </p>
              </div>

              <div className="relative z-10 flex items-center gap-2 text-green-700 font-bold opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                Learn more <span>→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
