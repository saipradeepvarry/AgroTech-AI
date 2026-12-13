import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaCalendarPlus, 
  FaBell, 
  FaTrash, 
  FaHistory, 
  FaEnvelope, 
  FaSeedling,
  FaCheckCircle
} from "react-icons/fa";
import { format, parseISO, isAfter } from 'date-fns';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const UnifiedTaskReminder = () => {
    const [tasks, setTasks] = useState(() => {
        try {
            const savedTasks = localStorage.getItem('agroTasks');
            return savedTasks ? JSON.parse(savedTasks) : [];
        } catch (e) {
            console.error("Failed to parse tasks:", e);
            return [];
        }
    });
    const [history, setHistory] = useState(() => {
        try {
            const savedHistory = localStorage.getItem('agroTaskHistory');
            return savedHistory ? JSON.parse(savedHistory) : [];
        } catch (e) {
            console.error("Failed to parse history:", e);
            return [];
        }
    });
    const [showForm, setShowForm] = useState(false);
    const [showHistory, setShowHistory] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [task, setTask] = useState({
        title: '',
        date: '',
        time: '',
        to: '',
        notes: '',
        type: 'General'
    });

    useEffect(() => {
        localStorage.setItem('agroTasks', JSON.stringify(tasks));
    }, [tasks]);

    useEffect(() => {
        localStorage.setItem('agroTaskHistory', JSON.stringify(history));
    }, [history]);

    useEffect(() => {
        if ('Notification' in window && Notification.permission !== 'granted') {
            Notification.requestPermission();
        }
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setTask(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!task.title || !task.date || !task.time) {
            toast.error("Please fill in the required fields!");
            return;
        }

        const newTask = {
            ...task,
            id: editingId || Date.now(),
            completed: false
        };

        if (editingId) {
            setTasks(prev => prev.map(t => t.id === editingId ? newTask : t));
            toast.success("Task updated!");
        } else {
            setTasks(prev => [...prev, newTask]);
            toast.success("Task scheduled!");
            if (task.to) await sendEmail(newTask, 'scheduled');
        }

        resetForm();
        scheduleLocalNotification(newTask);
    };

    const resetForm = () => {
        setTask({ title: '', date: '', time: '', to: '', notes: '', type: 'General' });
        setShowForm(false);
        setEditingId(null);
    };

    const scheduleLocalNotification = (task) => {
        const taskTime = new Date(`${task.date}T${task.time}`).getTime();
        const now = new Date().getTime();
        const diff = taskTime - now;

        if (diff > 0) {
            setTimeout(() => {
                if (Notification.permission === 'granted') {
                    new Notification("AgroTech Reminder", {
                        body: `Time for: ${task.title}`,
                        icon: "/favicon2.png"
                    });
                }
                toast.info(`Reminder: ${task.title}`);
                if (task.to) sendEmail(task, 'reminder');
            }, diff);
        }
    };

    const sendEmail = async (task, action) => {
        try {
            const apiBaseUrl = (import.meta.env.VITE_BACKEND_BASE_URL || "").replace(/\/+$/, "");
            await axios.post(`${apiBaseUrl}/api/send-email`, {
                to: task.to,
                subject: `AgroTech: Task ${action}`,
                body: `Task: ${task.title}\nTime: ${task.date} at ${task.time}\nNotes: ${task.notes}`
            });
        } catch (err) {
            console.error("Email error:", err);
        }
    };

    const deleteTask = (id) => {
        const taskToDelete = tasks.find(t => t.id === id);
        if (taskToDelete) {
            setHistory(prev => [taskToDelete, ...prev].slice(0, 20));
            setTasks(prev => prev.filter(t => t.id !== id));
            toast.info("Task moved to history");
        }
    };

    const editTask = (t) => {
        setTask(t);
        setEditingId(t.id);
        setShowForm(true);
    };

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
            <div className="max-w-4xl mx-auto">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl font-bold text-green-800 mb-4 flex items-center justify-center gap-3">
                        <FaSeedling className="text-green-600" /> Smart Task Planner
                    </h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Never miss a critical farming task. Schedule irrigation, fertilization, or harvesting with automated reminders and email notifications.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Panel: Stats & Controls */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white/70 backdrop-blur-xl border border-white/20 p-6 rounded-3xl shadow-xl">
                            <h3 className="text-lg font-bold text-gray-800 mb-4">Summary</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-500">Pending Tasks</span>
                                    <span className="font-bold text-green-600">{tasks.length}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-500">Completed Today</span>
                                    <span className="font-bold text-blue-600">0</span>
                                </div>
                            </div>
                            <button 
                                onClick={() => setShowForm(true)}
                                className="w-full mt-6 py-3 bg-green-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-green-700 transition-all shadow-lg shadow-green-200"
                            >
                                <FaCalendarPlus /> New Task
                            </button>
                            <button 
                                onClick={() => setShowHistory(true)}
                                className="w-full mt-3 py-3 border-2 border-green-100 text-green-600 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-green-50 transition-all"
                            >
                                <FaHistory /> View History
                            </button>
                        </div>
                    </div>

                    {/* Right Panel: Task List */}
                    <div className="lg:col-span-2 space-y-4">
                        <AnimatePresence>
                            {tasks.length === 0 ? (
                                <motion.div 
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="bg-white/50 backdrop-blur-md p-12 rounded-3xl border border-dashed border-gray-300 text-center"
                                >
                                    <p className="text-gray-500">No tasks scheduled. Start by adding one!</p>
                                </motion.div>
                            ) : (
                                tasks.map((t) => (
                                    <motion.div 
                                        key={t.id}
                                        layout
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="bg-white/80 backdrop-blur-md p-5 rounded-2xl border border-white/40 shadow-sm flex items-center justify-between group hover:shadow-md transition-all"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                                <FaBell className={isAfter(new Date(), new Date(`${t.date}T${t.time}`)) ? "text-gray-400" : "animate-pulse"} />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-gray-800">{t.title}</h4>
                                                <p className="text-xs text-gray-500">
                                                    {(() => {
                                                        try {
                                                            return format(parseISO(t.date), 'MMM do');
                                                        } catch (e) {
                                                            return t.date;
                                                        }
                                                    })()} @ {t.time} • <span className="text-green-600">{t.type}</span>
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                            <button onClick={() => editTask(t)} className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg"><FaCalendarPlus /></button>
                                            <button onClick={() => deleteTask(t.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><FaTrash /></button>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* Modal Components (Form & History) */}
            <AnimatePresence>
                {showForm && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                            onClick={resetForm}
                        />
                        <motion.div 
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl"
                        >
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">{editingId ? 'Edit Task' : 'Schedule New Task'}</h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="text-xs font-bold text-gray-400 uppercase ml-1">Task Title</label>
                                    <input 
                                        type="text" name="title" value={task.title} onChange={handleChange}
                                        className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                                        placeholder="e.g. Water Paddy Fields" required
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-xs font-bold text-gray-400 uppercase ml-1">Date</label>
                                        <input 
                                            type="date" name="date" value={task.date} onChange={handleChange}
                                            className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="text-xs font-bold text-gray-400 uppercase ml-1">Time</label>
                                        <input 
                                            type="time" name="time" value={task.time} onChange={handleChange}
                                            className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                                            required
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-gray-400 uppercase ml-1">Email Notification (Optional)</label>
                                    <input 
                                        type="email" name="to" value={task.to} onChange={handleChange}
                                        className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                                        placeholder="Receive email reminder"
                                    />
                                </div>
                                <button className="w-full py-4 bg-green-600 text-white rounded-xl font-bold shadow-lg shadow-green-100 hover:bg-green-700 transition-all">
                                    {editingId ? 'Save Changes' : 'Confirm Schedule'}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}

                {showHistory && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                            onClick={() => setShowHistory(false)}
                        />
                        <motion.div 
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 50, opacity: 0 }}
                            className="relative bg-white rounded-3xl p-8 w-full max-w-lg shadow-2xl maxHeight-[80vh] overflow-y-auto"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold text-gray-800">Task History</h2>
                                <button onClick={() => setHistory([])} className="text-xs text-red-500 font-bold hover:underline">Clear All</button>
                            </div>
                            <div className="space-y-3">
                                {history.length === 0 ? (
                                    <p className="text-gray-400 text-center py-8">No history yet.</p>
                                ) : (
                                    history.map((h, i) => (
                                        <div key={i} className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex justify-between items-center">
                                            <div>
                                                <p className="font-bold text-gray-700">{h.title}</p>
                                                <p className="text-xs text-gray-400">{h.date} @ {h.time}</p>
                                            </div>
                                            <FaCheckCircle className="text-green-400" />
                                        </div>
                                    ))
                                )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <ToastContainer />
        </div>
    );
};

export default UnifiedTaskReminder;
