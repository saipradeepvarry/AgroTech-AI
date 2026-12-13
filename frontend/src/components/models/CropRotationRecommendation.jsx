import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSync, FaLeaf, FaFlask, FaChartLine, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import { analyzeAgriculturalData } from '../../utils/gemini';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CropRotationRecommendation = () => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        previousCrop: '',
        soilType: '',
        moistureLevel: '',
        N: '',
        P: '',
        K: '',
    });
    const [result, setResult] = useState(null);
    const [aiInsight, setAiInsight] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePredict = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResult(null);
        setAiInsight(null);

        try {
            // Get AI-powered recommendation
            const aiResponse = await analyzeAgriculturalData(formData, 'rotation');
            setAiInsight(aiResponse);
            setResult(aiResponse.prediction);
            toast.success("Rotation strategy generated!");
        } catch (error) {
            console.error(error);
            toast.error("Failed to generate AI recommendation.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen pt-24 pb-12 px-6 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl font-black text-emerald-900 mb-6 flex items-center justify-center gap-4">
                        <FaSync className="text-emerald-500 animate-spin-slow" /> 
                        Crop <span className="text-emerald-600">Rotation</span> Intelligence
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto font-medium">
                        Optimize your soil health and yield by following scientific crop rotation principles powered by Gemini AI.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                    {/* Form Panel */}
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-2 space-y-6"
                    >
                        <div className="bg-white/70 backdrop-blur-2xl p-8 rounded-[3rem] shadow-xl border border-white">
                            <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-2">
                                <FaFlask className="text-emerald-500" /> Soil Attributes
                            </h3>
                            <form onSubmit={handlePredict} className="space-y-5">
                                <div className="grid grid-cols-1 gap-4">
                                    <div className="relative">
                                        <input
                                            type="text" name="previousCrop" placeholder="Previous Crop (e.g., Rice)"
                                            className="w-full p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none font-medium"
                                            onChange={handleChange} required
                                        />
                                    </div>
                                    <div className="relative">
                                        <select 
                                            name="soilType" onChange={handleChange}
                                            className="w-full p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none font-medium text-gray-500"
                                            required
                                        >
                                            <option value="">Select Soil Type</option>
                                            <option value="Alluvial">Alluvial</option>
                                            <option value="Black">Black</option>
                                            <option value="Clay">Clay</option>
                                            <option value="Sandy">Sandy</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="grid grid-cols-3 gap-3">
                                    <input type="number" name="N" placeholder="N" className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl text-center font-bold outline-none" onChange={handleChange} required />
                                    <input type="number" name="P" placeholder="P" className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl text-center font-bold outline-none" onChange={handleChange} required />
                                    <input type="number" name="K" placeholder="K" className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl text-center font-bold outline-none" onChange={handleChange} required />
                                </div>
                                <div>
                                    <input type="range" name="moistureLevel" min="0" max="100" className="w-full h-2 bg-emerald-100 rounded-lg appearance-none cursor-pointer" onChange={handleChange} />
                                    <div className="flex justify-between text-[10px] font-black uppercase text-emerald-400 mt-2">
                                        <span>Dry</span>
                                        <span>Moisture: {formData.moistureLevel || 0}%</span>
                                        <span>Wet</span>
                                    </div>
                                </div>
                                <button
                                    type="submit" disabled={loading}
                                    className="w-full py-5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-[2rem] font-black text-lg shadow-xl shadow-emerald-200 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                                >
                                    {loading ? "Analyzing..." : <><FaChartLine /> Generate Strategy</>}
                                </button>
                            </form>
                        </div>
                    </motion.div>

                    {/* Result Panel */}
                    <div className="lg:col-span-3">
                        <AnimatePresence mode="wait">
                            {!result ? (
                                <motion.div 
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="h-full bg-white/40 backdrop-blur-md rounded-[3rem] border border-white border-dashed flex flex-col items-center justify-center p-12 text-center"
                                >
                                    <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-6">
                                        <FaLeaf size={48} />
                                    </div>
                                    <h4 className="text-2xl font-bold text-emerald-900 mb-2">Ready to Recommend</h4>
                                    <p className="text-gray-500">Fill in the soil data to see your AI-optimized planting strategy.</p>
                                </motion.div>
                            ) : (
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="bg-white rounded-[3rem] p-10 shadow-2xl shadow-emerald-100 border border-white h-full flex flex-col"
                                >
                                    <div className="flex justify-between items-start mb-10">
                                        <div>
                                            <p className="text-emerald-500 font-black uppercase tracking-widest text-sm mb-2">Recommended Next Crop</p>
                                            <h2 className="text-6xl font-black text-gray-800">{result}</h2>
                                        </div>
                                        <div className="bg-emerald-50 px-6 py-3 rounded-2xl flex items-center gap-2 border border-emerald-100">
                                            <FaCheckCircle className="text-emerald-500" />
                                            <span className="text-emerald-700 font-bold uppercase text-xs">AI Verified</span>
                                        </div>
                                    </div>

                                    <div className="flex-1 space-y-8">
                                        <div className="bg-emerald-50/50 p-8 rounded-[2.5rem] border border-emerald-100 relative overflow-hidden group">
                                            <FaLeaf className="absolute -right-8 -bottom-8 text-emerald-100 group-hover:rotate-12 transition-transform" size={120} />
                                            <h4 className="text-lg font-bold text-emerald-900 mb-4 flex items-center gap-2">
                                                <FaChartLine /> Scientific Rationale
                                            </h4>
                                            <p className="text-gray-600 leading-relaxed relative z-10">
                                                {aiInsight?.explanation}
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-2 gap-6">
                                            <div className="bg-cyan-50/50 p-6 rounded-3xl border border-cyan-100 text-center">
                                                <p className="text-[10px] font-black uppercase text-cyan-400 mb-2 tracking-widest">Benefit Level</p>
                                                <p className="text-2xl font-black text-cyan-700">{aiInsight?.benefit || "High"}</p>
                                            </div>
                                            <div className="bg-emerald-50/50 p-6 rounded-3xl border border-emerald-100 text-center">
                                                <p className="text-[10px] font-black uppercase text-emerald-400 mb-2 tracking-widest">Soil Impact</p>
                                                <p className="text-2xl font-black text-emerald-700">Regenerative</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-10 p-4 bg-amber-50 rounded-2xl flex items-center gap-3 border border-amber-100 text-amber-700 text-xs font-bold leading-none">
                                        <FaExclamationTriangle size={18} className="flex-shrink-0" />
                                        <span>Pro Tip: Verify seed availability and local market demand before planting.</span>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
            <ToastContainer position="bottom-right" theme="colored" />
        </div>
    );
};

export default CropRotationRecommendation;