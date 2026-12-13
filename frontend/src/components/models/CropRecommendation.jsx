import React, { useEffect, useState } from 'react';
import Spinner from '../Spinner';
import bgHero from "../../assets/bgHero.png";
import { motion, AnimatePresence } from 'framer-motion';
import { FaSeedling, FaCloudRain, FaThermometerHalf, FaTint, FaFlask, FaVial, FaCheckCircle, FaExclamationTriangle, FaSearch } from 'react-icons/fa';
import { analyzeAgriculturalData } from '../../utils/gemini';

const CropRecommendation = () => {
    const [loading, setLoading] = useState(true);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [formData, setFormData] = useState({
        Nitrogen: '',
        Phosphorus: '',
        Potassium: '',
        Temperature: '',
        Humidity: '',
        ph: '',
        Rainfall: ''
    });
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePredict = async (e) => {
        e.preventDefault();
        // Validation
        const allFieldsFilled = Object.values(formData).every(val => val.trim() !== '');
        if (!allFieldsFilled) {
            setError("Please fill in all fields before analyzing.");
            return;
        }

        setIsAnalyzing(true);
        setError(null);
        setResult(null);

        try {
            const diagnosis = await analyzeAgriculturalData(formData, "crop");
            setResult(diagnosis);
        } catch (err) {
            setError(err.message || "Failed to analyze data. Please check your API key.");
        } finally {
            setIsAnalyzing(false);
        }
    };

    const inputFields = [
        { name: 'Nitrogen', icon: <FaVial className="text-blue-500" />, placeholder: 'e.g. 90', label: 'N (Nitrogen)' },
        { name: 'Phosphorus', icon: <FaFlask className="text-purple-500" />, placeholder: 'e.g. 42', label: 'P (Phosphorus)' },
        { name: 'Potassium', icon: <FaVial className="text-pink-500" />, placeholder: 'e.g. 43', label: 'K (Potassium)' },
        { name: 'Temperature', icon: <FaThermometerHalf className="text-orange-500" />, placeholder: 'e.g. 20.8', label: 'Temp (°C)' },
        { name: 'Humidity', icon: <FaTint className="text-cyan-500" />, placeholder: 'e.g. 82', label: 'Humidity (%)' },
        { name: 'ph', icon: <FaFlask className="text-yellow-500" />, placeholder: 'e.g. 6.5', label: 'pH Level' },
        { name: 'Rainfall', icon: <FaCloudRain className="text-indigo-500" />, placeholder: 'e.g. 202.9', label: 'Rainfall (mm)' },
    ];

    return (
        <div className="min-h-screen pt-24 pb-20 px-4 relative overflow-hidden" 
             style={{ backgroundImage: `url(${bgHero})`, backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
            
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
            
            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center gap-3 bg-white/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/50 mb-6">
                        <FaSeedling className="text-green-600 animate-bounce" />
                        <span className="text-green-700 font-bold uppercase tracking-wider text-sm">Smart Agriculture</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-4 tracking-tight">
                        Crop <span className="text-green-600">Recommendation</span>
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Optimize your yield with AI-powered insights. Our system analyzes soil composition and climate patterns to suggest the perfect crop for your land.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-10 items-start">
                    {/* Input Form Card */}
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white/70 backdrop-blur-2xl border border-white/50 rounded-[2.5rem] p-10 shadow-2xl overflow-hidden relative"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-green-200/30 rounded-full -mr-16 -mt-16 blur-3xl" />
                        
                        <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
                            <FaSearch className="text-green-500" />
                            Environmental Analysis
                        </h2>

                        <form onSubmit={handlePredict} className="space-y-6">
                            <div className="grid sm:grid-cols-2 gap-6">
                                {inputFields.map((field) => (
                                    <div key={field.name} className="relative group">
                                        <label className="block text-sm font-bold text-gray-600 mb-2 ml-1">
                                            {field.label}
                                        </label>
                                        <div className="relative">
                                            <div className="absolute left-4 top-1/2 -translate-y-1/2 transition-transform group-focus-within:scale-110">
                                                {field.icon}
                                            </div>
                                            <input
                                                type="number"
                                                step="any"
                                                name={field.name}
                                                value={formData[field.name]}
                                                onChange={handleChange}
                                                placeholder={field.placeholder}
                                                className="w-full pl-12 pr-4 py-4 bg-white/50 border-2 border-transparent focus:border-green-400 focus:bg-white rounded-2xl outline-none transition-all duration-300 placeholder:text-gray-400 shadow-inner"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <button
                                type="submit"
                                disabled={isAnalyzing}
                                className={`w-full py-5 rounded-2xl font-black text-xl tracking-wide transition-all duration-300 flex items-center justify-center gap-3 transform hover:scale-[1.02] active:scale-[0.98] ${
                                    isAnalyzing 
                                    ? 'bg-gray-200 text-gray-400' 
                                    : 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-[0_20px_40px_-12px_rgba(34,197,94,0.4)] hover:shadow-green-500/40'
                                }`}
                            >
                                {isAnalyzing ? (
                                    <>
                                        <div className="w-6 h-6 border-4 border-gray-400 border-t-transparent rounded-full animate-spin" />
                                        Crunching Data...
                                    </>
                                ) : (
                                    <>
                                        Analyze Conditions
                                        <FaSearch className="text-lg" />
                                    </>
                                )}
                            </button>
                        </form>
                    </motion.div>

                    {/* Results / Info Card */}
                    <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-8"
                    >
                        <AnimatePresence mode="wait">
                            {error && (
                                <motion.div 
                                    key="error"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="bg-red-50/80 backdrop-blur-md border border-red-200 p-6 rounded-3xl flex items-center gap-4 text-red-700 shadow-lg"
                                >
                                    <FaExclamationTriangle className="text-3xl flex-shrink-0" />
                                    <p className="font-medium tracking-tight">{error}</p>
                                </motion.div>
                            )}

                            {result ? (
                                <motion.div 
                                    key="result"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-white/80 backdrop-blur-3xl rounded-[3rem] p-12 shadow-[0_32px_64px_-16px_rgba(34,197,94,0.15)] border border-white"
                                >
                                    <div className="flex justify-between items-start mb-8">
                                        <div>
                                            <span className="text-green-600 font-bold uppercase tracking-[0.2em] text-xs">AI Assessment Match</span>
                                            <h3 className="text-4xl font-black text-gray-900 mt-2">
                                                {result.prediction}
                                            </h3>
                                        </div>
                                        <div className="bg-green-100 p-4 rounded-3xl">
                                            <FaCheckCircle className="text-3xl text-green-500" />
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <motion.div 
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.2 }}
                                            className="bg-white/50 p-6 rounded-3xl border border-white"
                                        >
                                            <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2 text-lg">
                                                <FaFlask className="text-green-500" />
                                                Why {result.prediction}?
                                            </h4>
                                            <p className="text-gray-600 leading-relaxed font-medium">
                                                {result.explanation}
                                            </p>
                                        </motion.div>

                                        <div className="grid md:grid-cols-2 gap-6">
                                            <motion.div 
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.3 }}
                                                className="bg-emerald-50/50 p-6 rounded-3xl border border-emerald-100/50"
                                            >
                                                <h4 className="font-bold text-emerald-800 mb-3 flex items-center gap-2">
                                                    <FaSeedling className="text-emerald-500" />
                                                    Crop Details
                                                </h4>
                                                <p className="text-emerald-700/80 text-sm leading-relaxed font-semibold">
                                                    {result.details || "Consult local guidelines for specific variety planting."}
                                                </p>
                                            </motion.div>

                                            <motion.div 
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.4 }}
                                                className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100/50"
                                            >
                                                <h4 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
                                                    <FaVial className="text-blue-500" />
                                                    Soil Guide
                                                </h4>
                                                <p className="text-blue-700/80 text-sm leading-relaxed font-semibold">
                                                    {result.soilGuide || "Maintain organic matter and monitor moisture levels."}
                                                </p>
                                            </motion.div>
                                        </div>
                                    </div>
                                </motion.div>
                            ) : !isAnalyzing && (
                                <motion.div 
                                    key="placeholder"
                                    className="bg-white/40 backdrop-blur-sm border border-dashed border-white/60 rounded-[3rem] p-12 flex flex-col items-center justify-center text-center space-y-4 min-h-[400px]"
                                >
                                    <div className="w-24 h-24 bg-white/60 rounded-full flex items-center justify-center shadow-inner">
                                        <FaSearch className="text-4xl text-gray-300" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-400">Ready to Analyze</h3>
                                        <p className="text-gray-400 max-w-xs mx-auto">
                                            Enter your soil parameters to receive a custom AI-driven crop recommendation.
                                        </p>
                                    </div>
                                </motion.div>
                            )}

                            {isAnalyzing && (
                                <motion.div 
                                    key="loading"
                                    className="bg-white/80 backdrop-blur-2xl rounded-[3rem] p-12 flex flex-col items-center justify-center text-center space-y-8 min-h-[450px]"
                                >
                                    <div className="relative">
                                        <div className="w-32 h-32 border-8 border-green-100 border-t-green-500 rounded-full animate-spin" />
                                        <FaSeedling className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl text-green-500 animate-pulse" />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-2xl font-black text-gray-800 tracking-tight">Expert Analysis in Progress</h3>
                                        <p className="text-gray-500 animate-pulse">Running advanced permutations against your soil data...</p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
            
            {loading && (
                <div className="fixed inset-0 z-[100] bg-white flex items-center justify-center">
                    <Spinner />
                </div>
            )}
        </div>
    );
};

export default CropRecommendation;

