import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Volume2 } from 'lucide-react';

const DetailVisuals = ({ pokemon, isShiny, setIsShiny, playCry, audioRef }) => {
    const typeColors = {
        fire: 'bg-orange-600',
        water: 'bg-blue-600',
        grass: 'bg-green-600',
        electric: 'bg-yellow-500',
        default: 'bg-neutral-600'
    };
    const mainType = pokemon.types[0].type.name;
    const accentColor = typeColors[mainType] || typeColors.default;

    return (
        <div className="relative">
            <h1 className="text-[15vw] leading-none font-black text-neutral-800 absolute -top-10 left-0 select-none z-0 opacity-50">
                {pokemon.name}
            </h1>

            <div className="relative z-10 flex flex-col items-center">
                <motion.img
                    key={`${pokemon.id}-${isShiny}`}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', duration: 0.8 }}
                    src={isShiny ? pokemon.sprites.other['official-artwork'].front_shiny : pokemon.sprites.other['official-artwork'].front_default}
                    alt={pokemon.name}
                    className="w-full max-w-md object-contain drop-shadow-2xl z-20 cursor-pointer"
                    onClick={playCry}
                />

                <div className="flex gap-4 mt-8">
                    <button
                        onClick={() => setIsShiny(!isShiny)}
                        className={`p-3 rounded-full border border-neutral-700 transition-colors ${isShiny ? 'bg-yellow-400 text-black' : 'bg-neutral-800 text-white hover:bg-neutral-700'}`}
                    >
                        <Sparkles size={24} />
                    </button>
                    <button
                        onClick={playCry}
                        className="p-3 rounded-full bg-neutral-800 border border-neutral-700 text-white hover:bg-neutral-700 transition-colors"
                    >
                        <Volume2 size={24} />
                    </button>
                    <audio ref={audioRef} src={pokemon.cries.latest} />
                </div>

                <div className="flex gap-3 mt-6">
                    {pokemon.types.map(t => (
                        <span key={t.type.name} className={`px-6 py-2 rounded-full text-lg font-bold capitalize shadow-lg ${accentColor} text-white`}>
                            {t.type.name}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DetailVisuals;
