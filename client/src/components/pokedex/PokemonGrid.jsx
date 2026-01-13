import React from 'react';
import PokemonCard from './PokemonCard';

const PokemonGrid = ({ pokemon, lastPokemonRef }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20">
            {pokemon.map((p, index) => {
                const isLast = index === pokemon.length - 1;
                return (
                    <PokemonCard
                        key={p.id}
                        data={p}
                        innerRef={isLast ? lastPokemonRef : null}
                    />
                );
            })}
        </div>
    );
};

export default PokemonGrid;
