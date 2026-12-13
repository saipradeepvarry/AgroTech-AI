import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    FaUser, FaRobot, FaTimes, FaPaperPlane, 
    FaTrashAlt, FaLightbulb, FaSeedling, FaCloudSun, 
    FaBug, FaExclamationTriangle, FaLeaf, FaMicrochip 
} from 'react-icons/fa';
import { genAI } from "../utils/gemini";
import bgHero from '../assets/bgHero.png';

const ChatBot = () => {
    const [userPrompt, setUserPrompt] = useState('');
    const [chatHistory, setChatHistory] = useState([]);
    const chatHistoryRef = useRef(null);
    const [loading, setLoading] = useState(false);
    const [showLoadingModal, setShowLoadingModal] = useState(false);
    const [firstMessageSent, setFirstMessageSent] = useState(false);

    const suggestions = [
        { text: "What is AgroTech AI?", icon: <FaSeedling /> },
        { text: "Best crops for clay soil?", icon: <FaLeaf /> },
        { text: "How to treat leaf rust?", icon: <FaBug /> },
        { text: "Smart irrigation tips?", icon: <FaCloudSun /> },
        { text: "AI in pest management?", icon: <FaMicrochip /> },
        { text: "Soil testing steps?", icon: <FaExclamationTriangle /> },
    ];

    const loadChatHistory = () => {
        const savedChatHistory = localStorage.getItem('chatHistory');
        if (savedChatHistory) setChatHistory(JSON.parse(savedChatHistory));
    };

    const saveChatHistory = (history) => {
        localStorage.setItem('chatHistory', JSON.stringify(history));
    };

    const clearHistory = () => {
        setChatHistory([]);
        localStorage.removeItem('chatHistory');
    };

    const sendMessage = async (prompt) => {
        const messageToSend = prompt || userPrompt.trim();
        if (messageToSend === '') return;

        setLoading(true);
        const updatedHistory = [...chatHistory, { role: 'user', content: messageToSend }];
        setChatHistory(updatedHistory);
        saveChatHistory(updatedHistory);

        if (!firstMessageSent) {
            setShowLoadingModal(true);
            setFirstMessageSent(true);
        }

        try {
            const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });
            const promptContext = `You are an expert AgroTech AI assistant. Provide professional, detailed agricultural advice. Question: ${messageToSend}`;
            
            const result = await model.generateContent(promptContext);
            const responseText = result.response.text();

            if (responseText) {
                const formattedResponse = responseText
                    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-green-700">$1</strong>')
                    .replace(/\n\n/g, '<br/><br/>')
                    .replace(/\n\*\s/g, '<br/>• ');

                const finalHistory = [...updatedHistory, { role: 'assistant', content: formattedResponse }];
                setChatHistory(finalHistory);
                saveChatHistory(finalHistory);
            }
        } catch (error) {
            console.error('ChatBot Error:', error);
            const errorMsg = "Connectivity broken. Please check your network.";
            setChatHistory([...updatedHistory, { role: 'assistant', content: errorMsg }]);
        }

        setLoading(false);
        setUserPrompt('');
    };

    useEffect(() => {
        if (chatHistoryRef.current) {
            chatHistoryRef.current.scrollTop = chatHistoryRef.current.scrollHeight;
        }
    }, [chatHistory, loading]);

    useEffect(() => { loadChatHistory(); }, []);

    return (
        <div className="min-h-screen pt-32 pb-16 px-4 relative overflow-hidden flex flex-col items-center"
             style={{ backgroundImage: `url(${bgHero})`, backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
            
            <div className="absolute top-0 left-0 w-full h-full bg-white/40 backdrop-blur-[2px] pointer-events-none" />

            <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-8 relative z-10 h-[80vh]">
                
                {/* Side Panel - Suggestions */}
                <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:w-84 flex flex-col gap-4"
                >
                    <div className="bg-white/80 backdrop-blur-2xl p-8 rounded-[3rem] border border-white shadow-xl flex-1">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-10 h-10 bg-green-100 text-green-700 rounded-xl flex items-center justify-center shadow-sm">
                                <FaLightbulb />
                            </div>
                            <h2 className="text-xl font-black text-slate-800 tracking-tight">Expert Guides</h2>
                        </div>
                        <div className="space-y-3">
                            {suggestions.map((item, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => sendMessage(item.text)}
                                    className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 text-left text-sm font-bold text-slate-600 hover:bg-green-600 hover:text-white hover:border-green-500 transition-all group flex items-center gap-4 shadow-sm"
                                >
                                    <span className="text-green-600 group-hover:text-white transition-colors">
                                        {item.icon}
                                    </span>
                                    {item.text}
                                </button>
                            ))}
                        </div>
                    </div>
                    
                    <button 
                        onClick={clearHistory}
                        className="p-5 rounded-[2rem] bg-orange-50 border border-orange-100 text-orange-600 font-black text-xs uppercase tracking-widest hover:bg-orange-600 hover:text-white transition-all flex items-center justify-center gap-2 shadow-sm"
                    >
                        <FaTrashAlt /> Reset Conversation
                    </button>
                </motion.div>

                {/* Main Chat Interface */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex-1 bg-white/70 backdrop-blur-2xl rounded-[4rem] border border-white flex flex-col overflow-hidden shadow-2xl"
                >
                    {/* Header */}
                    <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-white/40">
                        <div className="flex items-center gap-5">
                            <div className="relative">
                                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-[1.5rem] flex items-center justify-center text-white text-3xl shadow-lg ring-4 ring-green-50">
                                    <FaRobot />
                                </div>
                                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-4 border-white animate-pulse" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-none mb-1">AgroTech AI</h3>
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                                    <p className="text-emerald-600 text-[10px] font-black uppercase tracking-[0.2em]">Neural Link Engaged</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Chat Area */}
                    <div 
                        ref={chatHistoryRef}
                        className="flex-1 overflow-y-auto p-10 space-y-8 scrollbar-hide bg-gradient-to-b from-white/20 to-transparent"
                    >
                        {chatHistory.length === 0 && (
                            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 opacity-40">
                                <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center text-green-600 mb-2">
                                    <FaSeedling size={48} />
                                </div>
                                <h4 className="text-3xl font-black text-slate-900 tracking-tight">How can I help you grow today?</h4>
                                <p className="text-slate-600 font-medium max-w-sm mx-auto">Ask me anything about crop rotations, soil health, or advanced agricultural tech.</p>
                            </div>
                        )}
                        
                        <AnimatePresence>
                            {chatHistory.map((m, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 15, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`max-w-[85%] flex items-start gap-4 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg shadow-sm ${
                                            m.role === 'user' ? 'bg-green-600 text-white' : 'bg-white border border-slate-100 text-green-600'
                                        }`}>
                                            {m.role === 'user' ? <FaUser /> : <FaRobot />}
                                        </div>
                                        <div className={`p-6 rounded-[2.5rem] text-base font-medium leading-relaxed shadow-sm ${
                                            m.role === 'user' 
                                            ? 'bg-green-600 text-white rounded-tr-none' 
                                            : 'bg-white border border-slate-50 text-slate-700 rounded-tl-none'
                                        }`}
                                        dangerouslySetInnerHTML={{ __html: m.content }}
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        
                        {loading && (
                            <motion.div 
                                initial={{ opacity: 0 }} 
                                animate={{ opacity: 1 }} 
                                className="flex justify-start gap-4 items-center pl-2"
                            >
                                <div className="w-10 h-10 bg-white border border-slate-100 rounded-xl flex items-center justify-center text-green-500 shadow-sm">
                                    <FaRobot />
                                </div>
                                <div className="flex gap-2 p-4 rounded-2xl bg-white/50">
                                    <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce [animation-duration:0.8s]" />
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce [animation-duration:0.8s] [animation-delay:0.2s]" />
                                    <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce [animation-duration:0.8s] [animation-delay:0.4s]" />
                                </div>
                            </motion.div>
                        )}
                    </div>

                    {/* Input Area */}
                    <div className="p-10 bg-white/40 border-t border-slate-100">
                        <div className="relative group">
                            <input
                                type="text"
                                value={userPrompt}
                                onChange={(e) => setUserPrompt(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                                placeholder="Message your agricultural assistant..."
                                className="w-full p-7 bg-white border-2 border-slate-100 rounded-[2.5rem] outline-none text-slate-800 font-bold placeholder:text-slate-400 focus:border-green-500 focus:shadow-xl transition-all pr-24 shadow-inner"
                            />
                            <button
                                onClick={() => sendMessage()}
                                disabled={loading || !userPrompt.trim()}
                                className="absolute right-5 top-1/2 -translate-y-1/2 w-14 h-14 bg-slate-900 text-white rounded-[1.25rem] flex items-center justify-center hover:bg-green-600 active:scale-90 transition-all disabled:opacity-30 shadow-xl"
                            >
                                <FaPaperPlane size={20} />
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Initialize Modal */}
            <AnimatePresence>
                {showLoadingModal && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 flex items-center justify-center bg-slate-900/10 backdrop-blur-xl z-[100] p-4"
                    >
                        <motion.div 
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="bg-white border-2 border-green-50 p-12 rounded-[4rem] max-w-sm w-full text-center relative shadow-2xl"
                        >
                            <button onClick={() => setShowLoadingModal(false)} className="absolute top-8 right-8 text-slate-400 hover:text-slate-900 transition-colors">
                                <FaTimes size={20} />
                            </button>
                            <div className="relative w-28 h-28 mx-auto mb-10">
                                <motion.div 
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0 border-4 border-green-50 border-t-green-600 rounded-full shadow-lg"
                                />
                                <div className="absolute inset-0 flex items-center justify-center text-green-600 text-4xl">
                                    <FaRobot />
                                </div>
                            </div>
                            <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Syncing Neural Link</h2>
                            <p className="text-slate-600 text-sm font-semibold leading-relaxed">
                                Curating crop datasets and soil intelligence. This may take up to <span className="text-green-600 font-extrabold">60 seconds</span> for the initial link.
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ChatBot;
;
