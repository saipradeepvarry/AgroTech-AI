import React, { useState, useEffect } from 'react'
import Spinner from '../Spinner'
import { motion, AnimatePresence } from 'framer-motion'
import { FaFlask, FaVial, FaThermometerHalf, FaTint, FaCheckCircle, FaExclamationTriangle, FaSearch, FaLeaf, FaDownload, FaBookOpen } from 'react-icons/fa'
import { analyzeAgriculturalData } from '../../utils/gemini'
import bgHero from "../../assets/bgHero.png";
import jsPDF from 'jspdf';

export default function Fertilizer() {
  const [loading, setLoading] = useState(true)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [formData, setFormData] = useState({
    Temperature: "",
    Humidity: "",
    Moisture: "",
    Soil_Type: "",
    Crop_Type: "",
    Nitrogen: "",
    Potassium: "",
    Phosphorous: "",
  })
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const downloadReport = () => {
    if (!result) return;
    const doc = new jsPDF();
    
    // Header
    doc.setFillColor(37, 99, 235);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text("AgroTech AI - Fertilizer Report", 20, 25);
    
    // Content
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(16);
    doc.text("Soil & Crop Profile", 20, 55);
    doc.setFontSize(12);
    doc.text(`Crop: ${formData.Crop_Type}`, 20, 65);
    doc.text(`Soil: ${formData.Soil_Type}`, 20, 72);
    doc.text(`N-P-K: ${formData.Nitrogen}-${formData.Phosphorous}-${formData.Potassium}`, 20, 79);
    
    doc.setFontSize(16);
    doc.text("AI Recommendation", 20, 95);
    doc.setFontSize(14);
    doc.setTextColor(37, 99, 235);
    doc.text(result.prediction, 20, 105);
    
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(12);
    const splitExplanation = doc.splitTextToSize(result.explanation, 170);
    doc.text(splitExplanation, 20, 115);
    
    doc.setFontSize(16);
    doc.text("Application Guide", 20, 150);
    doc.setFontSize(12);
    const splitGuide = doc.splitTextToSize(result.applicationGuide || "N/A", 170);
    doc.text(splitGuide, 20, 160);
    
    doc.save(`Fertilizer_Report_${formData.Crop_Type}.pdf`);
  };

  const handlePredict = async (e) => {
    e.preventDefault()
    const allFieldsFilled = Object.values(formData).every(val => val !== '');
    if (!allFieldsFilled) {
        setError("Please fill in all fields before analyzing.");
        return;
    }

    setIsAnalyzing(true)
    setError(null)
    setResult(null)

    try {
      const diagnosis = await analyzeAgriculturalData(formData, "fertilizer")
      setResult(diagnosis)
    } catch (err) {
      setError(err.message || "Failed to analyze data. Please check your API key.")
    } finally {
      setIsAnalyzing(false)
    }
  }

  const soilTypes = ["Black", "Clayey", "Loamy", "Red", "Sandy"];
  const cropTypes = ["Barley", "Cotton", "Ground Nuts", "Maize", "Millets", "Oil Seeds", "Paddy", "Pulses", "Sugarcane", "Tobacco", "Wheat"];

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 relative overflow-hidden" 
         style={{ backgroundImage: `url(${bgHero})`, backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
      
      <div className="absolute top-0 left-0 w-full h-full bg-white/10 backdrop-blur-[2px] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 bg-white/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/50 mb-6">
            <FaFlask className="text-blue-600 animate-pulse" />
            <span className="text-blue-700 font-bold uppercase tracking-wider text-sm">Nutrient Optimization</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-4 tracking-tight">
            Fertilizer <span className="text-blue-600">Prediction</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Nourish your crops with precision. Our AI analyzes soil nutrients and crop requirements to recommend the ideal fertilizer for maximum growth.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Input Form Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/70 backdrop-blur-2xl border border-white/50 rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200/30 rounded-full -mr-16 -mt-16 blur-3xl" />
            
            <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
              <FaVial className="text-blue-500" />
              Soil & Crop Profile
            </h2>

            <form onSubmit={handlePredict} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-600 mb-2 ml-1">Soil Type</label>
                  <select 
                    name="Soil_Type"
                    value={formData.Soil_Type}
                    onChange={handleChange}
                    className="w-full px-4 py-4 bg-white/50 border-2 border-transparent focus:border-blue-400 focus:bg-white rounded-2xl outline-none transition-all duration-300 shadow-inner appearance-none"
                  >
                    <option value="">Select Soil</option>
                    {soilTypes.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-600 mb-2 ml-1">Crop Type</label>
                  <select 
                    name="Crop_Type"
                    value={formData.Crop_Type}
                    onChange={handleChange}
                    className="w-full px-4 py-4 bg-white/50 border-2 border-transparent focus:border-blue-400 focus:bg-white rounded-2xl outline-none transition-all duration-300 shadow-inner appearance-none"
                  >
                    <option value="">Select Crop</option>
                    {cropTypes.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                {[
                  { name: 'Nitrogen', icon: <FaVial className="text-green-500" />, label: 'N' },
                  { name: 'Phosphorous', icon: <FaFlask className="text-blue-500" />, label: 'P' },
                  { name: 'Potassium', icon: <FaVial className="text-purple-500" />, label: 'K' },
                  { name: 'Temperature', icon: <FaThermometerHalf className="text-orange-500" />, label: 'Temp' },
                  { name: 'Humidity', icon: <FaTint className="text-cyan-500" />, label: 'Humid' },
                  { name: 'Moisture', icon: <FaTint className="text-blue-400" />, label: 'Moist' },
                ].map((field) => (
                  <div key={field.name} className="relative group">
                    <label className="block text-xs font-black text-gray-500 mb-2 uppercase tracking-widest ml-1">
                      {field.label}
                    </label>
                    <input
                      type="number"
                      step="any"
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      placeholder="0.0"
                      className="w-full px-4 py-3 bg-white/50 border-2 border-transparent focus:border-blue-400 focus:bg-white rounded-xl outline-none transition-all duration-300 shadow-inner text-sm font-bold"
                    />
                  </div>
                ))}
              </div>

              <button
                type="submit"
                disabled={isAnalyzing}
                className={`w-full py-5 rounded-2xl font-black text-xl tracking-wide transition-all duration-300 flex items-center justify-center gap-3 transform hover:scale-[1.02] active:scale-[0.98] ${
                  isAnalyzing 
                  ? 'bg-gray-200 text-gray-400' 
                  : 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-[0_20px_40px_-12px_rgba(59,130,246,0.4)] hover:shadow-blue-500/40'
                }`}
              >
                {isAnalyzing ? (
                  <>
                    <div className="w-6 h-6 border-4 border-gray-400 border-t-transparent rounded-full animate-spin" />
                    Analyzing Soil...
                  </>
                ) : (
                  <>
                    Get Recommendation
                    <FaSearch className="text-lg" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Results Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8 h-full"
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
                  className="bg-white/80 backdrop-blur-3xl rounded-[3rem] p-10 shadow-[0_32px_64px_-16px_rgba(59,130,246,0.15)] border border-white flex flex-col h-full overflow-y-auto max-h-[700px] scrollbar-hide"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <span className="text-blue-600 font-bold uppercase tracking-[0.2em] text-xs">Recommended Multi-Nutrient</span>
                      <h3 className="text-3xl font-black text-gray-900 mt-1">
                        {result.prediction}
                      </h3>
                    </div>
                    <div className="bg-blue-100 p-3 rounded-2xl">
                      <FaLeaf className="text-2xl text-blue-500" />
                    </div>
                  </div>

                  <div className="space-y-6 flex-grow">
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100"
                    >
                        <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2 text-md">
                        <FaFlask className="text-blue-500" />
                        Scientific Rationale
                        </h4>
                        <p className="text-gray-700 leading-relaxed font-medium italic">
                        "{result.explanation}"
                        </p>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-indigo-50/50 p-6 rounded-3xl border border-indigo-100"
                    >
                        <h4 className="font-bold text-indigo-800 mb-2 flex items-center gap-2 text-md">
                        <FaBookOpen className="text-indigo-500" />
                        Application Guide
                        </h4>
                        <p className="text-gray-700 leading-relaxed font-semibold text-sm">
                        {result.applicationGuide || "Apply during early morning or late evening for maximum absorption."}
                        </p>
                    </motion.div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-8">
                    <button 
                        onClick={downloadReport}
                        className="py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <FaDownload /> Download Report
                    </button>
                    <button className="py-4 bg-white text-blue-600 border-2 border-blue-100 rounded-2xl font-bold hover:bg-blue-50 transition-all flex items-center justify-center gap-2">
                       <FaBookOpen /> More Tips
                    </button>
                  </div>
                </motion.div>
              ) : !isAnalyzing && (
                <motion.div 
                  key="placeholder"
                  className="bg-white/40 backdrop-blur-sm border border-dashed border-white/60 rounded-[3rem] p-12 flex flex-col items-center justify-center text-center space-y-4 min-h-[400px]"
                >
                  <div className="w-24 h-24 bg-white/60 rounded-full flex items-center justify-center shadow-inner">
                    <FaFlask className="text-4xl text-gray-300" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-400">Nutrient Gap Analysis</h3>
                    <p className="text-gray-400 max-w-xs mx-auto">
                      Provide your soil test results and crop type to receive a specialized fertilizer recommendation.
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
                    <div className="w-32 h-32 border-8 border-blue-100 border-t-blue-500 rounded-full animate-spin" />
                    <FaVial className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl text-blue-500 animate-pulse" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-black text-gray-800 tracking-tight">Synthesizing Data</h3>
                    <p className="text-gray-500 animate-pulse">Running crop-specific nutrient models...</p>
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
  )
}