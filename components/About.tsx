
import React, { useRef } from 'react';
import { SKILLS, EXPERIENCES, EDUCATION } from '../constants';
import { Code2, Database, Terminal, ChevronRight, ChevronLeft, Briefcase, GraduationCap, Award, CalendarRange, Building2 } from 'lucide-react';

const About: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = 340; // Card width + gap
      if (direction === 'left') {
        current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  const getCategoryIcon = (category: string) => {
    if (category.includes('Frontend')) return <Code2 className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />;
    if (category.includes('Backend')) return <Database className="w-6 h-6 text-fuchsia-600 dark:text-fuchsia-400" />;
    return <Terminal className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />;
  };

  return (
    <section id="about" className="py-20 md:py-24 relative overflow-hidden">
      {/* Stronger background blobs for Liquid effect */}
      <div className="absolute top-[10%] left-[-20%] w-[800px] h-[800px] bg-indigo-300/20 dark:bg-indigo-900/20 rounded-full blur-[100px] animate-blob mix-blend-multiply dark:mix-blend-screen pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[-20%] w-[600px] h-[600px] bg-fuchsia-300/20 dark:bg-fuchsia-900/20 rounded-full blur-[80px] animate-blob animation-delay-4000 mix-blend-multiply dark:mix-blend-screen pointer-events-none"></div>
      
      {/* Additional Watery Glints */}
      <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-cyan-100/30 dark:bg-cyan-900/10 rounded-full blur-[60px] animate-pulse pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* --- SECTION STACK TECHNIQUE --- */}
        <div className="mb-24 md:mb-40">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4 text-slate-900 dark:text-slate-100">
              <span className="text-slate-400 dark:text-slate-500">Mon Arsenal</span> <br />
              <span className="text-gradient drop-shadow-sm">Stack Technique</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto text-base md:text-lg">
              Une sélection d'outils modernes pour construire des applications robustes, fluides et évolutives.
            </p>
          </div>

          <div className="space-y-12 md:space-y-16">
            {SKILLS.map((skillGroup, groupIdx) => (
              <div key={groupIdx} className="relative">
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6 md:mb-8 pl-2">
                   <div className="p-2 md:p-3 rounded-2xl glass-water shadow-lg shadow-indigo-500/10 backdrop-blur-xl border border-white/60 dark:border-white/10">
                      {getCategoryIcon(skillGroup.category)}
                   </div>
                   <h3 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-slate-100">{skillGroup.category}</h3>
                   <div className="h-[1px] flex-grow bg-slate-200 dark:bg-slate-800 ml-4"></div>
                </div>

                {/* Grid of Liquid "Ice Cubes" */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {skillGroup.items.map((item, itemIdx) => (
                    <div 
                      key={itemIdx} 
                      className="group glass-card p-6 rounded-3xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-500/10 relative overflow-hidden border border-white/70 dark:border-white/10 bg-white/40 dark:bg-slate-800/40"
                    >
                      {/* Shiny reflection overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent opacity-60 dark:opacity-10 pointer-events-none"></div>
                      
                      <div className="relative z-10">
                        <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors flex items-center gap-2">
                          {item.name}
                        </h4>
                        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-medium opacity-90">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- SECTION EXPERIENCE (LUMINOUS STREAM TIMELINE) --- */}
        <div className="relative mb-24 md:mb-40">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16 px-4 gap-4">
              <div className="w-full md:w-auto">
                <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 text-xs font-bold uppercase tracking-widest mb-3 border border-indigo-100 dark:border-indigo-800">
                    Carrière
                </span>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-slate-900 dark:text-slate-100">
                Parcours <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-indigo-600 dark:from-fuchsia-400 dark:to-indigo-400">Professionnel</span>
                </h2>
              </div>

              {/* Navigation Buttons */}
              <div className="hidden md:flex gap-3 z-20">
                  <button onClick={() => scroll('left')} className="p-3 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-400 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all shadow-sm active:scale-95">
                      <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button onClick={() => scroll('right')} className="p-3 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-400 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all shadow-sm active:scale-95">
                      <ChevronRight className="w-5 h-5" />
                  </button>
              </div>
          </div>

          {/* Timeline Scroll Container */}
          <div 
            ref={scrollRef}
            className="overflow-x-auto pb-16 pt-8 hide-scrollbar relative -mx-6 px-6 md:mx-0 md:px-0"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
             {/* Inner Wrapper that grows with content */}
             <div className="relative w-max min-w-full">
                
                {/* --- The Luminous Stream (Main Line) --- */}
                <div className="absolute top-[14px] left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-slate-300 to-transparent dark:via-slate-700 opacity-50"></div>
                {/* Glow Effect on the line */}
                <div className="absolute top-[13px] left-0 w-full h-[1px] bg-indigo-500/0 dark:bg-indigo-400/0"></div>

                {/* Items Container */}
                <div className="flex gap-8 md:gap-12 pl-4 pr-12 md:pl-8 md:pr-16">
                  {EXPERIENCES.map((exp, index) => (
                    <div key={exp.id} className="w-[85vw] max-w-[340px] md:w-[420px] md:max-w-none relative pt-12 flex-none group select-none">
                      
                      {/* --- The Node (Pulsing Core) --- */}
                      <div className="absolute top-0 left-10 w-8 h-8 z-20 flex items-center justify-center">
                          {/* Outer Ring */}
                          <div className="absolute inset-0 rounded-full border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 group-hover:border-indigo-500 dark:group-hover:border-indigo-400 transition-colors duration-500"></div>
                          {/* Core */}
                          <div className="w-3 h-3 rounded-full bg-slate-400 dark:bg-slate-600 group-hover:bg-indigo-600 dark:group-hover:bg-indigo-400 group-hover:shadow-[0_0_10px_currentColor] transition-all duration-500"></div>
                          {/* Pulse Animation (on hover) */}
                          <div className="absolute inset-0 rounded-full border border-indigo-500 opacity-0 group-hover:animate-ping"></div>
                      </div>

                      {/* --- Vertical Connector (Laser Beam) --- */}
                      <div className="absolute top-8 left-[55px] w-[2px] h-12 bg-gradient-to-b from-slate-200 to-transparent dark:from-slate-700 group-hover:from-indigo-500 dark:group-hover:from-indigo-400 transition-colors duration-500 origin-top"></div>

                      {/* --- The Card --- */}
                      <div className="glass-card p-6 md:p-8 rounded-3xl relative overflow-hidden transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-indigo-500/10 bg-white/60 dark:bg-slate-800/60 border-white/80 dark:border-white/10 backdrop-blur-2xl mt-4">
                          
                          {/* Top Highlight Border */}
                          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                          <div className="relative z-10">
                            {/* Header: Period & Role */}
                            <div className="flex justify-between items-start gap-4 mb-4">
                                <div className="px-3 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider border border-indigo-100 dark:border-indigo-800/50">
                                    {exp.period}
                                </div>
                                {/* Index Number for style */}
                                <span className="text-6xl font-black text-slate-100 dark:text-slate-800 absolute top-2 right-4 -z-10 opacity-50 group-hover:text-indigo-50 dark:group-hover:text-indigo-900/20 transition-colors">
                                  0{index + 1}
                                </span>
                            </div>

                            <h3 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                {exp.role}
                            </h3>

                            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-medium mb-6">
                                <Building2 className="w-4 h-4 text-fuchsia-500" />
                                <span>{exp.company}</span>
                            </div>
                            
                            <div className="space-y-3 border-t border-slate-100 dark:border-slate-700/50 pt-4">
                              {exp.description.map((desc, i) => (
                                <div key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0"></span>
                                  <span>{desc}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                      </div>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        </div>

        {/* --- SECTION EDUCATION (SPLIT GLASS CARD) --- */}
        <div className="relative">
           <div className="flex items-center gap-4 mb-10">
                <div className="p-3 rounded-2xl bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm border border-indigo-50 dark:border-indigo-900">
                    <GraduationCap className="w-6 h-6" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-slate-900 dark:text-slate-100">
                    Formation <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-teal-500">Académique</span>
                </h2>
            </div>

            <div className="grid gap-8">
                {EDUCATION.map((edu) => {
                  // Extract Year Logic
                  const parts = edu.period.split('-');
                  let endYear = '2022'; // Default
                  if (parts.length > 1) {
                      // Format "Oct 2022 - Déc 2024" -> "2024"
                      const yearMatch = parts[1].match(/\d{4}/);
                      if (yearMatch) endYear = yearMatch[0];
                  } else {
                      // Fallback
                      const yearMatch = edu.period.match(/\d{4}/g);
                      if (yearMatch) endYear = yearMatch[yearMatch.length - 1];
                  }

                  return (
                    <div key={edu.id} className="group relative glass-card p-0 rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 border border-white/60 dark:border-white/5 bg-white/40 dark:bg-slate-800/40">
                        {/* Hover Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                        
                        <div className="flex flex-col md:flex-row">
                            {/* Left: The Year Column */}
                            <div className="md:w-48 bg-white/50 dark:bg-black/20 flex flex-col items-center justify-center py-8 md:py-0 border-b md:border-b-0 md:border-r border-indigo-50 dark:border-white/5 relative group-hover:bg-white/80 dark:group-hover:bg-white/5 transition-colors duration-500 shrink-0">
                                <span className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-slate-300 to-slate-400 dark:from-slate-700 dark:to-slate-600 group-hover:from-indigo-500 group-hover:to-fuchsia-500 transition-all duration-500">
                                    {endYear}
                                </span>
                                {/* <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 mt-2 group-hover:text-indigo-400 transition-colors">
                                    Diplômé
                                </span> */}
                            </div>

                            {/* Right: Content */}
                            <div className="p-8 flex-1 flex flex-col justify-center">
                                <div className="mb-4">
                                    <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors mb-2">
                                        {edu.degree}
                                    </h3>
                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 font-medium">
                                            <Award className="w-4 h-4 text-fuchsia-500" />
                                            <span>{edu.school}</span>
                                        </div>
                                        <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                                        <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                                            {edu.period}
                                        </span>
                                    </div>
                                </div>
                                
                                <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed border-l-2 border-slate-200 dark:border-slate-700 pl-4 group-hover:border-indigo-200 dark:group-hover:border-indigo-800 transition-colors">
                                    {edu.description}
                                </p>
                            </div>
                        </div>
                    </div>
                  );
                })}
            </div>
        </div>

      </div>
    </section>
  );
};

export default About;
