import React from 'react';
import { motion } from 'framer-motion';

const HowItWorksSection = () => {
    const steps = [
        { title: "Search", desc: "Find your favorite Pokemon instantly." },
        { title: "Analyze", desc: "View detailed stats, moves, and evolutions." },
        { title: "Collect", desc: "Add to your personal favorites library." },
        { title: "Develop", desc: "Plan your team for the next battle." },
    ];

    return (
        <section className="py-24 px-4 relative overflow-hidden">
            <motion.img
                src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png"
                alt="Lucario"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="absolute left-[-5%] bottom-0 w-[300px] md:w-[400px] opacity-10 md:opacity-40 pointer-events-none grayscale hover:grayscale-0 transition-all duration-500"
            />

            <div className="container mx-auto max-w-5xl relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold">How it Works</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
                    <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-linear-to-r from-cyan-500/20 to-purple-500/20 -z-10"></div>

                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.2 }}
                            className="text-center"
                        >
                            <div className="w-16 h-16 rounded-full bg-neutral-800 border-4 border-neutral-900 mx-auto flex items-center justify-center font-black text-xl mb-6 relative z-10 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                                {i + 1}
                            </div>
                            <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                            <p className="text-neutral-500 text-sm"><span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-500">Master</span>{step.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorksSection;
