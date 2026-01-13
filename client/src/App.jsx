import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import PokedexPage from './pages/PokedexPage';
import FavoritesPage from './pages/FavoritesPage';
import PokemonDetail from './pages/PokemonDetail';
import AuthPage from './pages/AuthPage';
import ProfilePage from './pages/ProfilePage';
import ComparePage from './pages/ComparePage';
import ProtectedRoute from './components/ProtectedRoute';

const SmoothScroll = ({ children }) => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <SmoothScroll>
          <div className="min-h-screen bg-neutral-900 text-white font-sans selection:bg-cyan-500/30">
            <ContentWrapper />
          </div>
        </SmoothScroll>
      </Router>
    </AuthProvider>
  );
}

const ContentWrapper = () => {
  const location = useLocation();
  const isFullScreen = location.pathname === '/' || location.pathname === '/auth' || location.pathname === '/pokedex' || location.pathname.startsWith('/pokemon/') || location.pathname === '/profile' || location.pathname === '/compare';

  return (
    <>
      {location.pathname !== '/auth' && <Navbar />}
      <div className={isFullScreen ? "" : "pt-24 px-4 pb-12"}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/pokedex" element={
            <ProtectedRoute>
              <PokedexPage />
            </ProtectedRoute>
          } />
          <Route path="/pokemon/:name" element={
            <ProtectedRoute>
              <PokemonDetail />
            </ProtectedRoute>
          } />
          <Route path="/favorites" element={
            <ProtectedRoute>
              <FavoritesPage />
            </ProtectedRoute>
          } />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/profile" element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          } />
          <Route path="/compare" element={<ComparePage />} />
        </Routes>
      </div>
    </>
  );
};


export default App;
