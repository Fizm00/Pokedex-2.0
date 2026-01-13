import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Heart, LogIn, LogOut, Zap, User } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-neutral-900/90 border-b border-neutral-800 backdrop-blur-md">
            <div className="w-full px-8 py-4 flex justify-between items-center">
                <Link to="/" className="text-2xl font-black tracking-tighter flex items-center gap-2 group">
                    <span className="text-yellow-400 group-hover:rotate-12 transition-transform">
                        <Zap fill="currentColor" />
                    </span>
                    <span className="text-white">NeoDex</span>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    <Link to="/pokedex" className="text-sm font-bold uppercase tracking-widest text-neutral-400 hover:text-white transition-colors">Pokedex</Link>
                    <Link to="/compare" className="text-sm font-bold uppercase tracking-widest text-neutral-400 hover:text-white transition-colors">Compare</Link>

                    {user && (
                        <Link to="/favorites" className="text-sm font-bold uppercase tracking-widest text-neutral-400 hover:text-white transition-colors flex items-center gap-2">
                            Favorites
                        </Link>
                    )}

                    <div className="w-px h-6 bg-neutral-700"></div>

                    {user ? (
                        <>
                            <Link to="/profile" className="flex items-center gap-2 px-5 py-2 rounded-full bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 transition-all font-bold text-sm text-white">
                                <User size={16} /> Profile
                            </Link>
                            <button onClick={handleLogout} className="flex items-center gap-2 px-5 py-2 rounded-full bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-500 transition-all font-bold text-sm">
                                <LogOut size={16} /> Logout
                            </button>
                        </>
                    ) : (
                        <Link to="/auth" className="flex items-center gap-2 px-6 py-2 rounded-full bg-white text-black hover:bg-neutral-200 transition-all font-bold text-sm">
                            <LogIn size={16} /> Login
                        </Link>
                    )}
                </div>

                <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-neutral-900 border-b border-neutral-800 md:hidden overflow-hidden"
                    >
                        <div className="flex flex-col p-6 gap-4">
                            <Link to="/pokedex" onClick={() => setIsOpen(false)} className="text-lg font-bold text-neutral-400 hover:text-white">Pokedex</Link>
                            {user && <Link to="/favorites" onClick={() => setIsOpen(false)} className="text-lg font-bold text-neutral-400 hover:text-white">Favorites</Link>}
                            <div className="h-px bg-neutral-800 my-2"></div>
                            {user ? (
                                <>
                                    <Link to="/profile" onClick={() => setIsOpen(false)} className="text-lg font-bold text-neutral-400 hover:text-white">Profile</Link>
                                    <button onClick={() => { handleLogout(); setIsOpen(false); }} className="text-left text-lg font-bold text-red-500">Logout</button>
                                </>
                            ) : (
                                <Link to="/auth" onClick={() => setIsOpen(false)} className="text-lg font-bold text-white">Login / Sign Up</Link>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
