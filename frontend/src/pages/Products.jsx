import React, { useEffect, useState } from 'react';
import Spinner from '../components/Spinner';
import bgHero from "../assets/bgHero.png";  
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowRight, FaTimes, FaSeedling, FaCloudSun, FaChartBar, FaVial, FaWater, FaMapMarkedAlt } from 'react-icons/fa';

const Products = () => {
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [selectedCard, setSelectedCard] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    const cardData = [
        {
            image: "https://storage.googleapis.com/kaggle-datasets-images/2891746/4985987/b2d60ecb83da08b41502185097895593/dataset-cover.jpeg?t=2023-02-13-07-14-27",
            title: "Crop Recommendation",
            description: "AI-driven selection based on soil NPK and environmental factors.",
            link: "/crop",
            icon: <FaSeedling className="text-emerald-500" />,
            details: [
                "Nitrogen, Phosphorus, Potassium (NPK) optimization",
                "Soil pH and moisture level analysis",
                "Temperature and historical rainfall mapping",
                "Adaptability score for local ecosystems"
            ]
        },
        {
            image: "https://cloudinary.propane.com/images/w_637,h_247,c_fill/f_auto,q_auto/v1651243734/website-media/PERC_Renewable-Propane_Plant-Based-Header-Image_4-29-22/PERC_Renewable-Propane_Plant-Based-Header-Image_4-29-22.jpeg?_i=AA",
            title: "Rotation Strategy",
            description: "Optimize crop sequencing to naturally revitalize soil nutrients.",
            link: "/crop_recommendation",
            icon: <FaCloudSun className="text-blue-500" />,
            details: [
                "Nutrient depletion vs. replenishment cycles",
                "Soil-borne pathogen suppression models",
                "Organic matter retention planning",
                "Climate-resilient rotation scheduling"
            ]
        },
        {
            image: "https://th.bing.com/th/id/OIP.QkxKnS7kskNm9wNwypEncwHaF7?rs=1&pid=ImgDetMain",
            title: "Market Forecasting",
            description: "Predict future crop prices using global market trends and AI.",
            link: "/prices",
            icon: <FaChartBar className="text-indigo-500" />,
            details: [
                "Historical price fluctuation modeling",
                "Regional supply-demand equilibrium",
                "Weather impact impact on market yield",
                "Global trade policy integration"
            ]
        },
        {
            image: "https://img.freepik.com/premium-photo/digital-design-fertilization-role-nutrients-plant-soil_117255-1850.jpg",
            title: "Fertilizer Prescription",
            description: "Tailored nutrient programs for maximum harvest potential.",
            link: "/fertilizer",
            icon: <FaVial className="text-purple-500" />,
            details: [
                "Precision NPK ratio recommendations",
                "Organic vs Synthetic efficiency analysis",
                "Growth stage specific application guides",
                "Micro-nutrient deficiency detection"
            ]
        },
        {
            image: "https://th.bing.com/th/id/OIP.MjCO836ZA5dCr0AmblPAnwHaEP?rs=1&pid=ImgDetMain",
            title: "Soil Intelligence",
            description: "Deep analysis of soil health metrics and quality scoring.",
            link: "/soil",
            icon: <FaMapMarkedAlt className="text-amber-500" />,
            details: [
                "Texture and composition analysis",
                "Bio-availability of essential minerals",
                "Contaminant and toxicity screening",
                "Amendment and remediation strategies"
            ]
        },
        {
            image: "https://img.freepik.com/premium-photo/smart-irrigation-system-with-digital-tablet-controlling-sprinklers_117255-1845.jpg",
            title: "Irrigation Systems",
            description: "Precision water management for sustainable farming.",
            link: "/irrigation",
            icon: <FaWater className="text-cyan-500" />,
            details: [
                "Drip vs Sprinkler suitability analysis",
                "Evapotranspiration rate modeling",
                "Soil moisture retention mapping",
                "Water conservation efficiency score"
            ]
        }
    ];

    const handleCardClick = (card) => {
        setSelectedCard(card);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedCard(null);
    };

    return (
        <div className="min-h-screen pt-24 pb-20 px-4 relative overflow-hidden" 
             style={{ backgroundImage: `url(${bgHero})`, backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
            
            <div className="absolute top-0 left-0 w-full h-full bg-white/20 backdrop-blur-[2px] pointer-events-none" />
            
            {loading ? <Spinner /> : (
                <div className="max-w-7xl mx-auto relative z-10">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-16"
                    >
                        <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-4 tracking-tight">
                            Agricultural <span className="text-emerald-600">Solutions</span>
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                            Discover our suite of AI-powered tools designed to revolutionize your farming experience.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {cardData.map((card, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -10 }}
                                onClick={() => handleCardClick(card)}
                                className="group relative bg-white/70 backdrop-blur-xl border border-white/50 rounded-[2.5rem] overflow-hidden shadow-2xl cursor-pointer transition-all duration-500 hover:shadow-emerald-500/10"
                            >
                                <div className="h-48 overflow-hidden relative">
                                    <img src={card.image} alt={card.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                                        <span className="text-white font-bold flex items-center gap-2">View Analysis <FaArrowRight /></span>
                                    </div>
                                </div>
                                <div className="p-8">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="p-3 bg-white rounded-2xl shadow-sm">
                                            {card.icon}
                                        </div>
                                        <h2 className="text-2xl font-black text-gray-800">{card.title}</h2>
                                    </div>
                                    <p className="text-gray-600 leading-relaxed">{card.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <AnimatePresence>
                        {showModal && selectedCard && (
                            <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
                                <motion.div 
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                                    onClick={closeModal}
                                />
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                                    className="bg-white/90 backdrop-blur-2xl rounded-[3rem] p-10 max-w-lg w-full shadow-2xl relative z-60 border border-white"
                                >
                                    <button 
                                        onClick={closeModal}
                                        className="absolute top-6 right-6 p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                                    >
                                        <FaTimes />
                                    </button>

                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="p-4 bg-emerald-50 rounded-3xl text-3xl">
                                            {selectedCard.icon}
                                        </div>
                                        <div>
                                            <h2 className="text-3xl font-black text-gray-900">{selectedCard.title}</h2>
                                            <p className="text-emerald-600 font-bold">Module Analysis</p>
                                        </div>
                                    </div>

                                    <div className="space-y-4 mb-10 text-gray-700">
                                        {selectedCard.details.map((detail, i) => (
                                            <div key={i} className="flex items-start gap-4 p-4 bg-white/50 rounded-2xl border border-white/50">
                                                <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2" />
                                                <p className="font-medium">{detail}</p>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="grid grid-cols-1 gap-4">
                                        <button
                                            className="py-5 rounded-2xl bg-emerald-600 text-white font-black text-xl shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-all active:scale-95 flex items-center justify-center gap-3"
                                            onClick={() => navigate(selectedCard.link)}
                                        >
                                            Launch Module
                                            <FaArrowRight />
                                        </button>
                                    </div>
                                </motion.div>
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
};

export default Products;
