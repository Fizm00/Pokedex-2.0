import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const TypeBackground = ({ type }) => {
    const particles = useMemo(() => {
        return [...Array(20)].map(() => ({
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 20 + 5,
            duration: Math.random() * 20 + 10,
            delay: Math.random() * 10
        }));
    }, []);

    const getTypeStyles = (t) => {
        switch (t) {
            case 'fire':
                return {
                    bg: 'bg-gradient-to-br from-red-900 via-orange-900 to-neutral-900',
                    particle: 'bg-orange-500/30 blur-sm rounded-full',
                    animation: { y: [120, -20], x: [0, 10, -10, 0], opacity: [0, 1, 0] }
                };
            case 'water':
                return {
                    bg: 'bg-gradient-to-br from-blue-900 via-cyan-900 to-neutral-900',
                    particle: 'bg-cyan-400/20 blur-sm rounded-full border border-white/10',
                    animation: { y: [120, -20], scale: [1, 1.5], opacity: [0, 0.8, 0] }
                };
            case 'grass':
                return {
                    bg: 'bg-gradient-to-br from-green-900 via-emerald-900 to-neutral-900',
                    particle: 'bg-green-400/20 rounded-full blur-sm',
                    animation: { y: [120, -20], rotate: [0, 360], opacity: [0, 1, 0] }
                };
            case 'electric':
                return {
                    bg: 'bg-gradient-to-br from-yellow-900 via-amber-900 to-neutral-900',
                    particle: 'bg-yellow-400/40 clip-path-polygon-[50%_0%,_0%_100%,_100%_100%] blur-[2px]', // simplified spark
                    animation: { y: [100, 0], x: [-5, 5, -5], opacity: [0, 1, 0], scale: [1, 0] }
                };
            case 'psychic':
                return {
                    bg: 'bg-gradient-to-br from-pink-900 via-purple-900 to-neutral-900',
                    particle: 'bg-pink-500/20 blur-xl rounded-full',
                    animation: { scale: [1, 2, 1], opacity: [0.3, 0.6, 0.3], x: [-20, 20, -20] }
                };
            case 'ghost':
                return {
                    bg: 'bg-gradient-to-br from-purple-900 via-indigo-950 to-black',
                    particle: 'bg-purple-500/10 blur-xl rounded-full',
                    animation: { y: [100, -20], x: [-10, 10, -10], opacity: [0, 0.5, 0] }
                };
            case 'ice':
                return {
                    bg: 'bg-gradient-to-br from-cyan-900 via-blue-900 to-neutral-900',
                    particle: 'bg-white/30 rotate-45 h-2 w-2 blur-[1px]',
                    animation: { y: [-20, 120], rotate: [0, 180], opacity: [0, 1, 0] } // falling snow
                };
            case 'dragon':
                return {
                    bg: 'bg-gradient-to-br from-indigo-900 via-purple-900 to-red-900',
                    particle: 'bg-indigo-500/30 blur-md rounded-full',
                    animation: { scale: [1, 1.5, 1], opacity: [0.2, 0.5, 0.2] }
                };
            default:
                return {
                    bg: 'bg-gradient-to-br from-neutral-800 via-neutral-900 to-black',
                    particle: 'bg-white/5 rounded-full blur-sm',
                    animation: { y: [100, -20], opacity: [0, 0.5, 0] }
                };
        }
    };

    const style = getTypeStyles(type);

    return (
        <div className={`fixed inset-0 min-h-screen w-full -z-10 overflow-hidden ${style.bg}`}>
            <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />

            {particles.map((p, i) => (
                <motion.div
                    key={i}
                    className={`absolute ${style.particle}`}
                    style={{
                        left: `${p.x}%`,
                        width: p.size,
                        height: p.size,
                        top: '110%'
                    }}
                    animate={style.animation}
                    transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        repeatType: "loop",
                        delay: p.delay,
                        ease: "linear"
                    }}
                />
            ))}

            <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/80 pointer-events-none" />
        </div>
    );
};

export default TypeBackground;
