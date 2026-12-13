import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaLeaf, FaSearch, FaChevronDown, FaChevronUp, FaMicroscope, FaCheckCircle, FaBiohazard } from 'react-icons/fa'
import allcrops from '../assets/crops/allcrops.png'
import bgHero from "../assets/bgHero.png";

const fruits = [
  {
    name: "Apple",
    image: "https://post.healthline.com/wp-content/uploads/2020/09/Do_Apples_Affect_Diabetes_and_Blood_Sugar_Levels-732x549-thumbnail-1-732x549.jpg",
    content: "Scab, Fire Blight, Powdery Mildew, Cedar Rust",
  },
  {
    name: "Blueberry",
    image: "https://www.supermarketperimeter.com/ext/resources/0430-blueberries.png?t=1588260305&width=1080",
    content: "Mummy Berry, Botrytis Blight, Anthracnose, Rust",
  },
  {
    name: "Cherry",
    image: "https://img.webmd.com/dtmcms/live/webmd/consumer_assets/site_images/article_thumbnails/slideshows/health_benefits_of_cherries_slideshow/1800x1200_health_benefits_of_cherries_slideshow.jpg",
    content: "Leaf Spot, Brown Rot, Bacterial Canker, Mildew",
  },
  {
    name: "Corn",
    image: "https://m.media-amazon.com/images/I/41F62-VbHSL.AC_UF1000,1000_QL80.jpg",
    content: "Leaf Blight, Common Rust, Gray Spot, Smut",
  },
  {
    name: "Grape",
    image: "https://i.ndtvimg.com/i/2015-09/grapes_625x350_61443376353.jpg",
    content: "Powdery Mildew, Downy Mildew, Bunch Rot, Black Rot",
  },
  {
    name: "Orange",
    image: "https://www.irishtimes.com/polopoly_fs/1.3923226.1560339148!/image/image.jpg_gen/derivatives/ratio_1x1_w1200/image.jpg",
    content: "Canker, Greasy Spot, Greening, Anthracnose",
  },
  {
    name: "Peach",
    image: "https://img.webmd.com/dtmcms/live/webmd/consumer_assets/site_images/articles/health_tools/the_health_benefits_of_peaches_slideshow/thinkstock_rf_peaches.jpg?resize=650px:*",
    content: "Leaf Curl, Brown Rot, Bacterial Spot, Canker",
  },
  {
    name: "Pepper Bell",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/85/Green-Yellow-Red-Pepper-2009.jpg",
    content: "Bacterial Spot, Anthracnose, Blight, Mildew",
  },
  {
    name: "Potato",
    image: "https://m.economictimes.com/thumb/height-450,width-600,imgsize-111140,msid-72862126/potato-getty.jpg",
    content: "Late Blight, Early Blight, Blackleg, Scab",
  },
  {
    name: "Raspberry",
    image: "https://i0.wp.com/cdn-prod.medicalnewstoday.com/content/images/articles/326/326272/raspberries-with-ketones-in-a-bowl.jpg?w=1155&h=1541",
    content: "Anthracnose, Fruit Rot, Root Rot, Mildew",
  },
  {
    name: "Soybean",
    image: "https://m.economictimes.com/thumb/msid-66988154,width-1200,height-900,resizemode-4,imgsize-211276/soyabean-agencies.jpg",
    content: "Cyst Nematode, Frogeye Spot, SDS, Brown Stem Rot",
  },
  {
    name: "Squash",
    image: "https://post.healthline.com/wp-content/uploads/2020/08/squash-fruit-or-vegetable-732x549-thumbnail-732x549.jpg",
    content: "Powdery Mildew, Downy Mildew, Vine Borer, Mosaic Virus",
  },
  {
    name: "Strawberry",
    image: "https://images.indianexpress.com/2020/02/strawberry-1200.jpg",
    content: "Gray Mold, Mildew, Anthracnose, Leaf Spot",
  },
  {
    name: "Tomato",
    image: "https://images-prod.healthline.com/hlcmsresource/images/AN_images/tomatoes-1296x728-feature.jpg",
    content: "Blossom End Rot, Early Blight, Late Blight, Virus",
  },
];

