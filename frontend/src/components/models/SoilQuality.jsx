import React, { useState, useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import Spinner from '../Spinner';
import { motion, AnimatePresence } from 'framer-motion';
import { FaMapMarkedAlt, FaVial, FaChartLine, FaCheckCircle, FaExclamationTriangle, FaSearch, FaWater, FaVials } from 'react-icons/fa';
import { analyzeAgriculturalData } from '../../utils/gemini';
import bgHero from "../../assets/bgHero.png";

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;

const SoilQuality = () => {
    const mapContainer = useRef(null);
    const map = useRef(null);
    const [loading, setLoading] = useState(true);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [mapError, setMapError] = useState(null);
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

    useEffect(() => {
        if (!mapboxgl.accessToken) {
            setMapError("Mapbox access token is missing.");
            return;
        }

        if (mapContainer.current && !map.current) {
            try {
                map.current = new mapboxgl.Map({
                    container: mapContainer.current,
                    style: 'mapbox://styles/mapbox/satellite-streets-v12',
                    center: [78.9629, 20.5937],
                    zoom: 4,
                    projection: 'globe'
                });

                map.current.on('error', (e) => {
                    console.error('Mapbox error:', e);
                    setMapError("Failed to load map data. Check your API key or connection.");
                });

                map.current.on('style.load', () => {
                    map.current.setFog({
                        color: 'rgb(186, 210, 247)',
                        'high-color': 'rgb(36, 92, 223)',
                        'horizon-blend': 0.02,
                        'space-color': 'rgb(11, 11, 25)',
                        'star-intensity': 0.6
                    });
                });

                map.current.addControl(new mapboxgl.NavigationControl());
                map.current.addControl(new mapboxgl.FullscreenControl());
            } catch (err) {
                console.error('Map initialization error:', err);
                setMapError("Could not initialize map.");
            }
        }
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePredict = async (e) => {
        e.preventDefault();
        const allFieldsFilled = Object.values(formData).every(val => val.trim() !== '');
        if (!allFieldsFilled) {
            setError("Please fill in all soil parameters.");
            return;
        }

        setIsAnalyzing(true);
        setError(null);
        setResult(null);

        try {
            const diagnosis = await analyzeAgriculturalData(formData, "soil");
            setResult(diagnosis);
        } catch (err) {
            setError(err.message || "Assessment failed. Check your API key.");
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="min-h-screen pt-24 pb-20 px-4 relative overflow-hidden" 
             style={{ backgroundImage: `url(${bgHero})`, backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
            
            <div className="absolute top-0 left-0 w-full h-full bg-slate-50/10 backdrop-blur-[1px] pointer-events-none" />
            
            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center gap-3 bg-white/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/50 mb-6">
                        <FaWater className="text-blue-500 animate-bounce" />
                        <span className="text-blue-700 font-bold uppercase tracking-wider text-sm">Terra Analysis</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-4 tracking-tight">
                        Soil <span className="text-blue-600">Health Monitor</span>
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Precision mapping and AI analysis for your land. Visualize terrain data and receive instant soil health assessments based on your laboratory results.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-12 gap-8 items-start">
                    {/* Map Section */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="lg:col-span-12 xl:col-span-7 bg-white/70 backdrop-blur-2xl border border-white/50 rounded-[3rem] p-4 shadow-2xl h-[600px] group overflow-hidden relative"
                    >
                        {mapError && (
                            <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 z-50 bg-white/90 backdrop-blur-md p-8 rounded-3xl border border-red-100 shadow-2xl text-center">
                                <FaExclamationTriangle className="text-red-500 text-4xl mx-auto mb-4 animate-bounce" />
                                <h4 className="text-xl font-black text-gray-900 mb-2 tracking-tight">Map Display Error</h4>
                                <p className="text-gray-600 font-medium mb-4">{mapError}</p>
                            </div>
                        )}
                        <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden">
                            <div ref={mapContainer} className="w-full h-full" />
                            <div className="absolute top-6 left-6 bg-white/80 backdrop-blur-md px-6 py-3 rounded-2xl border border-white shadow-xl pointer-events-none">
                                <h3 className="font-black text-gray-800 flex items-center gap-2">
                                    <FaMapMarkedAlt className="text-blue-500" />
                                    Interactive Satellite View
                                </h3>
                            </div>
                        </div>
                    </motion.div>

                    {/* Analysis Section */}
                    <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-12 xl:col-span-5 space-y-8"
                    >
                        {/* Form Card */}
                        <div className="bg-white/80 backdrop-blur-2xl border border-white/50 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden">
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-400/10 rounded-full blur-3xl" />
                            
                            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                                <FaVials className="text-blue-500" />
                                Composition Data
                            </h2>

                            <form onSubmit={handlePredict} className="space-y-4">
                                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-2 gap-4">
                                    {[
                                        { name: 'Nitrogen', label: 'Nitrogen' },
                                        { name: 'Phosphorus', label: 'Phosphorus' },
                                        { name: 'Potassium', label: 'Potassium' },
                                        { name: 'Temperature', label: 'Temp (°C)' },
                                        { name: 'Humidity', label: 'Humidity %' },
                                        { name: 'ph', label: 'pH Value' },
                                        { name: 'Rainfall', label: 'Rainfall mm' },
                                    ].map((f) => (
                                        <div key={f.name}>
                                            <label className="block text-[10px] font-black text-blue-600 uppercase tracking-[0.15em] mb-1.5 ml-1">
                                                {f.label}
                                            </label>
                                            <input
                                                type="number"
                                                step="any"
                                                name={f.name}
                                                value={formData[f.name]}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 bg-white border border-blue-50 rounded-xl focus:border-blue-400 outline-none transition-all font-bold text-gray-700 shadow-sm"
                                            />
                                        </div>
                                    ))}
                                </div>

                                <button
                                    type="submit"
                                    disabled={isAnalyzing}
                                    className={`w-full py-4 mt-2 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-3 ${
                                        isAnalyzing 
                                        ? 'bg-gray-100 text-gray-400' 
                                        : 'bg-blue-600 text-white shadow-lg hover:bg-blue-700 active:scale-95'
                                    }`}
                                >
                                    {isAnalyzing ? (
                                        <div className="w-5 h-5 border-3 border-gray-400 border-t-transparent rounded-full animate-spin" />
                                    ) : (
                                        <>Analyze Health <FaSearch /></>
                                    )}
                                </button>
                            </form>
                        </div>

                        {/* Result Section */}
                        <AnimatePresence mode="wait">
                            {error && (
                                <motion.div 
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-red-50 p-6 rounded-3xl border border-red-100 text-red-700 flex items-center gap-3"
                                >
                                    <FaExclamationTriangle />
                                    <span className="text-sm font-bold">{error}</span>
                                </motion.div>
                            )}

                            {result ? (
                                <motion.div 
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2.5rem] p-8 text-white shadow-2xl overflow-hidden relative"
                                >
                                    <div className="absolute top-0 right-0 p-8 opacity-10">
                                        <FaChartLine className="text-[120px]" />
                                    </div>
                                    <div className="relative z-10">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="bg-white/20 p-3 rounded-2xl">
                                                <FaCheckCircle className="text-2xl" />
                                            </div>
                                            <span className="font-bold uppercase tracking-widest text-xs opacity-80">AI Analysis Result</span>
                                        </div>
                                        <h3 className="text-3xl font-black mb-4">{result.prediction}</h3>
                                        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                                            <p className="text-blue-50 leading-relaxed italic text-sm">
                                                "{result.explanation}"
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            ) : !isAnalyzing && (
                                <div className="p-12 border-2 border-dashed border-gray-200 rounded-[2.5rem] flex flex-col items-center text-center">
                                    <FaVial className="text-4xl text-gray-200 mb-4" />
                                    <p className="text-gray-400 font-bold">Awaiting Composition Data</p>
                                </div>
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

export default SoilQuality;
