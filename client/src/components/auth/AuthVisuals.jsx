import React from 'react';
import { motion } from 'framer-motion';

const AuthVisuals = () => {
    return (
        <div className="hidden lg:flex w-1/2 relative bg-[#050505] items-center justify-center overflow-hidden perspective-[1000px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#0e749020,transparent_70%)] blur-[100px]"></div>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.3 }}
                className="absolute inset-0 overflow-hidden"
            >
                <div className="absolute inset-0 bg-size-[50px_50px] opacity-20 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)]"
                    style={{
                        transform: 'perspective(500px) rotateX(60deg) scale(2)',
                        transformOrigin: 'center top'
                    }}
                />
            </motion.div>

            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute w-[600px] h-[600px] border border-cyan-500/10 rounded-full"
            />
            <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                className="absolute w-[700px] h-[700px] border border-blue-500/10 rounded-full border-dashed"
            />

            <div className="absolute inset-0">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute bg-white rounded-full"
                        style={{
                            width: Math.random() * 2 + 1 + 'px',
                            height: Math.random() * 2 + 1 + 'px',
                            top: Math.random() * 100 + '%',
                            left: Math.random() * 100 + '%',
                        }}
                        animate={{
                            y: [-20, 20],
                            opacity: [0.2, 0.8, 0.2],
                            scale: [0.8, 1.2, 0.8]
                        }}
                        transition={{
                            duration: Math.random() * 3 + 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: Math.random() * 2
                        }}
                    />
                ))}
            </div>

            <motion.div
                className="relative z-10"
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1, type: "spring", bounce: 0.4 }}
            >
                <div className="relative">
                    <motion.div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-yellow-500/20 blur-[80px] rounded-full mix-blend-screen"
                        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                        transition={{ duration: 4, repeat: Infinity }}
                    ></motion.div>

                    <motion.img
                        src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/493.png"
                        alt="Arceus"
                        animate={{ y: [-15, 15, -15] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="w-[500px] h-auto object-contain relative z-20 drop-shadow-[0_20px_50px_rgba(255,215,0,0.3)]"
                    />

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1 }}
                        className="absolute -bottom-10 right-0 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 rounded-lg text-xs text-neutral-400 font-mono tracking-widest uppercase z-30 flex items-center gap-2"
                    >
                        <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span>
                        God System Online
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
};

export default AuthVisuals;
