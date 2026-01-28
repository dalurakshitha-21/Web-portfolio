
import React from 'react';
import { SKILLS, EDUCATION, CERTIFICATIONS } from '../constants';
import { Link } from 'react-router-dom';

export const Skills: React.FC = () => {
  return (
    <main className="pt-32 pb-20 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none opacity-20 dark:opacity-40">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary rounded-full blur-[120px] animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600 rounded-full blur-[150px] animate-float" style={{animationDelay: '-2s'}}></div>
      </div>
      
      <div className="max-w-6xl mx-auto">
        <header className="mb-20 text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500 font-display">
            Technical Arsenal
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            BCA Computer Science Student & Aspiring Software Developer. Crafting elegant solutions through code and constant learning.
          </p>
        </header>

        <section className="mb-32">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {SKILLS.map(skill => (
              <div key={skill.name} className="glass-card p-8 text-center flex flex-col items-center justify-center gap-4 group transition-all duration-300 hover:-translate-y-2">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <img alt={skill.name} className="w-10 h-10 object-contain" src={skill.imageUrl}/>
                </div>
                <span className="font-bold tracking-wide uppercase text-xs opacity-60">{skill.category}</span>
                <h4 className="text-lg font-semibold">{skill.name}</h4>
              </div>
            ))}
          </div>
        </section>

        <section className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold font-display mb-8 flex items-center gap-3">
              <span className="material-icons-round text-primary">school</span>
              Education
            </h3>
            <div className="space-y-6">
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="glass-card p-6 border-l-4 border-l-primary relative group">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-xl font-bold group-hover:text-primary transition-colors">{edu.degree}</h4>
                    <span className="text-xs font-bold text-primary px-3 py-1 bg-primary/10 rounded-full">{edu.period}</span>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 font-medium mb-4">{edu.institution}</p>
                  {edu.score && (
                    <div className="bg-black/20 rounded-xl p-4 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                       <span className="material-icons-round text-primary text-xl">bar_chart</span>
                      </div>
                      <div>
                        <div className="text-2xl font-black text-primary">{edu.score.split(' ')[0]} <span className="text-sm font-normal text-slate-500">{edu.score.split(' ')[1]} {edu.score.split(' ')[2]}</span></div>
                        <i class="fa-solid fa-chart-simple"></i>
                        <div className="text-[10px] uppercase font-bold tracking-widest opacity-60">Result Status</div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-12">
            <div>
              <h3 className="text-2xl font-bold font-display mb-8 flex items-center gap-3">
                <span className="material-icons-round text-secondary">verified_user</span>
                Certifications
              </h3>
              <div className="grid gap-6">
                {CERTIFICATIONS.map((cert, idx) => (
                  <div key={idx} className="glass-card p-6 flex gap-6 items-center">
                    <div className="shrink-0 w-14 h-14 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
<span className="material-icons-round text-primary">
  terminal
</span>

                    </div>
                    <div>
                      <h4 className="font-bold leading-tight mb-1">{cert.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{cert.organization} • {cert.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="p-8 rounded-3xl bg-gradient-to-br from-primary to-purple-600 text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 transform scale-150 rotate-12 group-hover:scale-[2] transition-transform duration-500">
                <span className="material-icons text-9xl">work_outline</span>
              </div>
              <div className="relative z-10">
                <h4 className="text-xl font-bold mb-2">Previous Experience</h4>
                <p className="text-sm opacity-90 mb-4">Junior Teacher at Christ Convent School, Bangalore</p>
                <Link to="/experience" className="inline-flex items-center gap-2 text-sm font-bold bg-white/20 hover:bg-white/30 backdrop-blur-md px-5 py-2 rounded-full transition-all">
                  View Full Career Path <span className="material-icons text-xs"></span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
