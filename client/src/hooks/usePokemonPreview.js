import { useState, useEffect } from 'react';
import axios from 'axios';

const usePokemonPreview = () => {
    const [pokemon, setPokemon] = useState([]);

    useEffect(() => {
        const fetchRandom = async () => {
            try {
                const res = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=8');
                const details = await Promise.all(res.data.results.map(async p => (await axios.get(p.url)).data));
                setPokemon(details);
            } catch (e) { console.error(e); }
        };
        fetchRandom();
    }, []);

    const getTypeColor = (type) => {
        const colors = {
            fire: 'bg-red-500/20 border-red-500/30',
            water: 'bg-blue-500/20 border-blue-500/30',
            grass: 'bg-green-500/20 border-green-500/30',
            electric: 'bg-yellow-500/20 border-yellow-500/30',
            default: 'bg-neutral-800 border-neutral-700'
        };
        return colors[type] || colors.default;
    };

    return { pokemon, getTypeColor };
};

export default usePokemonPreview;
