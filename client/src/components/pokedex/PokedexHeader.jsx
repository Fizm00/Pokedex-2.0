import React from 'react';
import { Filter, Search } from 'lucide-react';

const PokedexHeader = ({ selectedType, setSelectedType, searchTerm, setSearchTerm }) => {
    const types = ['all', 'normal', 'fire', 'water', 'grass', 'electric', 'ice', 'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'steel', 'dark', 'fairy'];

    return (
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6 glass-panel p-6 rounded-3xl sticky top-24 z-30">
            <h1 className="text-4xl font-black uppercase tracking-wider flex items-center gap-2">
                <span className="text-cyan-400">NeoDex</span>
                <span className="text-xs bg-white/10 px-2 py-1 rounded text-white/50">v2.0</span>
            </h1>
            <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                <div className="relative group">
                    <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-cyan-400 transition-colors" size={20} />
                    <select
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                        className="w-full md:w-48 pl-12 pr-6 py-4 rounded-2xl bg-black/40 border border-white/5 focus:outline-none focus:border-cyan-500/50 transition-all font-medium text-lg text-white appearance-none cursor-pointer capitalize"
                    >
                        {types.map(t => (
                            <option key={t} value={t} className="bg-neutral-900">{t}</option>
                        ))}
                    </select>
                </div>

                <div className="relative w-full md:w-80 group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-cyan-400 transition-colors" size={20} />
                    <input
                        type="text"
                        placeholder="Search by name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-6 py-4 rounded-2xl bg-black/40 border border-white/5 focus:outline-none focus:border-cyan-500/50 transition-all font-medium text-lg placeholder:text-white/20"
                    />
                </div>
            </div>
        </div>
    );
};

export default PokedexHeader;
