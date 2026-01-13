import React from 'react';
import { Loader2 } from 'lucide-react';
import usePokedex from '../hooks/usePokedex';
import PokedexHeader from '../components/pokedex/PokedexHeader';
import PokemonGrid from '../components/pokedex/PokemonGrid';

const PokedexPage = () => {
    const {
        pokemon,
        loading,
        searchTerm,
        setSearchTerm,
        selectedType,
        setSelectedType,
        lastPokemonRef
    } = usePokedex();

    return (
        <div className="min-h-screen relative bg-black text-white overflow-hidden">
            <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-size-[50px_50px] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] animate-grid-scroll"></div>
                <div className="absolute inset-0 bg-linear-to-b from-cyan-500/20 to-transparent blur-3xl rounded-full" />
            </div>

            <div className="container mx-auto pt-28 px-4 relative z-10">
                <PokedexHeader
                    selectedType={selectedType}
                    setSelectedType={setSelectedType}
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                />

                <PokemonGrid pokemon={pokemon} lastPokemonRef={lastPokemonRef} />

                {loading && (
                    <div className="flex justify-center py-10">
                        <Loader2 className="animate-spin text-cyan-400" size={40} />
                    </div>
                )}

                {!loading && pokemon.length === 0 && (
                    <div className="text-center py-20 opacity-50 text-xl">
                        No Pokemon found.
                    </div>
                )}
            </div>
        </div>
    );
};

export default PokedexPage;
