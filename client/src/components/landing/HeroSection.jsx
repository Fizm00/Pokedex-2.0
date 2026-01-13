import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Zap, ArrowRight } from 'lucide-react';

const HeroSection = ({ user, onExplore }) => {
    const { scrollY } = useScroll();
    const yLeft = useTransform(scrollY, [0, 500], [0, -100]);
    const yRight = useTransform(scrollY, [0, 500], [0, -150]);
    const yCenter = useTransform(scrollY, [0, 500], [0, -50]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <section className="min-h-screen relative flex items-center justify-center pt-20 overflow-hidden">
            <div className="absolute inset-0 bg-[#050505] z-0"></div>
            <div className="absolute inset-0 perspective-[1000px] overflow-hidden z-0">
                <motion.div
                    initial={{ backgroundPosition: "0px 0px" }}
                    animate={{ backgroundPosition: "0px 100px" }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 opacity-20"
                    style={{
                        backgroundImage: `
                            linear-gradient(rgba(6,182,212,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(6,182,212,0.5) 1px, transparent 1px)
                        `,
                        backgroundSize: "100px 100px",
                        transform: "rotateX(60deg) scale(2) translateY(-20%)",
                        transformOrigin: "center top",
                    }}
                ></motion.div>

                <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-black to-transparent z-10" />
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-linear-to-t from-[#050505] to-transparent z-10"></div>
            </div>

            <div className="absolute inset-0 z-0 pointer-events-none">
                {[...Array(15)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute bg-cyan-500/30 w-px h-[40px]"
                        style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                        }}
                        animate={{ y: [0, -100], opacity: [0, 1, 0] }}
                        transition={{
                            duration: Math.random() * 3 + 2,
                            repeat: Infinity,
                            ease: "linear",
                            delay: Math.random() * 2
                        }}
                    />
                ))}
            </div>

            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[300px] bg-cyan-500/10 blur-[120px] rounded-full z-0"></div>

            <motion.div
                style={{ opacity }}
                className="container mx-auto px-6 relative z-10 flex flex-col items-center justify-center h-full"
            >
                <motion.div
                    style={{ y: yLeft }}
                    className="absolute -left-[15%] lg:left-0 top-[20%] w-[200px] md:w-[300px] lg:w-[350px] hidden lg:block z-0 pointer-events-none"
                >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-orange-500/20 blur-[60px] rounded-full"></div>
                    <motion.img
                        src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png"
                        alt="Charizard"
                        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        className="w-full h-auto object-contain drop-shadow-2xl opacity-90 relative z-10"
                    />
                </motion.div>

                <motion.div
                    style={{ y: yRight }}
                    className="absolute -right-[15%] lg:right-0 bottom-[10%] w-[200px] md:w-[300px] lg:w-[350px] hidden lg:block z-0 pointer-events-none"
                >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-purple-500/20 blur-[60px] rounded-full"></div>
                    <motion.img
                        src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png"
                        alt="Mewtwo"
                        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                        className="w-full h-auto object-contain drop-shadow-2xl opacity-90 relative z-10"
                    />
                </motion.div>

                <motion.div
                    style={{ y: yCenter }}
                    className="absolute top-[10%] right-[20%] w-[100px] md:w-[150px] hidden lg:block z-0 pointer-events-none"
                >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-yellow-500/20 blur-[50px] rounded-full"></div>
                    <motion.img
                        src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
                        alt="Pikachu"
                        animate={{ y: [0, -15, 0], scale: [1, 1.05, 1] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="w-full h-auto object-contain drop-shadow-2xl opacity-90 relative z-10"
                    />
                </motion.div>

                <div className="relative z-20 text-center max-w-3xl mx-auto backdrop-blur-sm md:backdrop-blur-none p-6 rounded-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-sm font-medium mb-8 text-yellow-400"
                    >
                        <Zap size={14} fill="currentColor" /> v1.0 Released
                    </motion.div>

                    <motion.h1
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.8, type: "spring" }}
                        className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-8 leading-none drop-shadow-lg"
                    >
                        Catch <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 via-blue-500 to-purple-600">
                            'Em All
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-xl md:text-2xl text-neutral-300 mb-12 leading-relaxed font-light"
                    >
                        The ultimate digital companion. <br />
                        Reinvented for the modern age.
                    </motion.p>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-6"
                    >
                        <Link
                            to={user ? "/pokedex" : "/auth"}
                            onClick={onExplore}
                            className="px-8 py-4 bg-linear-to-r from-cyan-600 to-blue-600 rounded-full font-bold text-lg relative overflow-hidden group hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] transition-all transform hover:scale-105 flex items-center justify-center gap-3"
                        >
                            Explore NeoDex <ArrowRight size={20} />
                        </Link>
                        <button className="w-full sm:w-auto px-10 py-5 rounded-full border border-white/20 hover:bg-white/10 backdrop-blur-md transition-all font-bold text-xl">
                            Features
                        </button>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
};

export default HeroSection;
