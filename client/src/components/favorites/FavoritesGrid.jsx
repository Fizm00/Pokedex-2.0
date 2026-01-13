import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';

const FavoritesGrid = ({ favorites, removeFavorite }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <AnimatePresence>
                {favorites.map((fav) => (
                    <motion.div
                        key={fav._id}
                        layout
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                        className="glass-panel p-6 rounded-2xl relative group"
                    >
                        <button
                            onClick={() => removeFavorite(fav.pokemonId)}
                            className="absolute top-4 right-4 p-2 bg-red-500/20 text-red-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white"
                        >
                            <Trash2 size={16} />
                        </button>

                        <Link to={`/pokemon/${fav.name}`}>
                            <div className="flex justify-center mb-4">
                                <img src={fav.image} alt={fav.name} className="w-32 h-32 object-contain drop-shadow-lg" />
                            </div>
                            <h3 className="text-xl font-bold capitalize text-center mb-2">{fav.name}</h3>
                            <div className="flex justify-center gap-2">
                                {fav.types.map(t => (
                                    <span key={t} className="px-2 py-1 text-xs bg-white/10 rounded-full capitalize">{t}</span>
                                ))}
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default FavoritesGrid;
