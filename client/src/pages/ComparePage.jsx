import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import usePokemonCompare from '../hooks/usePokemonCompare';
import PokemonSelector from '../components/compare/PokemonSelector';
import ComparisonChart from '../components/compare/ComparisonChart';
import StatComparisonRow from '../components/compare/StatComparisonRow';

const ComparePage = () => {
    const { slot1, slot2, fetchPokemon, clearSlot } = usePokemonCompare();

    const statLabels = ["HP", "Attack", "Defense", "Sp. Atk", "Sp. Def", "Speed"];

    return (
        <div className="min-h-screen pt-28 px-4 pb-12 relative overflow-hidden">
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-900/20 blur-[120px] rounded-full" />
            </div>

            <div className="container mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl md:text-5xl font-black mb-4">
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-purple-500">Battle</span> Analysis
                    </h1>
                    <p className="text-neutral-400">Compare stats and effectiveness to build the perfect team.</p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="h-full"
                    >
                        <PokemonSelector
                            slotId={1}
                            pokemon={slot1.data}
                            loading={slot1.loading}
                            error={slot1.error}
                            suggestions={slot1.suggestions}
                            onSelect={fetchPokemon}
                            onClear={clearSlot}
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="h-full"
                    >
                        <PokemonSelector
                            slotId={2}
                            pokemon={slot2.data}
                            loading={slot2.loading}
                            error={slot2.error}
                            suggestions={slot2.suggestions}
                            onSelect={fetchPokemon}
                            onClear={clearSlot}
                        />
                    </motion.div>
                </div>

                {slot1.data && slot2.data && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start"
                    >
                        <div className="lg:col-span-1 bg-neutral-900/50 border border-white/5 rounded-3xl p-6 backdrop-blur-sm">
                            <h3 className="text-xl font-bold mb-6 text-center text-white">Stat Radar</h3>
                            <ComparisonChart p1={slot1.data} p2={slot2.data} />
                        </div>

                        <div className="lg:col-span-2 bg-neutral-900/50 border border-white/5 rounded-3xl p-8 backdrop-blur-sm">
                            <h3 className="text-xl font-bold mb-6 text-white">Detailed Breakdown</h3>

                            <div className="space-y-6">
                                {statLabels.map((label, i) => (
                                    <StatComparisonRow
                                        key={label}
                                        label={label}
                                        val1={slot1.data.stats[i].A}
                                        val2={slot2.data.stats[i].A}
                                    />
                                ))}
                            </div>

                            <div className="mt-8 pt-8 border-t border-white/5 grid grid-cols-2 gap-8 text-center">
                                <div>
                                    <p className="text-sm text-neutral-400 mb-1">Total Base Stats</p>
                                    <p className="text-3xl font-black text-cyan-400">
                                        {slot1.data.stats.reduce((a, b) => a + b.A, 0)}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-neutral-400 mb-1">Total Base Stats</p>
                                    <p className="text-3xl font-black text-purple-400">
                                        {slot2.data.stats.reduce((a, b) => a + b.A, 0)}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default ComparePage;
