import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, ZoomControl, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaMapMarkerAlt, FaFlask, FaExternalLinkAlt, FaTimes, FaGlobeAmericas, FaHospitalSymbol } from 'react-icons/fa';
import bgHero from '../assets/bgHero.png';
import { findSoilLabs } from '../utils/gemini';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Fix for missing marker icon in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Helper component to recenter map
function ChangeView({ center, zoom }) {
    const map = useMap();
    map.setView(center, zoom);
    return null;
}

const SoilTestingCenters = () => {
  const [location, setLocation] = useState('');
  const [labs, setLabs] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    if (!location) {
      toast.warning('Please enter a location');
      return;
    }

    setError('');
    setLoading(true);
    setLabs([]); 
    
    try {
      const data = await findSoilLabs(location);

      if (data && data.length > 0) {
        setLabs(data);
        toast.success(`Found ${data.length} certified laboratories!`);
      } else {
        setError(`No certified labs found in "${location}". Please try a larger city or district.`);
        toast.info("Try searching for a state capital or major district.");
      }
    } catch (err) {
      console.error(err);
      setError('Technical issue reaching the lab network.');
      toast.error("Connectivity issue.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 relative overflow-hidden"
         style={{ backgroundImage: `url(${bgHero})`, backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
      
      <div className="absolute top-0 left-0 w-full h-full bg-white/20 backdrop-blur-[2px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
        >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-bold mb-4">
                <FaGlobeAmericas className="animate-spin-slow" />
                <span>India-Wide Lab Network</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
                Soil Testing <span className="text-blue-600">Network</span>
            </h1>
            <p className="text-lg text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
                Connect with certified testing facilities. Get professional audits of your land's health and nutrient profile.
            </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Search Panel */}
            <div className="lg:col-span-4 space-y-8">
                <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white/70 backdrop-blur-2xl p-10 rounded-[3rem] shadow-2xl border border-white/60 relative overflow-hidden"
                >
                    <div className="absolute -top-12 -right-12 w-32 h-32 bg-blue-400/10 rounded-full blur-[40px]" />
                    
                    <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-3">
                        <FaSearch className="text-blue-500" /> Search Laboratories
                    </h3>
                    <form onSubmit={handleSearch} className="space-y-4">
                        <div className="relative">
                            <input
                                type="text"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                placeholder="City, District or Pincode..."
                                className="w-full p-5 bg-white border-2 border-transparent focus:border-blue-400 rounded-2xl outline-none font-bold text-slate-700 shadow-inner transition-all pl-12"
                            />
                            <FaMapMarkerAlt className="absolute left-5 top-1/2 -translate-y-1/2 text-blue-400" />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-slate-900 text-white p-5 rounded-2xl hover:bg-blue-600 transition-all font-black text-lg disabled:opacity-50 flex items-center justify-center gap-3 active:scale-95 shadow-xl"
                        >
                            {loading ? (
                                <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>Find Facilities <FaSearch /></>
                            )}
                        </button>
                    </form>
                    {error && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-sm mt-4 font-bold flex items-center gap-2"><FaTimes /> {error}</motion.p>}
                </motion.div>

                {/* Lab List results */}
                <AnimatePresence>
                    {labs.length > 0 && (
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white/40 backdrop-blur-xl rounded-[3rem] p-6 max-h-[500px] overflow-y-auto border border-white/50 space-y-4 scrollbar-hide"
                        >
                            <h4 className="px-4 text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Verified Results ({labs.length})</h4>
                            <div className="space-y-3">
                                {labs.map((lab, index) => (
                                    <motion.div 
                                        key={index}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="p-5 bg-white/90 rounded-[2rem] shadow-sm border border-slate-50 flex justify-between items-center group hover:shadow-md transition-all cursor-default"
                                    >
                                        <div className="max-w-[80%]">
                                            <h4 className="font-black text-slate-800 text-sm group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight">{lab.name}</h4>
                                            <div className="flex items-center gap-1 mt-2">
                                                 <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                                                 <p className="text-[10px] text-slate-500 font-black uppercase tracking-tighter">Certified Center</p>
                                            </div>
                                        </div>
                                        <a href={lab.link} target="_blank" rel="noreferrer" className="w-12 h-12 bg-blue-50 text-blue-500 rounded-[1.25rem] flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                                            <FaExternalLinkAlt size={14} />
                                        </a>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Map Panel */}
            <div className="lg:col-span-8">
                <motion.div 
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white p-3 rounded-[3.5rem] shadow-2xl border border-white h-[700px] relative overflow-hidden group"
                >
                    <MapContainer 
                        center={labs.length > 0 ? [labs[0].latitude, labs[0].longitude] : [20.5937, 78.9629]} 
                        zoom={labs.length > 0 ? 12 : 5} 
                        className="h-full w-full rounded-[2.8rem] z-0"
                        zoomControl={false}
                    >
                        {labs.length > 0 && <ChangeView center={[labs[0].latitude, labs[0].longitude]} zoom={12} />}
                        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                        <ZoomControl position="bottomright" />
                        {labs.map((lab, index) => (
                        <Marker key={index} position={[lab.latitude, lab.longitude]}>
                            <Popup className="custom-popup">
                                <div className="p-4 rounded-3xl min-w-[200px]">
                                    <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-3">
                                        <FaFlask />
                                    </div>
                                    <h5 className="font-black text-slate-900 mb-2 leading-tight">{lab.name}</h5>
                                    <a href={lab.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-blue-600 font-black hover:text-blue-800 transition-colors">
                                        Get Directions <FaExternalLinkAlt size={10} />
                                    </a>
                                </div>
                            </Popup>
                        </Marker>
                        ))}
                    </MapContainer>
                    {/* Map UI Overlays */}
                    <div className="absolute top-8 right-8 z-10 pointer-events-none">
                        <div className="bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl border border-white shadow-xl flex items-center gap-3">
                            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" />
                            <span className="text-xs font-black text-slate-800 uppercase tracking-widest">Live Network Map</span>
                        </div>
                    </div>
                </motion.div>
            </div>

        </div>
      </div>
      <ToastContainer position="bottom-right" theme="colored" autoClose={3000} />
    </div>
  );
};

export default SoilTestingCenters;
