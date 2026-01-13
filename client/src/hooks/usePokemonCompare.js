import { useState, useEffect } from 'react';
import axios from 'axios';
import Fuse from 'fuse.js';

const usePokemonCompare = () => {
    const [slot1, setSlot1] = useState({ data: null, loading: false, error: null, suggestions: [] });
    const [slot2, setSlot2] = useState({ data: null, loading: false, error: null, suggestions: [] });
    
    const [fuse, setFuse] = useState(null);

    useEffect(() => {
        const loadAllPokemon = async () => {
            try {
                const res = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=2000');
                const list = res.data.results.map(p => ({ name: p.name }));
                
                const fuseInstance = new Fuse(list, {
                    keys: ['name'],
                    threshold: 0.4,
                });
                setFuse(fuseInstance);
            } catch (err) {
                console.error("Failed to load pokemon list for suggestions", err);
            }
        };
        loadAllPokemon();
    }, []);

    const fetchPokemon = async (slotNumber, query) => {
        if (!query) return;
        
        const setSlot = slotNumber === 1 ? setSlot1 : setSlot2;
        
        setSlot(prev => ({ ...prev, loading: true, error: null, suggestions: [] }));

        try {
            const { data } = await axios.get(`https://pokeapi.co/api/v2/pokemon/${query.toLowerCase()}`);
            
            const stats = data.stats.map(s => ({
                subject: s.stat.name.replace('-', ' ').toUpperCase(),
                A: s.base_stat,
                fullMark: 255
            }));

            setSlot({ data: { ...data, stats }, loading: false, error: null, suggestions: [] });
        } catch (err) {
            let suggestions = [];
            if (fuse) {
                const results = fuse.search(query);
                suggestions = results.slice(0, 3).map(r => r.item.name);
            }

            setSlot(prev => ({ 
                ...prev, 
                loading: false, 
                error: 'Pokemon not found',
                suggestions: suggestions
            }));
        }
    };

    const clearSlot = (slotNumber) => {
        const setSlot = slotNumber === 1 ? setSlot1 : setSlot2;
        setSlot({ data: null, loading: false, error: null, suggestions: [] });
    };

    return {
        slot1,
        slot2,
        fetchPokemon,
        clearSlot
    };
};

export default usePokemonCompare;
