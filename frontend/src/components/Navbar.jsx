import { useState, useEffect, useRef } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { BiChevronDown, BiUserCircle } from "react-icons/bi";
import icon from "../assets/favicon2.png";
import GoogleTranslate from "./GoogleTranslate";
import Swal from 'sweetalert2';

const Navbar = ({ onLogout }) => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const navbarRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const userDataString = localStorage.getItem("userData");
    if (userDataString) {
      try {
        const userData = JSON.parse(userDataString);
        setIsLoggedIn(true);
        setUser(userData);
      } catch (e) {
        console.error("Failed to parse userData:", e);
      }
    }
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { 
      name: "Crops", 
      id: "crop",
      links: [
        { name: "Recommendation", path: "/crop" },
        { name: "Rotation", path: "/crop_recommendation" },
        { name: "Price Prediction", path: "/prices" }
      ]
    },
    { 
      name: "Soil & Fertilizer", 
      id: "soil",
      links: [
        { name: "Fertilizer", path: "/fertilizer" },
        { name: "Soil Quality", path: "/soil" }
      ]
    },
    { name: "Disease", path: "/disease" },
    { 
      name: "Tools", 
      id: "tools",
      links: [
        { name: "Task Planner", path: "/TaskReminder" },
        { name: "Water Management", path: "/water-management" }
      ]
    },
    { 
      name: "Help", 
      id: "help",
      links: [
        { name: "Climate", path: "/Climate" },
        { name: "Testing Centers", path: "/soiltestingcentres" },
        { name: "Best Practices", path: "/BestPractices" },
        { name: "AI Assistant", path: "/chatbot" }
      ]
    }
  ];

  return (
    <nav 
      ref={navbarRef}
      className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
        isScrolled 
          ? "py-3 bg-white/80 backdrop-blur-xl shadow-lg border-b border-white/20" 
          : "py-5 bg-gradient-to-b from-black/40 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group" onClick={closeMenu}>
          <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
            <img src={icon} alt="AgroTech AI" className="w-6 h-6 invert brightness-0" />
          </div>
          <span className={`text-2xl font-black tracking-tight ${isScrolled ? "text-slate-900" : "text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]"}`}>
            AgroTech <span className="text-green-600">AI</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            link.links ? (
              <div 
                key={link.id} 
                className="relative"
                onMouseEnter={() => setOpenDropdown(link.id)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button 
                  className={`flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                    isScrolled ? "text-slate-600 hover:bg-green-50 hover:text-green-600" : "text-white/90 hover:bg-white/10"
                  }`}
                >
                  {link.name} <BiChevronDown className={`transition-transform duration-300 ${openDropdown === link.id ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {openDropdown === link.id && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full left-0 mt-2 w-56 glass border-white/60 shadow-2xl rounded-2xl overflow-hidden py-2 p-1"
                    >
                      {link.links.map((sublink) => (
                        <NavLink 
                          key={sublink.path} 
                          to={sublink.path}
                          className={({ isActive }) => `block px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                            isActive ? "bg-green-600 text-white" : "text-slate-700 hover:bg-green-50 hover:text-green-600"
                          }`}
                          onClick={closeMenu}
                        >
                          {sublink.name}
                        </NavLink>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <NavLink 
                key={link.path} 
                to={link.path}
                className={({ isActive }) => `px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                  isScrolled 
                    ? isActive ? "text-green-600 bg-green-50" : "text-slate-600 hover:bg-green-50 hover:text-green-600"
                    : isActive ? "bg-white/20 text-white" : "text-white/90 hover:bg-white/10"
                }`}
                onClick={closeMenu}
              >
                {link.name}
              </NavLink>
            )
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          <div className="scale-90 origin-right ml-auto lg:ml-0">
            <GoogleTranslate isScrolled={isScrolled} />
          </div>

          {isLoggedIn ? (
            <Link 
              to="/profile" 
              className={`flex items-center gap-2 pr-4 pl-1.5 py-1.5 rounded-full transition-all border ${
                isScrolled 
                ? "bg-slate-100 border-slate-200 text-slate-800 hover:bg-green-50 hover:border-green-200" 
                : "bg-white/10 border-white/20 text-white hover:bg-white/20"
              }`}
            >
              <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center text-white shadow-md">
                {user?.username ? user.username.charAt(0).toUpperCase() : <BiUserCircle size={20} />}
              </div>
              <span className="text-sm font-bold hidden md:block">{user?.username || "Profile"}</span>
            </Link>
          ) : (
            <Link to="/login">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2.5 rounded-2xl text-sm font-black transition-all shadow-lg ${
                  isScrolled 
                  ? "bg-green-600 text-white hover:bg-green-700 shadow-green-100" 
                  : "bg-white text-green-600 hover:bg-green-50"
                }`}
              >
                Sign In
              </motion.button>
            </Link>
          )}

          {/* Mobile Menu Toggle */}
          <button 
            onClick={toggleMenu}
            className={`lg:hidden p-2 rounded-xl transition-colors ${
              isScrolled ? "text-slate-800 hover:bg-slate-100" : "text-white hover:bg-white/10"
            }`}
          >
            {isMenuOpen ? <HiX size={28} /> : <HiMenuAlt3 size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="p-4 space-y-1">
              {navLinks.map((link) => (
                <div key={link.name}>
                  {link.links ? (
                    <div className="space-y-1">
                      <div className="px-4 py-2 text-xs font-black text-slate-400 uppercase tracking-widest mt-4 first:mt-0">
                        {link.name}
                      </div>
                      {link.links.map((sublink) => (
                        <NavLink 
                          key={sublink.path} 
                          to={sublink.path}
                          className={({ isActive }) => `block px-4 py-3 rounded-xl text-base font-bold transition-all ${
                            isActive ? "bg-green-50 text-green-600" : "text-slate-700 hover:bg-slate-50"
                          }`}
                          onClick={closeMenu}
                        >
                          {sublink.name}
                        </NavLink>
                      ))}
                    </div>
                  ) : (
                    <NavLink 
                      to={link.path}
                      className={({ isActive }) => `block px-4 py-3 rounded-xl text-base font-bold transition-all ${
                        isActive ? "bg-green-50 text-green-600" : "text-slate-700 hover:bg-slate-50"
                      }`}
                      onClick={closeMenu}
                    >
                      {link.name}
                    </NavLink>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
