import React, { useState } from 'react';
import { Search, X, Loader2 } from 'lucide-react';

const PokemonSelector = ({ slotId, pokemon, loading, error, suggestions = [], onSelect, onClear }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSelect(slotId, query);
    };

    if (pokemon) {
        return (
            <div className="relative h-full flex flex-col items-center justify-center p-8 bg-neutral-800/50 rounded-3xl border border-white/10 cyber-lines">
                <button
                    onClick={() => { onClear(slotId); setQuery(''); }}
                    className="absolute top-4 right-4 text-neutral-400 hover:text-white transition-colors"
                >
                    <X size={24} />
                </button>

                <img
                    src={pokemon.sprites.other['official-artwork'].front_default}
                    alt={pokemon.name}
                    className="w-48 h-48 object-contain drop-shadow-xl mb-6 animate-float"
                />
                <h3 className="text-3xl font-bold capitalize text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-purple-500 mb-2">
                    {pokemon.name}
                </h3>
                <div className="flex gap-2">
                    {pokemon.types.map(t => (
                        <span key={t.type.name} className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-neutral-700 text-neutral-300`}>
                            {t.type.name}
                        </span>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="h-full min-h-[400px] flex flex-col items-center justify-center p-8 bg-neutral-800/20 rounded-3xl border-2 border-dashed border-neutral-700 hover:border-cyan-500/50 transition-colors">
            <h3 className="text-xl font-bold text-neutral-400 mb-6">Select Pokemon {slotId}</h3>

            <form onSubmit={handleSubmit} className="w-full max-w-xs relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 group-focus-within:text-cyan-400 transition-colors" size={20} />
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search Pokemon..."
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-cyan-500 transition-all shadow-lg"
                />
            </form>

            {error && (
                <div className="mt-4 w-full">
                    <p className="text-red-400 text-sm bg-red-500/10 px-4 py-2 rounded-lg border border-red-500/20 text-center mb-2">
                        {error}
                    </p>

                    {suggestions.length > 0 && (
                        <div className="text-center">
                            <p className="text-neutral-500 text-xs mb-2">Did you mean?</p>
                            <div className="flex flex-wrap justify-center gap-2">
                                {suggestions.map(s => (
                                    <button
                                        key={s}
                                        onClick={() => { setQuery(s); onSelect(slotId, s); }}
                                        className="px-3 py-1 rounded-full bg-neutral-700 hover:bg-cyan-500/20 hover:text-cyan-400 border border-neutral-600 hover:border-cyan-500/50 transition-colors text-sm"
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {loading && (
                <div className="mt-6 text-cyan-400 animate-pulse flex items-center gap-2">
                    <Loader2 className="animate-spin" size={20} />
                    Scanning database...
                </div>
            )}
        </div>
    );
};

export default PokemonSelector;
