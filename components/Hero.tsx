
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const Hero: React.FC = () => {
  const navigate = useNavigate();
  const [subtitleIndex, setSubtitleIndex] = useState(0);
  const subtitles = [
    "BCA Computer Science Student",
    "Aspiring Software Developer",
    "Web Development Enthusiast",
    "Lifelong Learner"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setSubtitleIndex((prev) => (prev + 1) % subtitles.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0 bg-grid-pattern opacity-40"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px]"></div>
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-secondary/20 rounded-full blur-[100px]"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[600px] h-[400px] md:h-[600px] rounded-full hero-ring animate-pulse-slow z-0"></div>
      
      <div className="container max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 text-center lg:text-left">
          <div className="space-y-4">
            <span className="inline-block py-1 px-4 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold tracking-wider uppercase">
              Available for Internships
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-extrabold leading-tight">
              I'm <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Dalu Rakshitha Mary</span>
            </h1>
            <div className="h-10 flex justify-center lg:justify-start overflow-hidden">
              <p key={subtitleIndex} className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 font-medium whitespace-nowrap border-r-4 border-secondary animate-[type_2s_steps(40,end)]">
                {subtitles[subtitleIndex]}
              </p>
            </div>
          </div>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto lg:mx-0">
            Motivated software developer passionate about building interactive, efficient, and user-centric web applications. Bridging the gap between design and functionality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button 
              onClick={() => navigate('/skills')} 
              className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 neon-glow flex items-center justify-center gap-2"
            >
              View My Skills
              <span className="material-icons-round">rocket_launch</span>
            </button>
            <button 
              onClick={() => navigate('/contact')} 
              className="bg-white/5 border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 px-8 py-4 rounded-xl font-bold text-lg transition-all backdrop-blur-sm flex items-center justify-center gap-2"
            >
              Contact Me
              <span className="material-icons-round">alternate_email</span>
            </button>
          </div>
          <div className="flex items-center justify-center lg:justify-start gap-6 pt-4">
            <div className="flex -space-x-3">
              {['HTML', 'CSS', 'JS', 'PY'].map((label, idx) => (
                <div key={idx} className="w-10 h-10 rounded-full border-2 border-background-dark bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-xs">
                  {label}
                </div>
              ))}
            </div>
            <span className="text-sm text-slate-500 dark:text-slate-400">Mastering modern tech stacks</span>
          </div>
        </div>
        
        <div className="relative hidden lg:block">
          <div className="animate-float">
            <div className="glass-card p-8 rounded-[2rem] relative z-10 overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/30 rounded-full blur-3xl transition-all group-hover:bg-secondary/50"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/30 rounded-full blur-3xl transition-all group-hover:bg-primary/50"></div>
              <div className="flex flex-col gap-6 relative z-10">
                <div className="flex justify-between items-start">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary p-[2px]">
                    <div className="w-full h-full rounded-2xl bg-background-dark flex items-center justify-center text-4xl font-bold text-white">DR</div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold uppercase tracking-widest text-primary">Senior Student</p>
                    <p className="text-sm dark:text-slate-400">St. Joseph's University</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-display font-bold">Latest Milestone</h3>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <p className="font-semibold text-secondary">AI & Machine Learning</p>
                    <p className="text-sm opacity-60">Infosys Springboard • Oct 2024</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center gap-1">
                    <span className="text-2xl font-display font-bold text-primary">7.40</span>
                    <span className="text-[10px] uppercase font-bold opacity-50">CGPA</span>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center gap-1">
                    <span className="text-2xl font-display font-bold text-secondary">2026</span>
                    <span className="text-[10px] uppercase font-bold opacity-50">Graduation</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
