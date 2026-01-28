
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 border-t border-slate-200 dark:border-white/5 bg-white/5 dark:bg-slate-900/50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">D</div>
          <div>
            <p className="font-bold text-sm">Dalu Rakshitha Mary</p>
            <p className="text-[10px] uppercase tracking-widest opacity-50">Portfolio 2025</p>
          </div>
        </div>
        <div className="flex gap-6">
          <a className="text-slate-500 hover:text-primary transition-colors" href="mailto:dalurakshithaworks@gmail.com">
            <span className="material-icons">dalluantrica@gmail.com</span>
          </a>
          
        </div>
        <p className="text-xs text-slate-500">© 2025 Designed with Passion</p>
      </div>
    </footer>
  );
};
