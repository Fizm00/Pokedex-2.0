import React from 'react';
import { motion } from 'framer-motion';

const StatComparisonRow = ({ label, val1, val2, color1 = "bg-cyan-500", color2 = "bg-purple-500" }) => {
    const p1 = Math.min((val1 / 255) * 100, 100);
    const p2 = Math.min((val2 / 255) * 100, 100);

    const diff = val1 - val2;
    let diffColor = "text-neutral-500";
    let diffText = "Equal";

    if (diff > 0) {
        diffColor = "text-cyan-400";
        diffText = `+${diff}`;
    } else if (diff < 0) {
        diffColor = "text-purple-400";
        diffText = `${diff}`;
    }

    return (
        <div className="mb-4">
            <div className="flex justify-between text-sm mb-1 font-medium text-neutral-400">
                <span>{label}</span>
                <span className={diffColor}>{diffText}</span>
            </div>
            <div className="relative h-6 bg-neutral-800 rounded-full overflow-hidden flex">
            </div>

            <div className="grid grid-cols-2 gap-2 mt-1">
                <div className="relative h-2 bg-neutral-800 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${p1}%` }}
                        className={`absolute top-0 left-0 h-full ${color1}`}
                    />
                </div>
                <div className="relative h-2 bg-neutral-800 rounded-full overflow-hidden dir-rtl">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${p2}%` }}
                        className={`absolute top-0 left-0 h-full ${color2}`}
                    />
                </div>
            </div>
            <div className="flex justify-between text-xs mt-1 text-white font-bold">
                <span>{val1}</span>
                <span>{val2}</span>
            </div>
        </div>
    );
};

export default StatComparisonRow;
