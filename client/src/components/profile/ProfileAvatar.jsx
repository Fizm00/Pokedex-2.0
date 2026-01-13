import React from 'react';
import { Shield, Calendar } from 'lucide-react';

const ProfileAvatar = ({ user }) => {
    return (
        <div className="glass-panel p-8 rounded-3xl flex flex-col items-center text-center border border-white/10 bg-neutral-900/50 backdrop-blur-xl">
            <div className="w-32 h-32 rounded-full bg-linear-to-br from-cyan-400 to-purple-500 p-1 mb-6 shadow-2xl shadow-cyan-500/20">
                <div className="w-full h-full rounded-full bg-neutral-900 flex items-center justify-center overflow-hidden">
                    <span className="text-4xl font-bold text-white tracking-widest">{user?.name?.substring(0, 2).toUpperCase()}</span>
                </div>
            </div>
            <h2 className="text-2xl font-bold text-white mb-1">{user?.name}</h2>
            <p className="text-neutral-400 text-sm mb-6">Trainer</p>

            <div className="w-full space-y-3">
                <div className="p-3 bg-white/5 rounded-xl flex items-center gap-3">
                    <Shield size={18} className="text-cyan-400" />
                    <div className="text-left">
                        <div className="text-xs text-neutral-500 uppercase">Role</div>
                        <div className="text-sm font-medium">User</div>
                    </div>
                </div>
                <div className="p-3 bg-white/5 rounded-xl flex items-center gap-3">
                    <Calendar size={18} className="text-purple-400" />
                    <div className="text-left">
                        <div className="text-xs text-neutral-500 uppercase">Joined</div>
                        <div className="text-sm font-medium">Dec 2025</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileAvatar;
