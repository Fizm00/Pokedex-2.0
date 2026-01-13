import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const useFavorites = () => {
    const { token } = useContext(AuthContext);
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFavorites = async () => {
            if (!token) return;
            try {
                const res = await axios.get('http://localhost:5001/api/favorites/list', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setFavorites(res.data);
                setLoading(false);
            } catch (error) {
                console.error(error);
                setLoading(false);
            }
        };
        fetchFavorites();
    }, [token]);

    const removeFavorite = async (pokemonId) => {
        try {
            await axios.delete(`http://localhost:5001/api/favorites/remove/${pokemonId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setFavorites(prev => prev.filter(f => f.pokemonId !== pokemonId));
        } catch (error) {
            console.error(error);
        }
    };

    return {
        favorites,
        loading,
        removeFavorite,
        token
    };
};

export default useFavorites;
