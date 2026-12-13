import React, { useState } from "react";
import { motion, AnimatePresence } from 'framer-motion';
import { FaUpload, FaLeaf, FaMicroscope, FaExclamationTriangle, FaCheckCircle, FaBiohazard } from 'react-icons/fa';
import { identifyPlantDisease } from "../../utils/gemini";

const PaddyRecognition = () => {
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
      const diagnosis = await identifyPlantDisease(selectedImage, "Paddy/Rice");
      setResult(diagnosis);
    } catch (error) {
      console.error("Prediction failed:", error);
      alert(error.message || "An error occurred during identification.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7faf7] p-6 lg:p-12 flex flex-col items-center mt-16"
         style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(34, 197, 94, 0.05) 1px, transparent 0)', backgroundSize: '30px 30px' }}>
      
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="flex justify-center mb-4">
          <div className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest border border-green-200">
            Specialized Diagnostics
          </div>
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-green-900 mb-4 tracking-tight">
          Paddy <span className="text-green-600">Health Scanner</span>
        </h1>
        <p className="text-lg text-green-800/70 max-w-2xl font-medium">
          Identify rice blasts, brown spots, and other paddy-specific ailments with high-precision AI analysis.
        </p>
      </motion.div>

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
        {/* Input Card */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/80 backdrop-blur-2xl border border-white shadow-2xl rounded-[2.5rem] p-10 flex flex-col h-full"
        >
          <div className="flex-1">
            <h3 className="text-xl font-bold text-green-900 mb-6 flex items-center gap-2">
              <FaUpload className="text-green-500" /> Upload Specimen
            </h3>
            
            <div className="relative group mb-10 h-64">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
              />
              <div className={`h-full border-3 border-dashed rounded-3xl flex flex-col items-center justify-center transition-all duration-300 relative overflow-hidden ${previewUrl ? 'border-green-500 bg-green-50/20' : 'border-green-200 group-hover:border-green-400 bg-white/50'}`}>
                {!previewUrl ? (
                  <div className="transform group-hover:scale-110 transition-transform flex flex-col items-center text-center px-6">
                    <div className="w-20 h-20 bg-green-50 text-green-500 rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                      <FaBiohazard size={40} />
                    </div>
                    <p className="text-green-900 font-black text-lg">Select Paddy Sample</p>
                    <p className="text-green-700/50 font-medium">Drag or tap to browse files</p>
                  </div>
                ) : (
                  <img src={previewUrl} alt="Paddy sample" className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-700" />
                )}
              </div>
            </div>
          </div>

          <button
            onClick={handlePredict}
            disabled={!selectedImage || loading}
            className="group relative w-full py-5 rounded-2xl font-black text-xl overflow-hidden transition-all active:scale-95 disabled:opacity-50"
          >
            <div className={`absolute inset-0 transition-all duration-300 ${loading ? 'bg-green-800' : 'bg-green-600 group-hover:bg-green-700'}`} />
            <div className="relative flex items-center justify-center gap-4 text-white">
              {loading ? (
                <>
                  <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <FaMicroscope className="group-hover:rotate-12 transition-transform" />
                  Run AI Prediction
                </>
              )}
            </div>
          </button>
        </motion.div>

        {/* Results Card */}
        <div className="relative">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full bg-green-100/30 border-2 border-dashed border-green-200 rounded-[2.5rem] flex flex-col items-center justify-center p-12 text-center"
              >
                <FaLeaf className="text-green-200 mb-6 animate-pulse" size={80} />
                <h3 className="text-2xl font-bold text-green-900/40">Waiting for Data...</h3>
                <p className="text-green-700/30 font-medium mt-2">Analysis results will be displayed here in detail.</p>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="bg-white border border-green-100 rounded-[2.5rem] p-10 shadow-2xl h-full flex flex-col"
              >
                <div className="mb-8 border-b border-green-50 pb-6 flex items-start justify-between">
                  <div>
                    <span className="text-green-600 font-black text-sm uppercase tracking-widest">Disease Identified</span>
                    <h2 className="text-4xl font-black text-green-900 mt-1">{result.prediction}</h2>
                  </div>
                  <div className={`p-4 rounded-2xl shadow-lg ${result.prediction.toLowerCase().includes('healthy') ? 'bg-green-500 shadow-green-200' : 'bg-red-500 shadow-red-200'} text-white`}>
                    {result.prediction.toLowerCase().includes('healthy') ? <FaCheckCircle size={24} /> : <FaExclamationTriangle size={24} />}
                  </div>
                </div>

                <div className="space-y-8 flex-1 overflow-y-auto custom-scrollbar pr-2">
                  <section>
                    <h4 className="text-green-800 font-extrabold uppercase text-xs tracking-[0.2em] mb-3">Professional Analysis</h4>
                    <p className="text-lg text-green-950/80 leading-relaxed font-medium bg-green-50/50 p-6 rounded-3xl border border-green-100">
                      {result.description}
                    </p>
                  </section>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <section className="bg-white border border-amber-100 p-5 rounded-3xl">
                      <h4 className="text-amber-700 font-extrabold text-xs uppercase tracking-widest mb-2 flex items-center gap-1">
                        <FaExclamationTriangle /> Symptoms
                      </h4>
                      <p className="text-amber-900/70 text-sm font-medium leading-relaxed">{result.symptoms}</p>
                    </section>
                    
                    <section className="bg-green-900 p-5 rounded-3xl shadow-xl">
                      <h4 className="text-green-400 font-extrabold text-xs uppercase tracking-widest mb-2 flex items-center gap-1">
                        <FaCheckCircle /> Treatment
                      </h4>
                      <p className="text-green-50/90 text-sm font-medium leading-relaxed">{result.recommendation}</p>
                    </section>
                  </div>
                </div>
                
                <button 
                  onClick={() => setResult(null)}
                  className="mt-8 text-green-700 font-bold hover:text-green-900 transition-colors flex items-center justify-center gap-2"
                >
                  <FaLeaf /> New Analysis
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default PaddyRecognition;

