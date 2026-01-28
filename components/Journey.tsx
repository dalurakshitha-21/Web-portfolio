
import React from 'react';
import { EXPERIENCES, CERTIFICATIONS } from '../constants';

export const Journey: React.FC = () => {
  return (
    <main className="min-h-screen">
      <div className="relative h-[40vh] flex items-center justify-center overflow-hidden pt-20">
        <img 
          alt="Abstract background" 
          className="absolute inset-0 w-full h-full object-cover opacity-20 dark:opacity-40" 
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
        />
        <div className="relative z-10 text-center px-4">
          <h2 className="font-display text-5xl md:text-7xl font-bold mb-4 tracking-tight">
            My <span className="text-primary">Journey</span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-500 dark:text-slate-400 text-lg">
            Software developer by passion, teacher by heart. Exploring the intersection of human intelligence and machine learning.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-12 gap-16">
        <section className="lg:col-span-7">
          <div className="flex items-center gap-3 mb-12">
            <span className="material-icons-round text-primary bg-primary/10 p-2 rounded-lg">work</span>
            <h3 className="font-display text-3xl font-bold">Experience</h3>
          </div>
          <div className="relative pl-8">
            <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-primary to-transparent"></div>
            {EXPERIENCES.map((exp, idx) => (
              <div key={idx} className="relative mb-12 group">
                <div className="absolute -left-[37px] top-1 w-4 h-4 rounded-full bg-primary border-4 border-background-dark shadow-[0_0_10px_rgba(71,37,244,0.5)]"></div>
                <div className="glass-card p-8 rounded-2xl transition-all hover:scale-[1.02] duration-300">
                  <div className="flex flex-col md:flex-row justify-between mb-4 gap-2">
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 dark:text-white">{exp.role}</h4>
                      <p className="text-primary font-medium">{exp.company}</p>
                    </div>
                    <span className="text-sm font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 h-fit w-fit">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-4 mb-8 text-slate-600 dark:text-slate-400">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex gap-3">
                        <span className="material-icons-round text-primary text-sm mt-1">check_circle</span>
                        {resp}
                      </li>
                    ))}
                  </ul>
                  <div className="border-t border-slate-200 dark:border-slate-800 pt-6">
                    <p className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-4">Core Competencies</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill, sIdx) => (
                        <span key={sIdx} className="px-4 py-2 rounded-lg bg-blue-500/10 text-blue-500 text-sm font-semibold flex items-center gap-2">
                          <span className="material-icons-round text-base">verified</span> {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 space-y-12">
          <div className="flex items-center gap-3 mb-12">
            <span className="material-icons-round text-primary bg-primary/10 p-2 rounded-lg">stars</span>
            <h3 className="font-display text-3xl font-bold">Spotlight</h3>
          </div>
          <div className="space-y-6">
            {CERTIFICATIONS.map((cert, idx) => (
              <div key={idx} className="relative overflow-hidden group rounded-2xl h-64 cursor-pointer shadow-xl">
                <img 
                  alt={cert.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  src={cert.imageUrl}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <p className="text-primary font-bold text-xs uppercase tracking-[0.2em] mb-2">{cert.date}</p>
                  <h4 className="text-white text-2xl font-bold leading-tight">{cert.title}</h4>
                  <p className="text-slate-300 text-sm mt-1">{cert.organization}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};
