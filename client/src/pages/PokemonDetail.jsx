import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import usePokemonDetail from '../hooks/usePokemonDetail';
import TypeBackground from '../components/TypeBackground';
import DetailVisuals from '../components/detail/DetailVisuals';
import DetailInfoPanel from '../components/detail/DetailInfoPanel';

const PokemonDetail = () => {
    const navigate = useNavigate();
    const {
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
    } = usePokemonDetail();

    if (loading || !pokemon) return <div className="h-screen flex items-center justify-center text-2xl text-white bg-neutral-900">Loading...</div>;

    const mainType = pokemon.types[0].type.name;

    return (
        <div className="min-h-screen text-white relative overflow-hidden">
            <TypeBackground type={mainType} />
            <div className="container mx-auto px-6 pt-28 pb-12">
                <button
                    onClick={() => navigate(-1)}
                    className="fixed top-24 left-6 z-50 inline-flex items-center gap-2 px-4 py-2 bg-neutral-800 rounded-full hover:bg-neutral-700 transition-colors border border-neutral-700 shadow-lg"
                >
                    <ArrowLeft size={20} /> <span className="hidden md:inline">Back</span>
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mt-10">
                    <DetailVisuals
                        pokemon={pokemon}
                        isShiny={isShiny}
                        setIsShiny={setIsShiny}
                        playCry={playCry}
                        audioRef={audioRef}
                    />

                    <DetailInfoPanel
                        pokemon={pokemon}
                        species={species}
                        evolution={evolution}
                        activeTab={activeTab}
                        setActiveTab={setActiveTab}
                        addingToFav={addingToFav}
                        addToFavorite={addToFavorite}
                        tabContentRef={tabContentRef}
                    />
                </div>
            </div>
        </div >
    );
};

export default PokemonDetail;
