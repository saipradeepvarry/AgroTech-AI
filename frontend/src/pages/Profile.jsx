import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';

const Profile = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const userDataString = localStorage.getItem("userData");
        if (userDataString) {
            try {
                const parsed = JSON.parse(userDataString);
                if (typeof parsed === 'string') {
                    // Compatibility for old string-only data
                    setUser({ email: parsed, username: parsed.split('@')[0], phone: 'Please update profile' });
                } else {
                    setUser(parsed);
                }
            } catch (e) {
                console.error("Failed to parse userData:", e);
                navigate("/login");
            }
        } else {
            navigate("/login");
        }
    }, [navigate]);

    const handleLogout = () => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You will be logged out of your account!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#10b981',
            cancelButtonColor: '#ef4444',
            confirmButtonText: 'Yes, logout!'
        }).then((result) => {
            if (result.isConfirmed) {
                localStorage.removeItem("userData");
                window.location.href = "/login";
            }
        });
    };

    if (!user) return null;

    // Use a hash of the email to keep the avatar consistent for the user
    const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email || 'AgroTech'}`;

    return (
        <div className="min-h-screen pt-28 pb-12 bg-slate-50 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-green-200/30 blur-[100px] rounded-full -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-200/30 blur-[100px] rounded-full translate-x-1/2 translate-y-1/2"></div>

            <div className="max-w-4xl mx-auto px-6 relative z-10">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass border-white/60 p-8 md:p-12 rounded-[3.5rem] shadow-2xl relative"
                >
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        {/* Avatar Section */}
                        <div className="relative">
                            <motion.div 
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: 'spring', damping: 12 }}
                                className="w-48 h-48 rounded-[3rem] bg-gradient-to-br from-green-400 to-emerald-600 p-1 shadow-xl"
                            >
                                <div className="w-full h-full rounded-[2.8rem] bg-white overflow-hidden">
                                    <img 
                                        src={avatarUrl} 
                                        alt="User Avatar" 
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </motion.div>
                            <div className="absolute -bottom-2 -right-2 bg-green-500 text-white p-3 rounded-2xl shadow-lg border-4 border-white">
                                <span className="text-xl">🌱</span>
                            </div>
                        </div>

                        {/* Details Section */}
                        <div className="flex-1 text-center md:text-left">
                            <motion.h1 
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-4xl md:text-5xl font-black text-slate-900 mb-2"
                            >
                                {user.username || 'Farmer'}
                            </motion.h1>
                            <p className="text-green-600 font-bold uppercase tracking-widest text-sm mb-8">
                                Registered Member Since 2024
                            </p>

                            <div className="space-y-4">
                                <div className="glass-dark border-white/10 p-4 rounded-2xl flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-white/50 flex items-center justify-center text-green-600 text-lg shadow-sm">
                                        📧
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-bold uppercase">Email Address</p>
                                        <p className="text-slate-800 font-medium">{user.email}</p>
                                    </div>
                                </div>

                                <div className="glass-dark border-white/10 p-4 rounded-2xl flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-white/50 flex items-center justify-center text-green-600 text-lg shadow-sm">
                                        📞
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-bold uppercase">Phone Number</p>
                                        <p className="text-slate-800 font-medium">{user.phone || 'N/A'}</p>
                                    </div>
                                </div>
                            </div>

                            <motion.button 
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleLogout}
                                className="mt-10 px-8 py-4 bg-red-500 text-white font-bold rounded-2xl shadow-lg shadow-red-200 hover:bg-red-600 transition-all flex items-center gap-2 mx-auto md:mx-0"
                            >
                                <span>Logout Account</span>
                                <span className="text-xl">🚪</span>
                            </motion.button>
                        </div>
                    </div>

                    {/* Quick Stats or info cards */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12 pb-4">
                        <div className="p-6 rounded-3xl bg-green-50 text-center">
                            <p className="text-3xl font-black text-green-600 mb-1">12</p>
                            <p className="text-xs text-green-700 font-bold uppercase">Consultations</p>
                        </div>
                        <div className="p-6 rounded-3xl bg-emerald-50 text-center border-emerald-100">
                            <p className="text-3xl font-black text-emerald-600 mb-1">05</p>
                            <p className="text-xs text-emerald-700 font-bold uppercase">Reports Gen</p>
                        </div>
                        <div className="p-6 rounded-3xl bg-slate-100 text-center col-span-2 md:col-span-1 border-slate-200">
                            <p className="text-3xl font-black text-slate-800 mb-1">Pro</p>
                            <p className="text-xs text-slate-500 font-bold uppercase">Account Status</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Profile;
