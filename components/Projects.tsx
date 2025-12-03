
import React, { useState, useEffect } from 'react';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import { ExternalLink, Github, FolderOpen, X, Calendar, Tag, Layers, ArrowRight, CheckCircle2, ListChecks } from 'lucide-react';

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Gestion du scroll du body quand la modale est ouverte
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  // Fermeture avec la touche ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <section id="projects" className="py-20 md:py-32 relative overflow-hidden">
      {/* Fluid background blobs */}
      <div className="absolute top-1/3 right-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-fuchsia-200/40 dark:bg-fuchsia-900/20 rounded-full blur-[80px] md:blur-[100px] -z-10 animate-blob mix-blend-multiply dark:mix-blend-screen"></div>
      <div className="absolute bottom-0 left-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-cyan-200/40 dark:bg-cyan-900/20 rounded-full blur-[80px] md:blur-[100px] -z-10 animate-blob animation-delay-2000 mix-blend-multiply dark:mix-blend-screen"></div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16 gap-6">
            <div className="w-full md:w-auto">
                <h2 className="text-4xl md:text-6xl font-bold mb-4 md:mb-6 tracking-tighter text-slate-900 dark:text-slate-100">
                    Mes <span className="text-gradient">Réalisations</span>
                </h2>
                <p className="text-slate-500 dark:text-slate-400 max-w-xl text-lg">
                    Une sélection de projets conçus avec précision et passion. Cliquez sur une carte pour voir les détails.
                </p>
            </div>
            <a href={PROJECTS[0].repoUrl} className="hidden md:flex items-center gap-2 text-indigo-600 dark:text-indigo-400 bg-white/50 dark:bg-slate-800/50 px-6 py-3 rounded-full hover:bg-white dark:hover:bg-slate-800 transition-colors border border-indigo-100 dark:border-indigo-900 shadow-sm font-medium">
                Voir GitHub <Github className="w-4 h-4" />
            </a>
        </div>

        {/* Grid des Projets */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <div 
              key={project.id} 
              onClick={() => setSelectedProject(project)}
              className="group glass-card rounded-[2rem] overflow-hidden relative flex flex-col hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-500 hover:-translate-y-2 bg-white/60 dark:bg-slate-800/60 border-white/80 dark:border-white/10 cursor-pointer"
            >
              
              {/* Image Area with Overlay */}
              <div className="relative h-64 overflow-hidden">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent opacity-60 z-10 md:group-hover:opacity-40 transition-opacity"></div>
                
                {/* Click Hint Overlay (Desktop) */}
                <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="bg-white/20 backdrop-blur-md border border-white/40 text-white px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        Voir détails
                    </span>
                </div>

                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform md:group-hover:scale-110 transition-transform duration-700 ease-out" 
                />
                
                {/* Floating Tech Tags inside Image */}
                <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
                   {project.technologies.slice(0,2).map((tech, tIdx) => (
                    <span key={tIdx} className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-indigo-900 dark:text-indigo-200 rounded-full shadow-lg">
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 2 && (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-slate-600 dark:text-slate-300 rounded-full shadow-lg">
                      +{project.technologies.length - 2}
                    </span>
                  )}
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6 md:p-8 flex-1 flex flex-col bg-gradient-to-b from-white/40 to-white/10 dark:from-slate-800/40 dark:to-slate-800/10">
                <div className="mb-4">
                   <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {project.title}
                   </h3>
                   <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed line-clamp-3">
                    {project.description}
                   </p>
                </div>
                
                <div className="mt-auto pt-6 flex items-center justify-between border-t border-indigo-50 dark:border-white/10">
                   <span className="text-slate-400 dark:text-slate-500 text-xs font-mono flex items-center gap-2">
                      <FolderOpen className="w-3 h-3" /> PROJET {project.id}
                   </span>
                   <ArrowRight className="w-5 h-5 text-indigo-400 -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Mobile only Github Link */}
        <div className="mt-10 text-center md:hidden">
             <a href={PROJECTS[0].repoUrl} className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 bg-white/50 dark:bg-slate-800/50 px-6 py-3 rounded-full border border-indigo-100 dark:border-indigo-900 shadow-sm font-medium">
                Voir tout sur GitHub <Github className="w-4 h-4" />
            </a>
        </div>
      </div>

      {/* --- PROJECT MODAL POPUP --- */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            
            {/* Backdrop */}
            <div 
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300"
                onClick={() => setSelectedProject(null)}
            ></div>

            {/* Modal Card */}
            <div className="relative w-full max-w-6xl max-h-[90vh] glass-card bg-white dark:bg-slate-900 border-white/50 dark:border-white/10 rounded-[2rem] shadow-2xl overflow-y-auto overflow-x-hidden animate-in zoom-in-95 duration-300 flex flex-col md:flex-row">
                
                {/* Close Button */}
                <button 
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 z-50 p-2 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-md border border-white/30 text-white md:text-slate-500 transition-colors"
                >
                    <X className="w-6 h-6" />
                </button>

                {/* Left Side: Image */}
                <div className="w-full md:w-1/2 h-64 md:h-auto relative shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent z-10 md:hidden"></div>
                    <img 
                        src={selectedProject.imageUrl} 
                        alt={selectedProject.title} 
                        className="w-full h-full object-cover"
                    />
                     {/* Mobile Title Overlay */}
                     <div className="absolute bottom-4 left-4 z-20 md:hidden">
                        <span className="px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded-full uppercase tracking-wider mb-2 inline-block">Projet {selectedProject.id}</span>
                        <h3 className="text-2xl font-bold text-white leading-tight">{selectedProject.title}</h3>
                     </div>
                </div>

                {/* Right Side: Details */}
                <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col bg-white/40 dark:bg-slate-800/40 backdrop-blur-3xl">
                    
                    {/* Desktop Header */}
                    <div className="hidden md:block mb-6">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 text-xs font-bold rounded-full uppercase tracking-wider border border-indigo-200 dark:border-indigo-800">
                                Projet {selectedProject.id}
                            </span>
                            <span className="flex items-center gap-1 text-xs font-medium text-slate-400 dark:text-slate-500">
                                <Calendar className="w-3 h-3" /> 2024
                            </span>
                        </div>
                        <h3 className="text-3xl font-bold text-slate-900 dark:text-slate-100 leading-tight">{selectedProject.title}</h3>
                    </div>

                    <div className="space-y-8 flex-grow overflow-y-auto pr-2 custom-scrollbar">
                        <div>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-2">
                                <Layers className="w-4 h-4 text-indigo-500" /> Description
                            </h4>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                                {selectedProject.long_description || selectedProject.description}
                            </p>
                        </div>

                        {selectedProject.features && selectedProject.features.length > 0 && (
                          <div>
                              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-2">
                                  <ListChecks className="w-4 h-4 text-emerald-500" /> Fonctionnalités Clés
                              </h4>
                              <ul className="grid gap-2">
                                  {selectedProject.features.map((feature, idx) => (
                                      <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300 bg-white/50 dark:bg-slate-700/30 p-2.5 rounded-lg border border-white/50 dark:border-white/5">
                                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                          <span>{feature}</span>
                                      </li>
                                  ))}
                              </ul>
                          </div>
                        )}

                        <div>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-2">
                                <Tag className="w-4 h-4 text-fuchsia-500" /> Technologies
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {selectedProject.technologies.map((tech, i) => (
                                    <span key={i} className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-700 border border-indigo-50 dark:border-slate-600 text-slate-700 dark:text-slate-200 text-sm font-medium shadow-sm">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="pt-8 mt-6 border-t border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row gap-4">
                         {selectedProject.demoUrl && (
                            <a href={selectedProject.demoUrl} target="_blank" rel="noreferrer" className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 flex items-center justify-center gap-2">
                                <ExternalLink className="w-5 h-5" /> Voir le site
                            </a>
                         )}
                         {selectedProject.repoUrl && (
                            <a href={selectedProject.repoUrl} target="_blank" rel="noreferrer" className="flex-1 bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-800 dark:text-white px-6 py-3.5 rounded-xl font-bold transition-all border border-slate-200 dark:border-slate-600 shadow-lg flex items-center justify-center gap-2">
                                <Github className="w-5 h-5" /> Code Source
                            </a>
                         )}
                    </div>

                </div>
            </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
