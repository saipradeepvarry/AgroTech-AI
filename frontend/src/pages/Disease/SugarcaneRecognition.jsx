import React, { useState } from "react";
import { motion, AnimatePresence } from 'framer-motion';
import { FaUpload, FaSearch, FaMicroscope, FaExclamationTriangle, FaCheckCircle, FaSeedling } from 'react-icons/fa';
import { identifyPlantDisease } from "../../utils/gemini";

const SugarcaneRecognition = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const handlePredict = async () => {
    if (!selectedImage) return;

    setLoading(true);
    try {
      const diagnosis = await identifyPlantDisease(selectedImage, "Sugarcane");
      setResult(diagnosis);
    } catch (error) {
      console.error("Prediction failed:", error);
      alert(error.message || "An error occurred during identification.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfdfa] p-6 lg:p-12 flex flex-col items-center mt-16"
         style={{ backgroundImage: 'linear-gradient(rgba(34, 197, 94, 0.02) 2px, transparent 2px), linear-gradient(90deg, rgba(34, 197, 94, 0.02) 2px, transparent 2px)', backgroundSize: '40px 40px' }}>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl md:text-6xl font-black text-green-950 mb-6 tracking-tighter flex items-center justify-center gap-4">
          <FaSeedling className="text-green-600" /> Sugarcane <span className="text-green-500">Expert</span>
        </h1>
        <p className="text-xl text-green-900/60 max-w-2xl font-semibold leading-relaxed">
          Advanced AI analysis specifically tuned for sugarcane crops. Upload pathology samples for instant diagnosis.
        </p>
      </motion.div>

      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Upload */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-4 bg-white p-10 rounded-[3rem] shadow-2xl border border-green-50"
        >
          <div className="mb-10">
            <h3 className="text-xl font-bold text-green-900 mb-2">Sample Upload</h3>
            <p className="text-green-700/50 text-sm">Select a high-resolution image of the affected sugarcane area.</p>
          </div>

          <div className="relative group mb-10 overflow-hidden rounded-[2rem]">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
            />
            <div className={`aspect-square border-4 border-dashed rounded-[2rem] flex flex-col items-center justify-center transition-all ${previewUrl ? 'border-green-600' : 'border-green-100 group-hover:border-green-400 bg-green-50/10'}`}>
              {!previewUrl ? (
                <div className="text-center p-6">
                  <FaUpload className="text-green-400 mx-auto mb-4" size={48} />
                  <span className="block text-green-900 font-bold">Pick Image</span>
                </div>
              ) : (
                <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
              )}
            </div>
          </div>

          <button
            onClick={handlePredict}
            disabled={!selectedImage || loading}
            className="w-full py-6 rounded-[1.5rem] bg-green-600 hover:bg-green-700 text-white font-black text-xl shadow-xl shadow-green-200 transition-all active:scale-95 disabled:opacity-30 disabled:grayscale flex items-center justify-center gap-4"
          >
            {loading ? (
              <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <FaSearch /> Analyze
              </>
            )}
          </button>
        </motion.div>

        {/* Right Column: Results */}
        <div className="lg:col-span-8 h-full">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div 
                key="waiting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full min-h-[500px] border-4 border-dashed border-green-100 rounded-[3rem] flex items-center justify-center text-center p-12"
              >
                <div className="space-y-4">
                  <FaMicroscope className="text-green-100 mx-auto" size={120} />
                  <p className="text-2xl font-black text-green-900/20 italic">"Waiting for biological data..."</p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result-card"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white/80 backdrop-blur-3xl rounded-[3rem] p-12 shadow-[0_32px_64px_-16px_rgba(34,197,94,0.15)] border border-white"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                  <div className="md:col-span-2">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="h-0.5 w-12 bg-green-500 rounded-full" />
                      <span className="text-green-600 font-black text-xs uppercase tracking-widest">Laboratory Report</span>
                    </div>
                    <h2 className="text-5xl font-black text-green-950 mb-6">{result.prediction}</h2>
                    <p className="text-xl text-green-900/70 font-medium leading-relaxed">
                      {result.description}
                    </p>
                  </div>
                  <div className="flex flex-col items-center justify-center">
                    <div className={`w-32 h-32 rounded-[2rem] flex items-center justify-center text-4xl shadow-2xl ${result.prediction.toLowerCase().includes('healthy') ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                      {result.prediction.toLowerCase().includes('healthy') ? <FaCheckCircle /> : <FaExclamationTriangle />}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-amber-50/50 p-8 rounded-[2rem] border border-amber-100/50">
                    <h4 className="text-amber-800 font-black uppercase text-sm mb-4 tracking-tighter">Observed Symptoms</h4>
                    <p className="text-amber-900/70 font-semibold leading-relaxed italic">
                      "{result.symptoms}"
                    </p>
                  </div>
                  <div className="bg-green-950 p-8 rounded-[2rem] text-white shadow-2xl">
                    <h4 className="text-green-400 font-black uppercase text-sm mb-4 tracking-tighter">Recommended protocol</h4>
                    <p className="text-green-50/80 font-medium leading-relaxed">
                      {result.recommendation}
                    </p>
                  </div>
                </div>

                <button 
                  onClick={() => setResult(null)}
                  className="mt-12 text-sm font-black text-green-600 hover:text-green-800 uppercase tracking-widest transition-all flex items-center gap-2"
                >
                  <FaSeedling /> Start New Diagnostic Cycle
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default SugarcaneRecognition;

