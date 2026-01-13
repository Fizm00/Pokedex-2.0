import React, { useContext } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import HeroSection from '../components/landing/HeroSection';
import FeatureCardsSection from '../components/landing/FeatureCardsSection';
import TypeCarouselSection from '../components/landing/TypeCarouselSection';
import MiniPokedexPreview from '../components/landing/MiniPokedexPreview';
import LegendarySpotlight from '../components/landing/LegendarySpotlight';
import HowItWorksSection from '../components/landing/HowItWorksSection';
import TriviaSection from '../components/landing/TriviaSection';
import Footer from '../components/landing/Footer';

const LandingPage = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

    const handleExploreClick = (e) => {
        if (!user) {
            e.preventDefault();
            navigate('/auth');
        }
    };

    return (
        <div className="bg-neutral-900 text-white selection:bg-cyan-500/30 overflow-x-hidden">
            <motion.div className="fixed top-0 left-0 right-0 h-1 bg-linear-to-r from-cyan-400 to-purple-500 origin-left z-60" style={{ scaleX }} />

            <HeroSection user={user} onExplore={handleExploreClick} />
            <FeatureCardsSection />
            <TypeCarouselSection />
            <MiniPokedexPreview />
            <LegendarySpotlight />
            <HowItWorksSection />
            <TriviaSection />
            <Footer />
        </div>
    );
};

export default LandingPage;

