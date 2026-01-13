import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Heart, Sparkles, Sword, ShieldAlert, Activity, ArrowLeft } from 'lucide-react';
import { calculateWeakness } from '../../utils/typeChart';

const InfoCard = ({ label, value, capitalize = false }) => (
    <div className="p-4 bg-neutral-900 rounded-xl border border-white/5">
        <div className="text-neutral-500 text-xs uppercase font-bold mb-1">{label}</div>
        <div className={`text-lg font-medium text-white ${capitalize ? 'capitalize' : ''}`}>
            {value || 'N/A'}
        </div>
    </div>
);

const DetailInfoPanel = ({ pokemon, species, evolution, activeTab, setActiveTab, addingToFav, addToFavorite, tabContentRef }) => {
    const statsData = pokemon.stats.map(s => ({
        subject: s.stat.name.toUpperCase(),
        A: s.base_stat,
        fullMark: 150,
    }));

    return (
        <div className="bg-neutral-800 rounded-3xl p-8 border border-neutral-700 min-h-[600px] flex flex-col shadow-2xl relative z-10">
            <div className="flex justify-between items-center mb-8 border-b border-neutral-700 pb-4">
                <h2 className="text-4xl font-bold capitalize">{pokemon.name}</h2>
                <span className="text-2xl font-mono text-neutral-500">#{String(pokemon.id).padStart(3, '0')}</span>
            </div>

            <div className="flex gap-8 mb-8">
                {['about', 'stats', 'moves', 'evolution', 'weakness'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`text-lg font-bold capitalize pb-2 transition-colors ${activeTab === tab ? 'text-white border-b-2 border-white' : 'text-neutral-500 hover:text-white'}`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div ref={tabContentRef} className="flex-1 overflow-y-auto custom-scrollbar pr-2 h-[400px]">
                <AnimatePresence mode="wait">
                    {activeTab === 'about' && (
                        <motion.div
                            key="about"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="space-y-8"
                        >
                            <div className="space-y-4">
                                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                    <Sparkles size={20} className="text-yellow-400" /> Pokedex Entries
                                </h3>
                                <div className="space-y-3">
                                    {species?.flavor_text_entries
                                        .filter((entry) => entry.language.name === 'en')
                                        .reduce((unique, item) => {
                                            const cleanedText = item.flavor_text.replace(/\f/g, ' ').replace(/\n/g, ' ');
                                            return unique.some(u => u.text === cleanedText) ? unique : [...unique, { text: cleanedText, version: item.version.name }];
                                        }, [])
                                        .slice(0, 3)
                                        .map((entry, idx) => (
                                            <div key={idx} className="bg-neutral-900/50 p-4 rounded-xl border border-white/5">
                                                <p className="text-neutral-300 italic mb-2">"{entry.text}"</p>
                                                <span className="text-xs font-bold uppercase text-neutral-500 bg-neutral-800 px-2 py-1 rounded">{entry.version.replace('-', ' ')}</span>
                                            </div>
                                        ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                    <Activity size={20} className="text-cyan-400" /> Species Profile
                                </h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <InfoCard label="Genus" value={species?.genera.find(g => g.language.name === 'en')?.genus} />
                                    <InfoCard label="Height" value={`${pokemon.height / 10} m`} />
                                    <InfoCard label="Weight" value={`${pokemon.weight / 10} kg`} />
                                    <InfoCard label="Abilities" value={pokemon.abilities.map(a => a.ability.name.replace('-', ' ')).join(', ')} capitalize />
                                    <InfoCard label="Habitat" value={species?.habitat?.name || 'Unknown'} capitalize />
                                    <InfoCard label="Growth Rate" value={species?.growth_rate?.name.replace('-', ' ')} capitalize />
                                    <InfoCard label="Catch Rate" value={species?.capture_rate} />
                                    <InfoCard label="Base Friendship" value={species?.base_happiness} />
                                    <InfoCard label="Egg Groups" value={species?.egg_groups.map(g => g.name).join(', ')} capitalize />
                                    <InfoCard label="Generation" value={species?.generation?.name.split('-')[1].toUpperCase()} />
                                </div>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={addToFavorite}
                                className={`w-full py-4 mt-4 font-bold rounded-xl transition-all flex justify-center items-center gap-2 shadow-lg ${addingToFav ? 'bg-green-500 text-white' : 'bg-white text-black hover:bg-neutral-200'}`}
                            >
                                {addingToFav ? (
                                    <><Sparkles className="animate-spin" /> Added to Favorites!</>
                                ) : (
                                    <><Heart className="text-red-500 fill-red-500" /> Add to Favorites</>
                                )}
                            </motion.button>
                        </motion.div>
                    )}

                    {activeTab === 'stats' && (
                        <motion.div
                            key="stats"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="space-y-6"
                        >
                            <div className="h-[250px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={statsData}>
                                        <PolarGrid stroke="#404040" />
                                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#a3a3a3', fontSize: 12 }} />
                                        <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                                        <Radar name="Stats" dataKey="A" stroke="#ffffff" fill="#ffffff" fillOpacity={0.3} />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="space-y-2">
                                {statsData.map(s => (
                                    <div key={s.subject} className="flex items-center gap-4">
                                        <span className="w-20 text-xs font-bold text-neutral-500">{s.subject}</span>
                                        <div className="flex-1 h-2 bg-neutral-700 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-white rounded-full"
                                                style={{ width: `${(s.A / 150) * 100}%` }}
                                            ></div>
                                        </div>
                                        <span className="w-8 text-right text-sm font-mono">{s.A}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'moves' && (
                        <motion.div
                            key="moves"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="grid grid-cols-2 gap-3"
                        >
                            {pokemon.moves.slice(0, 10).map((m) => (
                                <div key={m.move.name} className="p-3 bg-neutral-900 rounded-lg border border-neutral-700 flex items-center gap-2">
                                    <Sword size={14} className="text-neutral-500" />
                                    <span className="text-sm capitalize font-medium">{m.move.name.replace('-', ' ')}</span>
                                </div>
                            ))}
                            <div className="col-span-2 text-center text-xs text-neutral-500 mt-2">Showing top 10 moves</div>
                        </motion.div>
                    )}

                    {activeTab === 'evolution' && (
                        <motion.div
                            key="evolution"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="h-full flex items-center justify-center"
                        >
                            <div className="flex flex-wrap items-center justify-center gap-6">
                                {evolution.map((evo, index) => (
                                    <React.Fragment key={evo.name}>
                                        <Link to={`/pokemon/${evo.name}`} className="flex flex-col items-center gap-3 group">
                                            <div className="w-24 h-24 rounded-full bg-neutral-900 border border-neutral-700 flex items-center justify-center group-hover:border-white transition-colors">
                                                <img src={evo.image} alt={evo.name} className="w-16 h-16 object-contain group-hover:scale-110 transition-transform" />
                                            </div>
                                            <span className="capitalize font-bold text-sm">{evo.name}</span>
                                        </Link>
                                        {index < evolution.length - 1 && <ArrowLeft className="rotate-180 text-neutral-600" />}
                                    </React.Fragment>
                                ))}
                            </div>
                        </motion.div>
                    )}
                    {activeTab === 'weakness' && (
                        <motion.div
                            key="weakness"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-6"
                        >
                            <div className="p-6 bg-red-500/10 border border-red-500/20 rounded-2xl">
                                <h3 className="font-bold text-red-400 mb-4 flex items-center gap-2 text-lg">
                                    <ShieldAlert size={20} /> Weakness (2x - 4x)
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {Object.entries(calculateWeakness(pokemon.types)).filter(([_, val]) => val > 1).length > 0 ? (
                                        Object.entries(calculateWeakness(pokemon.types)).filter(([_, val]) => val > 1).map(([type, val]) => (
                                            <span key={type} className="px-4 py-1.5 rounded-full bg-red-500/20 text-red-200 text-sm border border-red-500/30 capitalize font-medium">
                                                {type} {val > 2 && <span className="text-xs ml-1 opacity-75">(4x)</span>}
                                            </span>
                                        ))
                                    ) : (
                                        <span className="text-neutral-500 italic">No major weaknesses</span>
                                    )}
                                </div>
                            </div>
                            <div className="p-6 bg-green-500/10 border border-green-500/20 rounded-2xl">
                                <h3 className="font-bold text-green-400 mb-4 flex items-center gap-2 text-lg">
                                    <ShieldAlert size={20} className="rotate-180" /> Resistance (0.5x - 0x)
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {Object.entries(calculateWeakness(pokemon.types)).filter(([_, val]) => val < 1).length > 0 ? (
                                        Object.entries(calculateWeakness(pokemon.types)).filter(([_, val]) => val < 1).map(([type, val]) => (
                                            <span key={type} className="px-4 py-1.5 rounded-full bg-green-500/20 text-green-200 text-sm border border-green-500/30 capitalize font-medium">
                                                {type} {val === 0 && <span className="text-xs ml-1 opacity-75">(Immune)</span>}
                                            </span>
                                        ))
                                    ) : (
                                        <span className="text-neutral-500 italic">No resistances</span>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    )}

                </AnimatePresence>
            </div>
        </div>
    );
};

export default DetailInfoPanel;
