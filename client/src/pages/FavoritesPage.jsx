import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import useFavorites from '../hooks/useFavorites';
import FavoritesGrid from '../components/favorites/FavoritesGrid';

const FavoritesPage = () => {
    const { favorites, loading, removeFavorite, token } = useFavorites();

    if (!token) return <Navigate to="/auth" />;

    return (
        <div className="container mx-auto px-4 min-h-screen">
            <h1 className="text-4xl font-bold mb-8 flex items-center gap-3">
                <span className="text-gradient">Your Collection</span>
                <span className="text-xl opacity-50 font-normal">({favorites.length})</span>
            </h1>

            {loading ? (
                <div className="text-center">Loading...</div>
            ) : favorites.length === 0 ? (
                <div className="text-center py-20 opacity-50">
                    <h2 className="text-2xl mb-4">No favorites yet.</h2>
                    <Link to="/pokedex" className="text-cyan-400 underline">Go catch some!</Link>
                </div>
            ) : (
                <FavoritesGrid favorites={favorites} removeFavorite={removeFavorite} />
            )}
        </div>
    );
};

export default FavoritesPage;
