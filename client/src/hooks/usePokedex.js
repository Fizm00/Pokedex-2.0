import { useState, useEffect, useRef, useCallback } from 'react';
import axios from 'axios';

const usePokedex = () => {
    const [pokemon, setPokemon] = useState([]);
    const [loading, setLoading] = useState(true);
    const [offset, setOffset] = useState(0);
    const [hasMore, setHasMore] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedType, setSelectedType] = useState('all');

    const observer = useRef();

    const fetchPokemon = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=20&offset=${offset}`);
            const newPokemon = res.data.results;

            const detailedPokemon = await Promise.all(
                newPokemon.map(async (p) => {
                    const det = await axios.get(p.url);
                    return det.data;
                })
            );

            setPokemon(prev => {
                const newSet = [...prev, ...detailedPokemon];
                return Array.from(new Map(newSet.map(item => [item.id, item])).values());
            });
            setHasMore(res.data.next !== null);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPokemon();
    }, [offset]);

    const lastPokemonRef = useCallback(node => {
        if (loading) return;
        if (observer.current) observer.current.disconnect();
        observer.current = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && hasMore && !searchTerm) {
                setOffset(prev => prev + 20);
            }
        });
        if (node) observer.current.observe(node);
    }, [loading, hasMore, searchTerm, selectedType]);

    const filteredPokemon = pokemon.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = selectedType === 'all' || p.types.some(t => t.type.name === selectedType);
        return matchesSearch && matchesType;
    });

    return {
        pokemon: filteredPokemon,
        loading,
        searchTerm,
        setSearchTerm,
        selectedType,
        setSelectedType,
        lastPokemonRef,
        hasMore
    };
};

export default usePokedex;
