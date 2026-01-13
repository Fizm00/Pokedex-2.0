import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Save, X, Edit3 } from 'lucide-react';

const ProfileForm = ({ isEditing, setIsEditing, formData, handleChange, handleSubmit, loading, message }) => {
    return (
        <div className="glass-panel p-8 rounded-3xl border border-white/10 bg-neutral-900/50 backdrop-blur-xl min-h-[400px]">
            <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-bold">Personal Information</h3>
                <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/5"
                >
                    {isEditing ? <X size={20} className="text-red-400" /> : <Edit3 size={20} className="text-cyan-400" />}
                </button>
            </div>

            {message && (
                <div className={`mb-6 p-4 rounded-xl text-sm font-medium ${message.includes('success') ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                    {message}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <label className="text-sm text-neutral-400 ml-1">Full Name</label>
                    <div className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${isEditing ? 'bg-black/30 border-cyan-500/50' : 'bg-white/5 border-transparent'}`}>
                        <User className="text-neutral-500" />
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            disabled={!isEditing}
                            className="bg-transparent w-full text-white focus:outline-none"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm text-neutral-400 ml-1">Email Address</label>
                    <div className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${isEditing ? 'bg-black/30 border-cyan-500/50' : 'bg-white/5 border-transparent'}`}>
                        <Mail className="text-neutral-500" />
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            disabled={!isEditing}
                            className="bg-transparent w-full text-white focus:outline-none"
                        />
                    </div>
                </div>

                {isEditing && (
                    <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 mt-8 bg-linear-to-r from-cyan-600 to-blue-600 rounded-xl font-bold text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all flex items-center justify-center gap-2"
                    >
                        {loading ? 'Saving...' : <><Save size={20} /> Save Changes</>}
                    </motion.button>
                )}
            </form>
        </div>
    );
};

export default ProfileForm;
