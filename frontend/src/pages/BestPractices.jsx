import React from 'react';
import { motion } from 'framer-motion';
import { 
    FaSeedling, FaVial, FaBug, FaWater, 
    FaSyncAlt, FaLayerGroup, FaShieldAlt, FaMapSigns,
    FaFlask, FaBalanceScale, FaMicrochip, FaSprayCan,
    FaBiohazard, FaPaw, FaTools, FaFilter, FaChartLine,
    FaTint, FaCloudRain, FaRegLightbulb, FaExchangeAlt, FaClock,
    FaLeaf
} from 'react-icons/fa';
import croppingImg from '../assets/cropinspection.png';
import fertilizingImg from '../assets/irrigation.jpg'; 
import pestControlImg from '../assets/tp.png'; 
import waterManagementImg from '../assets/img11.jpg'; 
import bgHero from '../assets/bgHero.png';

const bestPractices = [
    {
      title: 'Cropping Excellence',
      tagline: 'Yield Optimization',
      description: 'Proper cropping techniques ensure sustainable and productive farming. Implement diverse strategies to maximize yield and protect the soil.',
      img: croppingImg,
      icon: <FaSeedling />,
      theme: 'from-green-500 to-emerald-600',
      subtopics: [
        {
          subtitle: 'Crop Rotation',
          details: 'Rotate crops to break pest cycles and replenish soil nitrogen naturally.',
          icon: <FaSyncAlt />
        },
        {
          subtitle: 'Intercropping',
          details: 'Grow multiple crops in proximity to optimize space and minimize weeds.',
          icon: <FaLayerGroup />
        },
        {
          subtitle: 'Cover Cropping',
          details: 'Plant off-season clover or rye to prevent erosion and suppress diseases.',
          icon: <FaShieldAlt />
        },
        {
          subtitle: 'Variety Selection',
          details: 'Choose climate-appropriate varieties to minimize environmental losses.',
          icon: <FaMapSigns />
        },
      ],
    },
    {
      title: 'Nutrient Management',
      tagline: 'Soil Enrichment',
      description: 'Efficient fertilization strategies significantly impact crop health. Understand soil needs through testing and balanced nutrition.',
      img: fertilizingImg,
      icon: <FaFlask />,
      theme: 'from-blue-500 to-indigo-600',
      subtopics: [
        {
          subtitle: 'Precision Testing',
          details: 'Conduct regular soil analysis to determine exact NPK and micronutrient needs.',
          icon: <FaMicrochip />
        },
        {
          subtitle: 'Balanced Mix',
          details: 'Use organic and inorganic fertilizers to maintain structure and productivity.',
          icon: <FaBalanceScale />
        },
        {
          subtitle: 'Micro-Nutrients',
          details: 'Address deficiencies in zinc, copper, and iron for enzymatic health.',
          icon: <FaVial />
        },
        {
          subtitle: 'Efficient Placement',
          details: 'Apply via drip or band placement to reduce waste and contamination.',
          icon: <FaSprayCan />
        },
      ],
    },
    {
      title: 'Integrated Pest Guard',
      tagline: 'Pathology Control',
      description: 'Maintain healthy crops through biological control and responsible management, minimizing chemical reliance.',
      img: pestControlImg,
      icon: <FaBug />,
      theme: 'from-amber-500 to-orange-600',
      subtopics: [
        {
          subtitle: 'IPM Strategies',
          details: 'Combine biological and cultural tools for sustainable pest suppression.',
          icon: <FaBiohazard />
        },
        {
          subtitle: 'Biological Control',
          details: 'Encourage natural predators like ladybugs for organic pest management.',
          icon: <FaPaw />
        },
        {
          subtitle: 'Cultural Sanitation',
          details: 'Alter planting times and field hygiene to avoid peak pest cycles.',
          icon: <FaTools />
        },
        {
          subtitle: 'Early Detection',
          details: 'Use traps and pheromone lures for rapid response to infestations.',
          icon: <FaChartLine />
        },
      ],
    },
    {
      title: 'Hydrology Solutions',
      tagline: 'Water Conservation',
      description: 'Implement smart irrigation and moisture management to ensure adequate hydration without resource depletion.',
      img: waterManagementImg,
      icon: <FaWater />,
      theme: 'from-blue-400 to-cyan-500',
      subtopics: [
        {
          subtitle: 'Smart Irrigation',
          details: 'Use drip systems with moisture sensors for precision water delivery.',
          icon: <FaRegLightbulb />
        },
        {
          subtitle: 'Rainwater Capture',
          details: 'Install harvesting systems to reduce dependence on groundwater.',
          icon: <FaCloudRain />
        },
        {
          subtitle: 'Moisture Tracking',
          details: 'Monitor soil moisture to prevent over-irrigation and root stress.',
          icon: <FaTint />
        },
        {
          subtitle: 'Evaporation Control',
          details: 'Apply mulching to retain soil moisture and stabilize root temperatures.',
          icon: <FaExchangeAlt />
        },
      ],
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
};

const BestPractices = () => {
    return (
        <div className="min-h-screen pt-32 pb-24 px-6 relative overflow-hidden"
             style={{ backgroundImage: `url(${bgHero})`, backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
            
            <div className="absolute top-0 left-0 w-full h-full bg-white/20 backdrop-blur-[2px] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <header className="text-center mb-20">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 text-green-700 text-sm font-bold mb-6"
                    >
                        <FaLeaf className="animate-pulse" />
                        <span>Sustainability Dashboard</span>
                    </motion.div>
                    <motion.h1 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight"
                    >
                        Sustainable <span className="text-green-600">Farming</span> Guide
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-slate-600 max-w-3xl mx-auto font-medium leading-relaxed"
                    >
                        Implementing these advanced agricultural practices ensures long-term productivity while nurturing our planet's vital ecosystems.
                    </motion.p>
                </header>

                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-12"
                >
                    {bestPractices.map((practice, index) => (
                        <motion.div 
                            key={index}
                            variants={itemVariants}
                            className="bg-white/70 backdrop-blur-2xl rounded-[4rem] overflow-hidden border border-white/60 shadow-2xl group relative"
                        >
                            <div className="relative h-80 overflow-hidden">
                                <img 
                                    src={practice.img} 
                                    alt={practice.title} 
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent flex flex-col justify-end p-10">
                                    <div className={`w-14 h-14 bg-gradient-to-br ${practice.theme} rounded-2xl flex items-center justify-center text-white text-2xl mb-4 shadow-xl`}>
                                        {practice.icon}
                                    </div>
                                    <span className="text-emerald-400 font-black uppercase tracking-[.25em] text-xs mb-2">
                                        {practice.tagline}
                                    </span>
                                    <h3 className="text-4xl font-black text-white tracking-tight">{practice.title}</h3>
                                </div>
                            </div>
                            
                            <div className="p-10 space-y-10">
                                <p className="text-slate-600 font-medium text-lg leading-relaxed">{practice.description}</p>
                                
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                    {practice.subtopics.map((sub, sIdx) => (
                                        <div key={sIdx} className="group/sub">
                                            <div className="flex items-center gap-3 mb-3">
                                                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center group-hover/sub:bg-emerald-500 group-hover/sub:text-white transition-all duration-300 shadow-inner">
                                                    {sub.icon}
                                                </div>
                                                <h4 className="font-black text-slate-800 tracking-tight group-hover/sub:text-emerald-600 transition-colors">
                                                    {sub.subtitle}
                                                </h4>
                                            </div>
                                            <p className="text-sm text-slate-500 font-semibold leading-relaxed pl-1">
                                                {sub.details}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Footer Section */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-24 text-center"
                >
                    <div className="p-1 max-w-fit mx-auto rounded-full bg-gradient-to-r from-green-400 to-blue-500">
                        <div className="px-8 py-4 bg-white rounded-full">
                            <p className="text-slate-900 font-black tracking-widest text-sm uppercase">Future-Proof Your Land</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default BestPractices;
