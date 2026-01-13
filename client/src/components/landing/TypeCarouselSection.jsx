import React from 'react';
import { motion } from 'framer-motion';

const TypeCarouselSection = () => {
    const types = [
        { name: 'fire', color: 'from-orange-500 to-red-600', icon: '🔥' },
        { name: 'water', color: 'from-blue-500 to-cyan-600', icon: '💧' },
        { name: 'grass', color: 'from-green-500 to-emerald-600', icon: '🌿' },
        { name: 'electric', color: 'from-yellow-400 to-orange-500', icon: '⚡' },
        { name: 'psychic', color: 'from-pink-500 to-purple-600', icon: '🔮' },
        { name: 'dragon', color: 'from-indigo-500 to-purple-700', icon: '🐉' },
        { name: 'ice', color: 'from-cyan-300 to-blue-500', icon: '❄️' },
        { name: 'ghost', color: 'from-purple-700 to-indigo-900', icon: '👻' },
    ];

    return (
        <section className="py-20 overflow-hidden">
            <div className="container mx-auto px-6 mb-10">
                <h2 className="text-3xl font-bold">Elemental Types</h2>
            </div>
            <motion.div
                className="flex gap-6 px-6 cursor-grab active:cursor-grabbing"
                drag="x"
                dragConstraints={{ right: 0, left: -1000 }}
            >
                {types.map((type, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ scale: 1.05 }}
                        className={`min-w-[200px] h-32 rounded-2xl bg-linear-to-br ${type.color} p-6 flex flex-col justify-between shadow-lg relative overflow-hidden`}
                    >
                        <span className="text-4xl">{type.icon}</span>
                        <span className="text-xl font-bold capitalize">{type.name}</span>
                        <div className="absolute top-0 right-0 w-20 h-20 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10"></div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default TypeCarouselSection;
