
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ darkMode, toggleDarkMode }) => {
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center bg-white/5 dark:bg-black/10 backdrop-blur-md rounded-2xl border border-white/10 px-6 py-3 shadow-lg">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
          <span className="text-2xl font-display font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">DRM.</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="hover:text-primary transition-colors font-medium">Home</Link>
          <Link to="/skills" className="hover:text-primary transition-colors font-medium">Skills</Link>
          <Link to="/experience" className="hover:text-primary transition-colors font-medium">Journey</Link>
          <Link to="/contact" className="hover:text-primary transition-colors font-medium">Contact</Link>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={toggleDarkMode} 
            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors flex items-center justify-center"
          >
            <span className="material-icons-round">
              {darkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
          <Link 
            to="/contact" 
            className="hidden sm:block bg-primary hover:bg-primary/90 text-white px-5 py-2 rounded-full font-semibold transition-all transform hover:scale-105"
          >
            Hire Me
          </Link>
        </div>
      </div>
    </nav>
  );
};