export default function PlantDiseaseDetection() {
  const [showCropList, setShowCropList] = useState(false)
  const [activeCard, setActiveCard] = useState(null)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 relative overflow-hidden"
         style={{ backgroundImage: `url(${bgHero})`, backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
      
      <div className="absolute top-0 left-0 w-full h-full bg-slate-50/10 backdrop-blur-[2px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 text-green-700 text-sm font-bold mb-4">
            <FaBiohazard className="animate-pulse" />
            <span>AI Diagnostic Hub</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
            Plant <span className="text-green-600">Disease Detection</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium">
            Advanced neural networks at your fingertips. Choose your engine to diagnose and treat crop pathologies in seconds.
          </p>
        </motion.div>

        {/* Main AI Engine Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/70 backdrop-blur-2xl border border-white/60 rounded-[3.5rem] p-10 shadow-2xl overflow-hidden relative"
        >
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-green-400/10 rounded-full blur-[80px]" />
          
          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-[2.5rem] opacity-20 blur-2xl group-hover:opacity-30 transition-opacity duration-500" />
              <img 
                src={allcrops}
                alt="Combined Crops"
                className="w-full h-80 object-cover rounded-[2rem] shadow-2xl relative transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl border border-white shadow-xl">
                 <h3 className="font-black text-slate-800 flex items-center gap-2">
                    <FaMicroscope className="text-green-500" />
                    Multi-Crop Logic
                 </h3>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <span className="text-green-600 font-bold uppercase tracking-[0.2em] text-xs">Combined AI Engine</span>
                <h2 className="text-4xl font-black text-slate-900 mt-2 mb-4 tracking-tight">Unified Crop Engine</h2>
                <p className="text-slate-500 font-medium leading-relaxed">
                  Our comprehensive engine trained on over 50,000 images across 14 species. Detects blights, rusts, and viruses with 98% precision.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link 
                  to="/DiseaseRecognition"
                  className="px-10 py-5 bg-slate-900 text-white rounded-[1.5rem] font-black text-lg hover:bg-green-600 transition-all hover:shadow-xl active:scale-95 flex items-center gap-3"
                >
                  <FaSearch /> Click Here
                </Link>
                <button
                  onClick={() => setShowCropList(!showCropList)}
                  className={`px-8 py-5 rounded-[1.5rem] font-bold text-lg transition-all flex items-center gap-3 border-2 ${
                    showCropList 
                    ? 'bg-green-50 border-green-200 text-green-700' 
                    : 'bg-white border-slate-100 text-slate-600 hover:border-green-200'
                  }`}
                >
                  {showCropList ? <FaChevronUp /> : <FaChevronDown />}
                  {showCropList ? "Hide Dashboard" : "Library"}
                </button>
              </div>
            </div>
          </div>

          {/* Toggleable Crop Dashboard */}
          <AnimatePresence>
            {showCropList && (
              <motion.div 
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 40 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-8 border-t border-slate-100/50">
                  <h3 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
                    <FaLeaf className="text-green-500" />
                    Supported Pathologies
                  </h3>
                  
                  <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                  >
                    {fruits.map((fruit, index) => (
                      <motion.div 
                        key={fruit.name}
                        variants={itemVariants}
                        className="glass p-5 rounded-3xl border border-white/40 hover:border-green-300/50 hover:bg-white/90 transition-all group cursor-default"
                        onMouseEnter={() => setActiveCard(index)}
                        onMouseLeave={() => setActiveCard(null)}
                      >
                        <div className="relative h-32 mb-4 overflow-hidden rounded-2xl shadow-inner bg-slate-100">
                          <img 
                            src={fruit.image} 
                            alt={fruit.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                        </div>
                        <h4 className="text-lg font-black text-slate-800 mb-2">{fruit.name}</h4>
                        <p className="text-xs font-bold text-slate-400 leading-relaxed group-hover:text-green-600 transition-colors uppercase tracking-wider">
                          {fruit.content}
                        </p>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Footer Encouragement */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mt-16 text-center text-slate-400 font-bold uppercase tracking-widest text-sm"
      >
        Eco-friendly farming through technology
      </motion.div>
    </div>
  );
}

