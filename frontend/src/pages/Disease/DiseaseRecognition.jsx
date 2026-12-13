import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUpload, FaLeaf, FaMicroscope, FaExclamationTriangle, FaCheckCircle } from 'react-icons/fa';
import { identifyPlantDisease } from '../../utils/gemini';

const DiseaseRecognition = () => {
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
      const diagnosis = await identifyPlantDisease(selectedImage);
      setResult(diagnosis);
    } catch (error) {
      console.error("Prediction failed:", error);
      alert(error.message || "An error occurred during identification.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fcf8] p-6 lg:p-12 flex flex-col items-center mt-16"
         style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(34, 197, 94, 0.05) 1px, transparent 0)', backgroundSize: '30px 30px' }}>
      
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold text-green-900 mb-4 tracking-tight">
          AI Plant <span className="text-green-600">Diagnostics</span>
        </h1>
        <p className="text-lg text-green-800/70 max-w-2xl font-medium">
          Upload a clear photo of your plant's leaves to get an instant AI-powered health assessment and localized treatment recommendations.
        </p>
      </motion.div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Upload Section */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl p-8 shadow-2xl"
        >
          <div className="relative group mb-8">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div className={`border-2 border-dashed rounded-2xl p-12 flex flex-col items-center transition-all ${previewUrl ? 'border-green-500 bg-green-50/30' : 'border-green-200 group-hover:border-green-400 bg-white/50'}`}>
              {!previewUrl ? (
                <>
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <FaUpload className="text-green-600 text-2xl" />
                  </div>
                  <p className="text-green-900 font-bold text-lg">Click or drag image to upload</p>
                  <p className="text-green-700/60 text-sm mt-2">Supports JPG, PNG up to 10MB</p>
                </>
              ) : (
                <div className="relative w-full">
                  <img src={previewUrl} alt="Preview" className="w-full h-64 object-cover rounded-xl shadow-lg" />
                  <div className="absolute top-4 right-4 bg-green-600 text-white p-2 rounded-full shadow-lg">
                    <FaCheckCircle />
                  </div>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={handlePredict}
            disabled={!selectedImage || loading}
            className={`w-full py-4 rounded-2xl font-bold text-lg shadow-xl shadow-green-200/50 transition-all active:scale-95 flex items-center justify-center gap-3
              ${loading ? 'bg-green-700 opacity-80' : 'bg-green-600 hover:bg-green-700 text-white hover:shadow-green-300/50'}
              disabled:opacity-40 disabled:scale-100`}
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                Analyzing Specimen...
              </>
            ) : (
              <>
                <FaMicroscope />
                Start Diagnostic
              </>
            )}
          </button>
        </motion.div>

        {/* Results Section */}
        <AnimatePresence mode="wait">
          {result ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl p-8 shadow-2xl h-full"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-lg ${result.prediction.toLowerCase().includes('healthy') ? 'bg-green-500 text-white' : 'bg-amber-500 text-white'}`}>
                  {result.prediction.toLowerCase().includes('healthy') ? <FaCheckCircle /> : <FaExclamationTriangle />}
                </div>
                <div>
                  <p className="text-green-800/60 text-sm font-bold uppercase tracking-widest">Diagnostic Result</p>
                  <h3 className="text-2xl font-black text-green-900 leading-none">{result.prediction}</h3>
                </div>
              </div>

              <div className="space-y-6">
                <section>
                  <h4 className="flex items-center gap-2 text-green-800 font-bold mb-2">
                    <FaLeaf className="text-green-600" /> Assessment
                  </h4>
                  <p className="text-green-900/80 leading-relaxed bg-green-50/50 p-4 rounded-2xl border border-green-100">
                    {result.description}
                  </p>
                </section>

                {result.symptoms && (
                  <section>
                    <h4 className="text-green-800 font-bold mb-2">Key Symptoms</h4>
                    <p className="text-green-900/70 text-sm italic">{result.symptoms}</p>
                  </section>
                )}

                <section>
                  <div className="bg-green-900 text-white p-6 rounded-2xl shadow-inner">
                    <h4 className="font-bold mb-2 flex items-center gap-2">
                      <FaCheckCircle className="text-green-400" /> Recommended Action
                    </h4>
                    <p className="text-green-100/90 text-sm leading-relaxed">
                      {result.recommendation}
                    </p>
                  </div>
                </section>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="border-2 border-dashed border-green-200 rounded-3xl flex flex-col items-center justify-center p-12 text-center h-full min-h-[400px]"
            >
              <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-6 opacity-40">
                <FaMicroscope size={48} className="text-green-300" />
              </div>
              <p className="text-green-900/40 text-xl font-bold">Analysis details will appear here after upload</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default DiseaseRecognition;
