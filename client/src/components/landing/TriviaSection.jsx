import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const TriviaSection = () => {
    const facts = [
        "Did you know? Mewtwo was created by science.",
        "Pikachu's name comes from 'Pika' (spark) and 'Chu' (squeak).",
        "Clefairy was almost the mascot of Pokemon instead of Pikachu.",
        "Gengar is speculated to be a Clefable's shadow.",
    ];
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % facts.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="py-20 px-4 relative overflow-hidden">
            <motion.img
                src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/199.png"
                alt="Slowking"
                animate={{ rotate: [0, 5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute right-[5%] top-10 w-[150px] md:w-[250px] hidden md:block drop-shadow-xl opacity-80"
            />

            <div className="max-w-3xl mx-auto relative z-10">
                <motion.div
                    key={index}
                    initial={{ rotateX: 90, opacity: 0 }}
                    animate={{ rotateX: 0, opacity: 1 }}
                    exit={{ rotateX: -90, opacity: 0 }}
                    className="bg-white/5 backdrop-blur-xl border border-white/10 p-12 rounded-3xl text-center shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-yellow-400 to-red-500"></div>
                    <h3 className="text-yellow-400 font-bold uppercase tracking-widest mb-4">Daily Trivia</h3>
                    <p className="text-2xl md:text-3xl font-medium leading-relaxed">
                        "{facts[index]}"
                    </p>
                    <div className="mt-8 flex justify-center gap-2">
                        {facts.map((_, i) => (
                            <div key={i} className={`w-2 h-2 rounded-full ${i === index ? 'bg-white' : 'bg-white/20'}`} />
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default TriviaSection;
