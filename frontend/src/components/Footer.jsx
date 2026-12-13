import React, { useState } from 'react';
import { Link } from "react-router-dom";
import { motion } from 'framer-motion';
import playstore from "../assets/favicon2.png";
import { 
    FaHome, 
    FaGithub, 
    FaRegCopyright, 
    FaDiscord, 
    FaLinkedinIn, 
    FaEnvelope, 
    FaPhoneAlt, 
    FaMapMarkerAlt,
    FaArrowRight,
    FaStar,
    FaInstagram,
    FaGlobe
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');

    const companyLinks = [
        { name: 'About Us', path: '/aboutus' },
    ];

    const quickLinks = [
        { name: 'Crop Recommendation', path: '/crop' },
        { name: 'Fertilizer Recommendation', path: '/fertilizer' },
        { name: 'Soil Quality', path: '/soil' },
        { name: 'Price Prediction', path: '/prices' },
        { name: 'Forecast', path: '/Climate' },
        { name: 'Disease Prediction', path: '/disease' },
    ];

    const socialMedia = [
        { Icon: FaGithub, link: 'https://github.com/saipradeepvarry', color: '#f8fafc' },
        { Icon: FaInstagram, link: 'https://www.instagram.com/pradeepsai799/', color: '#E4405F' },
        { Icon: FaLinkedinIn, link: 'https://www.linkedin.com/in/saipradeepvarry79979/', color: '#0077B5' },
        { Icon: FaGlobe, link: 'https://saipradeepvarry-pearl.vercel.app/', color: '#10b981' },
    ];

    const legalLinks = [
        { name: 'Privacy Policy', path: '/privacy-policy' },
        { name: 'License', path: '/licensing' },
        { name: 'Terms of Service', path: '/terms' },
        { name: 'Cookie Policy', path: '/cookie-policy' },
    ];

    const handleRating = (value) => {
        setRating(value);
    };

    const submitRating = async () => {
        const authData = JSON.parse(localStorage.getItem("auth"));
        const token = authData?.token;

        if (!token) {
            toast.error("Please log in to submit a rating.");
            return;
        }

        try {
            const response = await fetch("https://agrotech-ai-11j3.onrender.com/api/rating", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({ rating, comment }),
            });

            if (response.ok) {
                toast.success("Thank you for your feedback!");
                setRating(0);
                setComment("");
                setIsModalOpen(false);
            } else {
                const errorData = await response.json();
                toast.error(`Error: ${errorData.message || "Submission failed."}`);
            }
        } catch (error) {
            toast.error("An error occurred while submitting your rating.");
        }
    };

    return (
        <footer className="relative bg-slate-950 text-slate-300 pt-20 pb-10 overflow-hidden border-t border-white/5">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-600/10 blur-[120px] rounded-full -translate-y-1/2" />
            <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-emerald-600/10 blur-[100px] rounded-full translate-y-1/2" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Section */}
                    <div className="space-y-6">
                        <Link to="/" className="flex items-center gap-3 group">
                            <div className="w-12 h-12 bg-green-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform duration-500">
                                <img src={playstore} className="h-7 w-7 invert brightness-0" alt="AgroTech AI" />
                            </div>
                            <span className="text-2xl font-black tracking-tight text-white">
                                AgroTech <span className="text-green-500">AI</span>
                            </span>
                        </Link>
                        <p className="text-slate-400 text-sm leading-relaxed font-medium">
                            Empowering agriculture through advanced AI insights. We provide data-driven solutions for smarter, sustainable farming practices.
                        </p>
                        <div className="flex gap-4">
                            {socialMedia.map(({ Icon, link, color }, index) => (
                                <motion.a
                                    key={index}
                                    href={link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ y: -4, scale: 1.1 }}
                                    className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all"
                                    style={{ color: color }}
                                >
                                    <Icon size={18} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Explore */}
                    <div>
                        <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                            Explore <div className="h-1 w-8 bg-green-500 rounded-full" />
                        </h4>
                        <ul className="space-y-4">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.path} className="group flex items-center text-sm font-medium hover:text-white transition-colors">
                                        <FaArrowRight className="text-[10px] mr-2 text-green-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support & Legal */}
                    <div>
                        <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                            Support <div className="h-1 w-8 bg-green-500 rounded-full" />
                        </h4>
                        <ul className="space-y-4">
                            {[...companyLinks, ...legalLinks].map((link) => (
                                <li key={link.name}>
                                    <Link to={link.path} className="group flex items-center text-sm font-medium hover:text-white transition-colors">
                                        <FaArrowRight className="text-[10px] mr-2 text-green-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-6">
                        <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                            Contact <div className="h-1 w-8 bg-green-500 rounded-full" />
                        </h4>
                        <div className="space-y-4">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center shrink-0">
                                    <FaEnvelope className="text-green-500" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Email Us</p>
                                    <p className="text-sm font-medium text-white">support@agrotech.ai</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center shrink-0">
                                    <FaPhoneAlt className="text-green-500" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Call Us</p>
                                    <p className="text-sm font-medium text-white">+91 79979 30250</p>
                                </div>
                            </div>
                            <motion.button 
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setIsModalOpen(true)}
                                className="w-full py-4 bg-green-600/10 border border-green-600/20 rounded-2xl flex items-center justify-center gap-2 text-green-400 font-bold hover:bg-green-600 hover:text-white transition-all duration-300 group"
                            >
                                <FaStar className="group-hover:rotate-[360deg] transition-transform duration-700" />
                                Share Feedback
                            </motion.button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                    <p className="flex items-center text-sm font-medium text-slate-500">
                        Copyright <FaRegCopyright className="mx-2" /> {currentYear} All Rights Reserved
                    </p>
                    <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                        <span className="text-xs font-bold text-slate-400">Developed by</span>
                        <span className="text-sm font-black text-white">Sai Pradeep Varry</span>
                    </div>
                </div>
            </div>

            {/* Feedback Modal */}
            {isModalOpen && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex justify-center items-center z-[200] px-6"
                >
                    <motion.div 
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        className="bg-slate-900 border border-white/10 p-8 rounded-[2.5rem] shadow-2xl max-w-md w-full relative"
                    >
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors"
                        >
                            ✕
                        </button>

                        <h2 className="text-2xl font-black mb-2 text-white">Your Feedback</h2>
                        <p className="text-slate-400 text-sm font-medium mb-8">Help us improve AgroTech AI</p>

                        <div className="flex justify-center space-x-3 mb-8">
                            {[1, 2, 3, 4, 5].map((value) => (
                                <motion.span
                                    key={value}
                                    whileHover={{ scale: 1.2 }}
                                    whileTap={{ scale: 0.9 }}
                                    className={`cursor-pointer text-3xl transition-all ${
                                        rating >= value ? 'text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.4)]' : 'text-slate-700 hover:text-slate-500'
                                    }`}
                                    onClick={() => handleRating(value)}
                                >
                                    ★
                                </motion.span>
                            ))}
                        </div>

                        <textarea
                            className="w-full bg-slate-950/50 border border-white/10 rounded-2xl p-5 mb-6 text-slate-200 placeholder-slate-600 resize-none focus:outline-none focus:border-green-500 transition-colors"
                            rows="4"
                            placeholder="Tell us what you think..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                        />

                        <div className="flex gap-4">
                            <button
                                onClick={submitRating}
                                className="flex-1 py-4 bg-green-600 text-white font-black rounded-2xl shadow-lg shadow-green-900/20 hover:bg-green-700 transition-all"
                            >
                                Send Feedback
                            </button>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="px-6 py-4 bg-white/5 text-slate-400 font-bold rounded-2xl hover:bg-white/10 transition-colors"
                            >
                                Later
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
            <ToastContainer />
        </footer>
    );
};

export default Footer;
