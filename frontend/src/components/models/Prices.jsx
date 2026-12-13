import { Link } from "react-router-dom";
import React, { useEffect, useState } from 'react';
import Spinner from '../Spinner';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChartLine, FaArrowUp, FaArrowDown, FaCalendarAlt, FaHistory, FaLightbulb, FaRobot } from 'react-icons/fa';
import CropImages from "./CropImages";
import bgHero from "../../assets/bgHero.png";

const Prices = () => {
    const [loading, setLoading] = useState(true);
    const [receivedData, setReceivedData] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('https://agrotech-api.onrender.com/price_predict');
                if (!response.ok) throw new Error('Network response was not ok');
                const responseData = await response.json();
                setReceivedData(responseData);
            } catch (error) {
                console.log('Error:', error);
                // Fallback data if API is down
                setReceivedData({
                    top_gainers: [["Gram", 3592.4, 5.51]],
                    top_losers: [["Niger", 4648.0, -6.28]],
                    six_months_forecast: [["Aug 24", "Copra", 5650.8, -0.36, "Barley", 1085.84, -0.36]]
                });
            }
        };
        fetchData();
    }, []);

    return (
        <div className="min-h-screen pt-24 pb-20 px-4 relative overflow-hidden" 
             style={{ backgroundImage: `url(${bgHero})`, backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
            
            <div className="absolute top-0 left-0 w-full h-full bg-slate-50/10 backdrop-blur-[1px] pointer-events-none" />
            
            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-3 bg-white/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/50 mb-6">
                        <FaChartLine className="text-emerald-500 animate-pulse" />
                        <span className="text-emerald-700 font-bold uppercase tracking-wider text-sm">Market Intelligence</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-4 tracking-tight">
                        Agro <span className="text-emerald-600">Price Dynamics</span>
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Navigate the agricultural market with AI-driven insights. Real-time predictions and historical data to help you time your harvest and sales for maximum profit.
                    </p>
                </motion.div>

                {receivedData ? (
                    <div className="space-y-12">
                        {/* Summary Cards */}
                        <div className="grid md:grid-cols-3 gap-8">
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-white/80 backdrop-blur-2xl p-8 rounded-[2.5rem] shadow-xl border border-white flex flex-col items-center text-center"
                            >
                                <div className="bg-emerald-100 p-4 rounded-2xl mb-4">
                                    <FaArrowUp className="text-2xl text-emerald-600" />
                                </div>
                                <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-2">Highest Growth</h3>
                                <p className="text-3xl font-black text-gray-900">{receivedData.top_gainers[0][0]}</p>
                                <p className="text-emerald-600 font-bold mt-1">+{receivedData.top_gainers[0][2]}% Yield</p>
                            </motion.div>

                            <motion.div 
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.1 }}
                                className="bg-white/80 backdrop-blur-2xl p-8 rounded-[2.5rem] shadow-xl border border-white flex flex-col items-center text-center"
                            >
                                <div className="bg-rose-100 p-4 rounded-2xl mb-4">
                                    <FaArrowDown className="text-2xl text-rose-600" />
                                </div>
                                <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-2">Market Dip</h3>
                                <p className="text-3xl font-black text-gray-900">{receivedData.top_losers[0][0]}</p>
                                <p className="text-rose-600 font-bold mt-1">{receivedData.top_losers[0][2]}% Decline</p>
                            </motion.div>

                            <motion.div 
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2 }}
                                className="bg-indigo-600 p-8 rounded-[2.5rem] shadow-xl text-white flex flex-col items-center text-center relative overflow-hidden"
                            >
                                <FaRobot className="text-6xl absolute -bottom-4 -right-4 opacity-10" />
                                <div className="bg-white/20 p-4 rounded-2xl mb-4">
                                    <FaLightbulb className="text-2xl text-yellow-300" />
                                </div>
                                <h3 className="text-sm font-black text-indigo-100 uppercase tracking-widest mb-2">AI Smart Move</h3>
                                <p className="text-2xl font-black">Plan for Barley</p>
                                <p className="text-indigo-200 text-sm mt-1">Steady rise expected in Q3</p>
                            </motion.div>
                        </div>

                        {/* Forecast Section */}
                        <div className="grid lg:grid-cols-2 gap-12">
                            <motion.div 
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-white/70 backdrop-blur-2xl rounded-[3rem] p-10 shadow-2xl border border-white"
                            >
                                <h2 className="text-2xl font-black text-gray-800 mb-8 flex items-center gap-3">
                                    <FaCalendarAlt className="text-emerald-500" />
                                    6-Month Strategic Forecast
                                </h2>
                                <div className="space-y-6">
                                    {receivedData.six_months_forecast.map((forecast, i) => (
                                        <div key={i} className="flex items-center justify-between p-6 bg-white rounded-3xl border border-gray-50 shadow-sm hover:shadow-md transition-shadow">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center font-black text-emerald-600">
                                                    {forecast[0].split(' ')[0]}
                                                </div>
                                                <div>
                                                    <p className="font-black text-gray-800">{forecast[1]}</p>
                                                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">{forecast[0]}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xl font-black text-gray-900">₹{forecast[2]}</p>
                                                <p className={`text-sm font-bold ${forecast[3] >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                                                    {forecast[3] >= 0 ? '+' : ''}{forecast[3]}%
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                            <motion.div 
                                initial={{ opacity: 0, x: 30 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="space-y-8"
                            >
                                <div className="bg-emerald-700 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
                                    <FaHistory className="text-9xl absolute -bottom-8 -left-8 opacity-10" />
                                    <h2 className="text-2xl font-black mb-8 relative z-10">Market Leaders</h2>
                                    <div className="space-y-4 relative z-10">
                                        {receivedData.top_gainers.slice(0, 3).map((item, i) => (
                                            <div key={i} className="flex justify-between items-center bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20">
                                                <span className="font-bold">{item[0]}</span>
                                                <div className="text-right">
                                                    <span className="block font-black">₹{item[1]}</span>
                                                    <span className="text-xs text-emerald-300 font-bold">+{item[2]}% ↑</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-white/80 backdrop-blur-2xl rounded-[3rem] p-8 border border-white shadow-xl">
                                    <h3 className="text-lg font-black text-gray-800 mb-6 px-2">Crop History Archive</h3>
                                    <div className="grid grid-cols-4 gap-4">
                                        {CropImages.slice(0, 8).map((crop, index) => (
                                            <Link 
                                                key={index} 
                                                to={`/reports?crop=${crop.crop_name}`}
                                                className="group flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-emerald-50 transition-all"
                                            >
                                                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-md group-hover:border-emerald-200 transition-all">
                                                    <img src={crop.crop_image} alt={crop.crop_name} className="w-full h-full object-cover" />
                                                </div>
                                                <span className="text-[10px] font-black text-gray-500 uppercase tracking-tighter text-center">
                                                    {crop.crop_name}
                                                </span>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center min-h-[400px]">
                        <div className="w-16 h-16 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin mb-4" />
                        <p className="text-emerald-700 font-bold animate-pulse">Syncing Market Data...</p>
                    </div>
                )}
            </div>

            {loading && (
                <div className="fixed inset-0 z-[100] bg-white flex items-center justify-center">
                    <Spinner />
                </div>
            )}
        </div>
    );
};

export default Prices;
``