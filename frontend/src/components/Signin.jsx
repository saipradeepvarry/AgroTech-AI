import { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { motion, AnimatePresence } from 'framer-motion';
import { BiUser, BiEnvelope, BiLockAlt, BiPhone, BiArrowBack } from 'react-icons/bi';

const InputField = ({ icon: Icon, type, placeholder, value, onChange, error, name }) => (
    <div className="space-y-1">
        <div className={`flex items-center gap-3 p-4 glass-dark rounded-2xl border transition-all ${error ? 'border-red-400 bg-red-50/10' : 'border-white/10 focus-within:border-green-400 focus-within:bg-white/50'}`}>
            <Icon className={`text-xl ${error ? 'text-red-400' : 'text-slate-400'}`} />
            <input 
                type={type} 
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className="bg-transparent w-full outline-none text-slate-800 font-medium placeholder:text-slate-400"
                autoFocus={name === 'first'} // prevent global focus loss if necessary, but move out is main fix
            />
        </div>
        {error && <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-red-500 font-bold px-2">{error}</motion.p>}
    </div>
);

function SignIn() {
    const [formData, setFormData] = useState({
        'username': '',
        'email': '',
        'password': '',
        'phone': '',
    });
    const [formDataL, setFormDataL] = useState({
        'email': '',
        'password': '',
    });
    const [formDataF, setFormdataF] = useState({
        'email': '',
        'password': '',
        'confirmpassword': '',
    });
    const [currentView, setCurrentView] = useState('login');
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[6-9]\d{9}$/;

        if (!formData.username) newErrors.username = "Username is required.";
        if (!formData.email || !emailRegex.test(formData.email))
            newErrors.email = "Enter a valid email address.";
        if (!formData.phone || !phoneRegex.test(formData.phone))
            newErrors.phone = "Enter a valid 10-digit phone number.";
        if (!formData.password || formData.password.length < 6)
            newErrors.password = "Password must be at least 6 characters.";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validateForgotForm = () => {
        const newErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formDataF.email || !emailRegex.test(formDataF.email)) newErrors.email = "Enter a valid email address.";
        if (!formDataF.password || formDataF.password.length < 6) newErrors.password = "Password must be at least 6 characters.";
        if (formDataF.password !== formDataF.confirmpassword) newErrors.confirmpassword = "Passwords do not match.";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validateloginForm = () => {
        const newErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formDataL.email || !emailRegex.test(formDataL.email)) newErrors.email = "Enter a valid email address.";
        if (!formDataL.password || formDataL.password.length < 6) newErrors.password = "Password must be at least 6 characters.";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const API_BASE_URL = (import.meta.env.VITE_BACKEND_BASE_URL || "http://localhost:5001").replace(/\/+$/, "");

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        if (validateloginForm()) {
            try {
                const response = await axios.post(`${API_BASE_URL}/login`, formDataL);
                if (response.data.msg === "login successful") {
                    Swal.fire({ position: "top-end", icon: "success", title: "Welcome back!", showConfirmButton: false, timer: 1500 });
                    
                    // The backend returns the user document in the 'email' field
                    const userObj = response.data.email;
                    const userData = {
                        email: userObj.email,
                        username: userObj.username || userObj.email.split('@')[0],
                        phone: userObj.phone || 'Member'
                    };
                    localStorage.setItem("userData", JSON.stringify(userData));
                    window.location.href = "/";
                } else {
                    Swal.fire({ title: "Login Failed", text: response.data.msg, icon: "error" });
                }
            } catch (error) {
                Swal.fire({ title: "Error", text: "Something went wrong. Try again later.", icon: "error" });
            }
        }
    };

    const handleSignupSubmit = async (e) => {
        e.preventDefault();
        if (validateForm()) {
            try {
                const response = await axios.post(`${API_BASE_URL}/signup`, formData);
                Swal.fire({ title: "Success", text: response.data.msg || "Account created!", icon: "success" });
                setCurrentView("login");
            } catch (error) {
                Swal.fire({ title: "Error", text: error.response?.data?.msg || "Signup failed.", icon: "error" });
            }
        }
    };

    const handleForgotSubmit = (e) => {
        e.preventDefault();
        if (validateForgotForm()) {
            axios.put(`${API_BASE_URL}/forgot`, { formDataF })
                .then((res) => {
                    Swal.fire({ title: "Success", text: res.data.msg, icon: "success" });
                    setCurrentView('login');
                })
                .catch(() => Swal.fire({ title: "Error", text: "Process failed.", icon: "error" }));
        }
    };

    return (
        <div className="min-h-screen py-24 flex items-center justify-center bg-slate-50 relative overflow-hidden px-6">
            {/* Animated Background Elements */}
            <motion.div 
                animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                transition={{ duration: 20, repeat: Infinity }}
                className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-200/50 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2"
            />
            <motion.div 
                animate={{ scale: [1, 1.3, 1], rotate: [0, -90, 0] }}
                transition={{ duration: 25, repeat: Infinity, delay: 2 }}
                className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-200/50 blur-[150px] rounded-full -translate-x-1/2 translate-y-1/2"
            />

            <motion.div 
                layout
                className="max-w-[450px] w-full glass border-white/60 p-8 md:p-10 rounded-[3rem] shadow-2xl relative z-10"
            >
                <AnimatePresence mode='wait'>
                    {currentView === 'login' && (
                        <motion.div
                            key="login"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <div className="text-center">
                                <h1 className="text-4xl font-black text-slate-900 mb-2">Welcome Back</h1>
                                <p className="text-slate-500 font-medium">To AgroTech AI family</p>
                            </div>

                            <form onSubmit={handleLoginSubmit} className="space-y-4">
                                <InputField 
                                    icon={BiEnvelope} type="email" placeholder="Email Address" 
                                    value={formDataL.email} onChange={(e) => setFormDataL({ ...formDataL, email: e.target.value })}
                                    error={errors.email}
                                />
                                <InputField 
                                    icon={BiLockAlt} type="password" placeholder="Password" 
                                    value={formDataL.password} onChange={(e) => setFormDataL({ ...formDataL, password: e.target.value })}
                                    error={errors.password}
                                />
                                <div className="text-right">
                                    <button type="button" onClick={() => setCurrentView('forgot')} className="text-sm font-bold text-green-600 hover:text-green-700">Forgot Password?</button>
                                </div>
                                <motion.button 
                                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                                    className="w-full py-4 bg-green-600 text-white font-black rounded-2xl shadow-lg shadow-green-100 hover:bg-green-700 transition-all"
                                >
                                    Sign In
                                </motion.button>
                            </form>

                            <p className="text-center text-slate-500 font-medium">
                                Don't have an account? <button onClick={() => setCurrentView('signup')} className="text-green-600 font-bold hover:underline">Sign Up</button>
                            </p>
                        </motion.div>
                    )}

                    {currentView === 'signup' && (
                        <motion.div
                            key="signup"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <div className="text-center">
                                <h1 className="text-4xl font-black text-slate-900 mb-2">Join Us</h1>
                                <p className="text-slate-500 font-medium">Start your smart farming journey</p>
                            </div>

                            <form onSubmit={handleSignupSubmit} className="space-y-4">
                                <InputField 
                                    icon={BiUser} type="text" placeholder="Full Name" 
                                    value={formData.username} onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                    error={errors.username}
                                />
                                <InputField 
                                    icon={BiEnvelope} type="email" placeholder="Email Address" 
                                    value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    error={errors.email}
                                />
                                <InputField 
                                    icon={BiPhone} type="text" placeholder="Phone Number" 
                                    value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    error={errors.phone}
                                />
                                <InputField 
                                    icon={BiLockAlt} type="password" placeholder="Create Password" 
                                    value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    error={errors.password}
                                />
                                <motion.button 
                                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                                    className="w-full py-4 bg-green-600 text-white font-black rounded-2xl shadow-lg shadow-green-100 hover:bg-green-700 transition-all mt-4"
                                >
                                    Create Account
                                </motion.button>
                            </form>

                            <p className="text-center text-slate-500 font-medium pt-2">
                                Already a member? <button onClick={() => setCurrentView('login')} className="text-green-600 font-bold hover:underline">Log In</button>
                            </p>
                        </motion.div>
                    )}

                    {currentView === 'forgot' && (
                        <motion.div
                            key="forgot"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <button onClick={() => setCurrentView('login')} className="flex items-center gap-2 text-slate-500 font-bold hover:text-green-600 transition-colors">
                                <BiArrowBack /> Back to Login
                            </button>
                            <div>
                                <h1 className="text-3xl font-black text-slate-900 mb-2">Reset Password</h1>
                                <p className="text-slate-500 font-medium text-sm">Update your account credentials</p>
                            </div>

                            <form onSubmit={handleForgotSubmit} className="space-y-4">
                                <InputField 
                                    icon={BiEnvelope} type="email" placeholder="Verification Email" 
                                    value={formDataF.email} onChange={(e) => setFormdataF({ ...formDataF, email: e.target.value })}
                                    error={errors.email}
                                />
                                <InputField 
                                    icon={BiLockAlt} type="password" placeholder="New Password" 
                                    value={formDataF.password} onChange={(e) => setFormdataF({ ...formDataF, password: e.target.value })}
                                    error={errors.password}
                                />
                                <InputField 
                                    icon={BiLockAlt} type="password" placeholder="Confirm Password" 
                                    value={formDataF.confirmpassword} onChange={(e) => setFormdataF({ ...formDataF, confirmpassword: e.target.value })}
                                    error={errors.confirmpassword}
                                />
                                <motion.button 
                                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                                    className="w-full py-4 bg-green-600 text-white font-black rounded-2xl shadow-lg shadow-green-100 hover:bg-green-700 transition-all mt-4"
                                >
                                    Update Password
                                </motion.button>
                            </form>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}

export default SignIn;
