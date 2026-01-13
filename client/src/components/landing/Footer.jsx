import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-black pt-20 pb-10 border-t border-neutral-900 relative overflow-hidden">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-cyan-900/20 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 relative z-10">
                <div>
                    <Link to="/" className="text-3xl font-black flex items-center gap-2 mb-6">
                        <span className="text-cyan-400">NeoDex</span>
                    </Link>
                    <p className="text-neutral-500 leading-relaxed">
                        The ultimate resource for Pokemon trainers worldwide. Built with modern web technologies.
                    </p>
                </div>

                <div>
                    <h4 className="font-bold mb-6">Explore</h4>
                    <ul className="space-y-4 text-neutral-400">
                        <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                        <li><Link to="/auth" className="hover:text-white transition-colors">Login / Register</Link></li>
                        <li><Link to="/pokedex" className="hover:text-white transition-colors">Pokedex</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-6">Community</h4>
                    <ul className="space-y-4 text-neutral-400">
                        <li><a href="#" className="hover:text-white transition-colors">Discord</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-6">Newsletter</h4>
                    <div className="flex gap-2">
                        <input type="email" placeholder="Email address" className="bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-cyan-500" />
                        <button className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold p-2 rounded-lg transition-colors">
                            <ArrowRight size={20} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 border-t border-neutral-900 pt-8 flex flex-col md:flex-row justify-between items-center text-neutral-600 text-sm">
                <p>&copy; 2024 NeoDex. All rights reserved.</p>
                <div className="flex items-center gap-6 mt-4 md:mt-0">
                    <button onClick={scrollToTop} className="hover:text-white transition-colors flex items-center gap-2">
                        Back to Top <ChevronRight className="-rotate-90" size={16} />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
