import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const LegendarySpotlight = () => {
    return (
        <section className="py-32 relative overflow-hidden flex items-center justify-center bg-black">
            <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1534796636912-3b95b3ab5980?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center"></div>

            <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-red-500 font-bold tracking-widest uppercase mb-4 block">Legendary Event</span>
                    <h2 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
                        Rise from the <br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-gray-200 to-gray-500">Distortion World</span>
                    </h2>
                    <p className="text-neutral-400 text-lg mb-8 max-w-md">
                        Encounter Giratina, the Renegade Pokémon. Explore the depths of its power in our exclusive new raid events.
                    </p>
                    <Link to="/pokemon/giratina-altered" className="inline-block px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-full font-bold transition-all shadow-lg hover:shadow-red-900/50">
                        View Stats
                    </Link>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    <div className="absolute inset-0 bg-red-600/20 blur-[100px] rounded-full"></div>
                    <motion.img
                        src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/487.png"
                        alt="Giratina"
                        animate={{ y: [0, -30, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="w-full max-w-[500px] mx-auto relative z-10 drop-shadow-[0_20px_50px_rgba(220,38,38,0.5)]"
                    />
                </motion.div>
            </div>
        </section>
    );
};

export default LegendarySpotlight;
