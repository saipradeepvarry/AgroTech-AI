import React from "react";
import { motion } from "framer-motion";
import { FaCloudRain, FaRegLightbulb, FaTools, FaMapMarkerAlt, FaTint, FaHandHoldingWater, FaSeedling, FaWater } from "react-icons/fa";
import bgHero from "../../assets/bgHero.png";

const rainwaterGuides = [
    {
        title: "Basics of Harvesting",
        description: "Foundational strategies for capturing rainwater for agriculture.",
        icon: <FaCloudRain />,
        color: "text-blue-500",
        bg: "bg-blue-50"
    },
    {
        title: "System Design",
        description: "Optimizing collection surface area and filtration systems.",
        icon: <FaTools />,
        color: "text-indigo-500",
        bg: "bg-indigo-50"
    },
    {
        title: "Storage & Distribution",
        description: "Best practices for tank maintenance and gravity-fed irrigation.",
        icon: <FaHandHoldingWater />,
        color: "text-blue-600",
        bg: "bg-blue-50"
    }
];

const bestPractices = [
    {
        title: "Drip Irrigation",
        description: "Maximize water efficiency by delivering moisture directly to roots.",
        icon: <FaTint />,
        color: "text-emerald-500",
        bg: "bg-emerald-50"
    },
    {
        title: "Smart Monitoring",
        description: "Using sensors to prevent over-irrigation and conserve resources.",
        icon: <FaRegLightbulb />,
        color: "text-amber-500",
        bg: "bg-amber-50"
    },
    {
        title: "Mulching Techniques",
        description: "Reducing evaporation through natural soil covering strategies.",
        icon: <FaSeedling />,
        color: "text-emerald-600",
        bg: "bg-emerald-50"
    }
];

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

const WaterManagement = () => {
    return (
        <div className="min-h-screen pt-32 pb-20 px-6 relative overflow-hidden" 
             style={{ backgroundImage: `url(${bgHero})`, backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
            
            <div className="absolute top-0 left-0 w-full h-full bg-white/20 backdrop-blur-[2px] pointer-events-none" />

            <div className="max-w-6xl mx-auto relative z-10">
                <header className="text-center mb-20">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-bold mb-6"
                    >
                        <FaWater className="animate-bounce" />
                        <span>AgroTech Hydrology</span>
                    </motion.div>
                    <motion.h1 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight"
                    >
                        Water Management <span className="text-blue-600">Solutions</span>
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-slate-600 max-w-2xl mx-auto font-medium leading-relaxed"
                    >
                        Sustainable farming starts with efficient water use. Explore our guides on rainwater harvesting and conservation technologies.
                    </motion.p>
                </header>

                <div className="space-y-24">
                    {/* Rainwater Harvesting Section */}
                    <section>
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-4 mb-10 px-4"
                        >
                            <div className="w-12 h-12 bg-blue-500 rounded-[1.25rem] flex items-center justify-center text-white text-xl shadow-lg shadow-blue-200">
                                <FaCloudRain />
                            </div>
                            <div>
                                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Rainwater Harvesting Guides</h2>
                                <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">Hydrological Optimization</p>
                            </div>
                        </motion.div>
                        
                        <motion.div 
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="grid grid-cols-1 md:grid-cols-3 gap-8"
                        >
                            {rainwaterGuides.map((guide, index) => (
                                <motion.div 
                                    key={index}
                                    variants={itemVariants}
                                    whileHover={{ y: -10 }}
                                    className="bg-white/70 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white/60 shadow-2xl group transition-all"
                                >
                                    <div className={`w-14 h-14 ${guide.bg} ${guide.color} rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-inner group-hover:scale-110 transition-transform`}>
                                        {guide.icon}
                                    </div>
                                    <h3 className="text-xl font-black text-slate-800 mb-3">{guide.title}</h3>
                                    <p className="text-slate-500 text-sm font-semibold leading-relaxed">{guide.description}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </section>

                    {/* Conservation Section */}
                    <section>
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-4 mb-10 px-4"
                        >
                            <div className="w-12 h-12 bg-emerald-500 rounded-[1.25rem] flex items-center justify-center text-white text-xl shadow-lg shadow-emerald-200">
                                <FaTint />
                            </div>
                            <div>
                                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Conservation Best Practices</h2>
                                <p className="text-sm text-emerald-600 font-bold uppercase tracking-widest">Resource Sustainability</p>
                            </div>
                        </motion.div>
                        
                        <motion.div 
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="grid grid-cols-1 md:grid-cols-3 gap-8"
                        >
                            {bestPractices.map((practice, index) => (
                                <motion.div 
                                    key={index}
                                    variants={itemVariants}
                                    whileHover={{ y: -10 }}
                                    className="bg-white/70 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white/60 shadow-2xl group transition-all"
                                >
                                    <div className={`w-14 h-14 ${practice.bg} ${practice.color} rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-inner group-hover:scale-110 transition-transform`}>
                                        {practice.icon}
                                    </div>
                                    <h3 className="text-xl font-black text-slate-800 mb-3">{practice.title}</h3>
                                    <p className="text-slate-500 text-sm font-semibold leading-relaxed">{practice.description}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </section>

                    {/* CTA Section */}
                    <motion.section 
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="bg-slate-900 rounded-[3.5rem] p-16 text-center text-white shadow-[0_40px_80px_-15px_rgba(15,23,42,0.3)] relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
                            <FaWater size={280} />
                        </div>
                        <div className="relative z-10">
                            <h2 className="text-4xl font-black mb-6 tracking-tight">Need Infrastructure?</h2>
                            <p className="text-slate-400 mb-10 max-w-xl mx-auto font-medium text-lg leading-relaxed">
                                Connect with local suppliers and installers for professional rainwater tank setups and smart irrigation equipment.
                            </p>
                            <button className="px-12 py-5 bg-blue-600 text-white font-black text-lg rounded-[1.5rem] hover:bg-blue-500 transition-all shadow-xl hover:shadow-blue-500/40 active:scale-95 flex items-center gap-3 mx-auto">
                                <FaMapMarkerAlt /> Find Local Suppliers
                            </button>
                        </div>
                    </motion.section>
                </div>
            </div>
        </div>
    );
};

export default WaterManagement;
