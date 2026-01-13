import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Lock, ArrowRight, ArrowLeft, Loader2, AlertCircle, Eye, EyeOff } from 'lucide-react';
import useAuthForm from '../hooks/useAuthForm';
import AuthVisuals from '../components/auth/AuthVisuals';

const AuthPage = () => {
    const {
        isLogin,
        showPassword,
        formData,
        error,
        isLoading,
        handleChange,
        handleSubmit,
        toggleMode,
        togglePasswordVisibility
    } = useAuthForm();

    return (
        <div className="h-screen w-full bg-[#050505] flex overflow-hidden relative selection:bg-cyan-500/30">
            <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 relative z-10 bg-black/80 backdrop-blur-xl border-r border-white/5">

                <div className="absolute inset-0 lg:hidden overflow-hidden -z-10">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                        className="absolute top-[-50%] right-[-50%] w-[200%] h-[200%] bg-[conic-gradient(from_0deg,transparent_0deg,rgba(6,182,212,0.1)_360deg)] opacity-30"
                    />
                </div>

                <div className="w-full max-w-sm relative">
                    <div className="absolute -top-20 -left-20 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
                    <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

                    <div className="mb-10 text-center lg:text-left relative z-10">
                        <Link to="/" className="inline-flex items-center gap-2 text-neutral-400 hover:text-white transition-colors mb-8 group">
                            <div className="p-2 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
                                <ArrowLeft size={20} />
                            </div>
                            <span className="font-semibold">Back to Home</span>
                        </Link>

                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3 text-white">
                            {isLogin ? 'Welcome Back' : 'Join the Elite'}
                        </h1>
                        <p className="text-neutral-400 text-base">
                            {isLogin
                                ? 'Sync your Pokedex and manage your team.'
                                : 'Start your journey to become a Master.'}
                        </p>
                    </div>

                    <motion.div
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-6"
                    >
                        <form onSubmit={handleSubmit} className="space-y-5">
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 flex items-center gap-3 text-sm font-medium"
                                >
                                    <AlertCircle size={16} />
                                    {error}
                                </motion.div>
                            )}

                            {!isLogin && (
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider ml-1">Trainer Name</label>
                                    <div className="relative group">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-600 group-focus-within:text-cyan-400 transition-colors" size={20} />
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-neutral-600 focus:outline-none focus:border-cyan-500 focus:bg-white/10 transition-all shadow-inner"
                                            placeholder="Ash Ketchum"
                                        />
                                    </div>
                                </div>
                            )}

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider ml-1">Email Address</label>
                                <div className="relative group">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-600 group-focus-within:text-cyan-400 transition-colors" size={20} />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-neutral-600 focus:outline-none focus:border-cyan-500 focus:bg-white/10 transition-all shadow-inner"
                                        placeholder="ash@pallet.town"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider ml-1">Password</label>
                                <div className="relative group">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-600 group-focus-within:text-cyan-400 transition-colors" size={20} />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-12 text-white placeholder-neutral-600 focus:outline-none focus:border-cyan-500 focus:bg-white/10 transition-all shadow-inner"
                                        placeholder="••••••••"
                                    />
                                    <button
                                        type="button"
                                        onClick={togglePasswordVisibility}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                                {!isLogin && (
                                    <p className="text-[10px] text-neutral-500 ml-1">
                                        Min. 6 chars, 1 uppercase letter.
                                    </p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full py-4 bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-xl font-bold text-base shadow-lg shadow-cyan-900/20 hover:shadow-cyan-500/30 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-8 border border-white/10"
                            >
                                {isLoading ? <Loader2 className="animate-spin" size={20} /> : (
                                    <>
                                        {isLogin ? 'Sign In' : 'Create Account'}
                                        <ArrowRight size={20} />
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="mt-8 text-center pt-8 border-t border-white/5">
                            <p className="text-neutral-500 text-sm">
                                {isLogin ? "New to NeoDex?" : "Already valid?"}
                                <button
                                    onClick={toggleMode}
                                    className="ml-2 text-cyan-400 hover:text-cyan-300 font-bold transition-colors"
                                >
                                    {isLogin ? 'Register Now' : 'Sign In'}
                                </button>
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
            <AuthVisuals />
        </div>
    );
};

export default AuthPage;

