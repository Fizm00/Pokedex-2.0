import React from 'react';
import { motion } from 'framer-motion';
import usePokemonPreview from '../../hooks/usePokemonPreview';

const MiniPokedexPreview = () => {
    const { pokemon, getTypeColor } = usePokemonPreview();

    return (
        <section className="py-24 px-4 bg-neutral-950/50">
            <div className="container mx-auto text-center mb-12">
                <h2 className="text-4xl font-bold mb-4">Latest Discoveries</h2>
                <p className="text-neutral-500">A sneak peek into the database.</p>
            </div>
            <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
                {pokemon.map((p, i) => (
                    <motion.div
                        key={p.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ y: -5 }}
                        className={`p-4 rounded-2xl border ${getTypeColor(p.types[0].type.name)} backdrop-blur-sm flex flex-col items-center group cursor-pointer`}
                    >
                        <div className="w-full flex justify-end text-xs font-mono opacity-50">#{String(p.id).padStart(3, '0')}</div>
                        <img
                            src={p.sprites.other['official-artwork'].front_default}
                            alt={p.name}
                            className="w-32 h-32 object-contain drop-shadow-lg group-hover:scale-110 transition-transform"
                        />
                        <h3 className="capitalize font-bold mt-2">{p.name}</h3>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default MiniPokedexPreview;
