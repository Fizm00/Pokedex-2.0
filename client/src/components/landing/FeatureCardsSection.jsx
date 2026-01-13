import React from 'react';
import { motion } from 'framer-motion';
import { Activity, BarChart2, Layers, Shield } from 'lucide-react';

const FeatureCardsSection = () => {
    const features = [
        { icon: <Activity size={32} className="text-cyan-400" />, title: "Live Data", desc: "Real-time updates from the PokeAPI global network." },
        { icon: <BarChart2 size={32} className="text-purple-400" />, title: "Deep Stats", desc: "Visualize EV/IV potential with interactive radar charts." },
        { icon: <Layers size={32} className="text-pink-400" />, title: "Evolution Paths", desc: "Complete family trees for every species." },
        { icon: <Shield size={32} className="text-yellow-400" />, title: "Secure Cloud", desc: "Your collection is backed up and strictly authenticated." },
    ];

    return (
        <section className="py-24 px-4 relative overflow-hidden">
            <motion.img
                src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/479.png"
                alt="Rotom"
                animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute right-[-5%] top-1/4 w-[200px] md:w-[300px] opacity-20 md:opacity-50 pointer-events-none z-0"
            />

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                {features.map((f, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ y: -10 }}
                        className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors shadow-xl group"
                    >
                        <div className="mb-6 bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                            {f.icon}
                        </div>
                        <h3 className="text-2xl font-bold mb-3">{f.title}</h3>
                        <p className="text-neutral-400 leading-relaxed">{f.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default FeatureCardsSection;
