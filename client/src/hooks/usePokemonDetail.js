import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const usePokemonDetail = () => {
    const { name } = useParams();
    const [pokemon, setPokemon] = useState(null);
    const [species, setSpecies] = useState(null);
    const [evolution, setEvolution] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('about');
    const [isShiny, setIsShiny] = useState(false);
    const [addingToFav, setAddingToFav] = useState(false);
    const audioRef = useRef(null);
    const tabContentRef = useRef(null);

    useEffect(() => {
        if (tabContentRef.current) {
            tabContentRef.current.scrollTop = 0;
        }
    }, [activeTab]);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const pokeRes = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`);
                setPokemon(pokeRes.data);

                const speciesRes = await axios.get(pokeRes.data.species.url);
                setSpecies(speciesRes.data);

                const evoRes = await axios.get(speciesRes.data.evolution_chain.url);
                const evoChain = [];
                let evoData = evoRes.data.chain;

                do {
                    evoChain.push({
                        name: evoData.species.name,
                        url: evoData.species.url
                    });
                    evoData = evoData['evolves_to'][0];
                } while (!!evoData && evoData.hasOwnProperty('evolves_to'));

                const evoWithImages = await Promise.all(evoChain.map(async (e) => {
                    const pRes = await axios.get(`https://pokeapi.co/api/v2/pokemon/${e.name}`);
                    return {
                        name: e.name,
                        image: pRes.data.sprites.other['official-artwork'].front_default
                    };
                }));

                setEvolution(evoWithImages);
                setLoading(false);
            } catch (error) {
                console.error(error);
                setLoading(false);
            }
        };
        fetchData();
        setIsShiny(false);
    }, [name]);

    const playCry = () => {
        if (audioRef.current) {
            audioRef.current.volume = 0.5;
            audioRef.current.play();
        }
    };

    const addToFavorite = async () => {
        const token = localStorage.getItem('token');
        if (!token) return alert('Please login');
        setAddingToFav(true);
        try {
            await axios.post('http://localhost:5001/api/favorites/add', {
                pokemonId: pokemon.id,
                name: pokemon.name,
                types: pokemon.types.map(t => t.type.name),
                image: pokemon.sprites.other['official-artwork'].front_default
            }, { headers: { Authorization: `Bearer ${token}` } });
            setTimeout(() => setAddingToFav(false), 2000);
            alert('Added!');
        } catch (e) {
            setAddingToFav(false);
            alert('Error adding');
        }
    };

    return {
        pokemon,
        species,
        evolution,
        loading,
        activeTab,
        setActiveTab,
        isShiny,
        setIsShiny,
        addingToFav,
        addToFavorite,
        playCry,
        audioRef,
        tabContentRef
    };
};

export default usePokemonDetail;
