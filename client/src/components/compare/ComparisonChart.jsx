import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from 'recharts';

const ComparisonChart = ({ p1, p2 }) => {
    const data = p1.stats.map((s, i) => ({
        subject: s.subject,
        A: s.A,
        B: p2 ? p2.stats[i].A : 0,
        fullMark: 255
    }));

    return (
        <div className="w-full h-[400px] relative z-10">
            <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                    <PolarGrid stroke="rgba(255,255,255,0.1)" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 255]} tick={false} axisLine={false} />

                    <Radar
                        name={p1.name}
                        dataKey="A"
                        stroke="#22d3ee"
                        fill="#22d3ee"
                        fillOpacity={0.4}
                    />

                    {p2 && (
                        <Radar
                            name={p2.name}
                            dataKey="B"
                            stroke="#a855f7"
                            fill="#a855f7"
                            fillOpacity={0.4}
                        />
                    )}

                    <Legend wrapperStyle={{ color: '#fff' }} />
                </RadarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default ComparisonChart;
