import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const PokemonCard = ({ data, innerRef }) => {
    const typeColors = {
        fire: 'from-orange-500/80 to-red-600/80',
        grass: 'from-green-500/80 to-emerald-600/80',
        water: 'from-blue-500/80 to-cyan-600/80',
        electric: 'from-yellow-400/80 to-orange-500/80',
        psychic: 'from-pink-500/80 to-purple-600/80',
        ghost: 'from-purple-700/80 to-indigo-900/80',
        ice: 'from-cyan-300/80 to-blue-500/80',
        dragon: 'from-indigo-500/80 to-purple-700/80',
        dark: 'from-gray-800/80 to-black/80',
        fairy: 'from-pink-300/80 to-rose-400/80',
        normal: 'from-gray-400/80 to-gray-600/80',
        fighting: 'from-orange-700/80 to-red-800/80',
        flying: 'from-sky-300/80 to-blue-400/80',
        poison: 'from-purple-500/80 to-purple-800/80',
        ground: 'from-yellow-700/80 to-orange-800/80',
        rock: 'from-yellow-800/80 to-stone-700/80',
        bug: 'from-lime-500/80 to-green-700/80',
        steel: 'from-slate-400/80 to-slate-600/80',
    };

    const mainType = data.types[0].type.name;
    const gradient = typeColors[mainType] || 'from-gray-700/80 to-gray-900/80';

    return (
        <div ref={innerRef}>
            <Link to={`/pokemon/${data.name}`} className="block h-full">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -10, scale: 1.02 }}
                    className={`relative rounded-4xl p-6 cursor-pointer overflow-hidden transition-all duration-500 bg-linear-to-br ${gradient} group border border-white/10 shadow-lg hover:shadow-2xl backdrop-blur-sm`}
                >
                    <div className="absolute -right-10 -bottom-10 opacity-20 text-9xl font-black text-black rotate-12 select-none pointer-events-none">
                        #{data.id}
                    </div>

                    <div className="relative z-10 flex flex-col h-full justify-between">
                        <div>
                            <h3 className="text-3xl font-bold capitalize mb-3 drop-shadow-md text-white">{data.name}</h3>
                            <div className="flex flex-col gap-2 items-start">
                                {data.types.map(t => (
                                    <span key={t.type.name} className="px-4 py-1.5 text-sm font-bold rounded-full bg-white/20 backdrop-blur-md capitalize border border-white/10 shadow-sm flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full bg-white`}></div>
                                        {t.type.name}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="flex justify-center mt-4">
                            <img
                                src={data.sprites.other['official-artwork'].front_default || data.sprites.front_default}
                                alt={data.name}
                                className="w-48 h-48 object-contain drop-shadow-2xl group-hover:scale-110 group-hover:drop-shadow-[0_20px_20px_rgba(0,0,0,0.5)] transition-all duration-500"
                                loading="lazy"
                            />
                        </div>
                    </div>
                </motion.div>
            </Link>
        </div>
    );
};

export default PokemonCard;
