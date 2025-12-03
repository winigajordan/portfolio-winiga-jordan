
import React, { useState, useEffect } from 'react';
import { ArrowRight, Github, Linkedin, Download, MousePointer2, Code, Sparkles, Terminal } from 'lucide-react';
import { DEV_NAME, DEV_BIO, SOCIAL_LINKS, RESUME_URL } from '../constants';

const Hero: React.FC = () => {
  const [textIndex, setTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  
  // Mots à faire défiler
  const roles = [
    "Applications Web Modernes",
    "Architectures Scalables",
    "Solutions Full Stack"
  ];

  useEffect(() => {
    const handleType = () => {
      const currentRole = roles[textIndex];
      
      if (isDeleting) {
        setDisplayedText(currentRole.substring(0, displayedText.length - 1));
      } else {
        setDisplayedText(currentRole.substring(0, displayedText.length + 1));
      }

      if (!isDeleting && displayedText === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayedText === '') {
        setIsDeleting(false);
        setTextIndex((prev) => (prev + 1) % roles.length);
      }
    };

    const timer = setTimeout(handleType, isDeleting ? 50 : 100);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, textIndex, roles]);

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-28 pb-20 lg:pt-32">
      
      {/* Liquid Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        <div className="absolute top-[-10%] left-[-10%] w-[300px] md:w-[800px] h-[300px] md:h-[800px] bg-blue-400/20 dark:bg-blue-600/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[60px] md:blur-[100px] animate-blob"></div>
        <div className="absolute top-[20%] right-[-20%] w-[250px] md:w-[600px] h-[250px] md:h-[600px] bg-cyan-300/30 dark:bg-cyan-600/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[60px] md:blur-[100px] animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-10%] left-[30%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-indigo-300/30 dark:bg-indigo-600/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[60px] md:blur-[80px] animate-blob animation-delay-4000"></div>
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 flex flex-col lg:grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* --- Text Content --- */}
        <div className="space-y-8 order-2 lg:order-1 text-center lg:text-left">
          
          {/* Premium Status Badge */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass-panel border-blue-200/50 dark:border-slate-700/50 shadow-lg shadow-blue-500/10 backdrop-blur-md transition-transform hover:scale-105 cursor-default mx-auto lg:mx-0">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.6)]"></span>
            </span>
            <span className="text-slate-600 dark:text-blue-200 text-[10px] md:text-xs font-bold uppercase tracking-widest">Disponible pour missions</span>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-lg md:text-2xl font-medium text-slate-500 dark:text-slate-400 flex items-center justify-center lg:justify-start gap-3">
              Bonjour, je suis <span className="w-8 md:w-12 h-[1px] bg-slate-300 dark:bg-slate-700 inline-block"></span>
            </h2>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-[0.9] text-slate-900 dark:text-white">
              {DEV_NAME.split(' ')[0]} <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-[length:200%_auto] animate-gradient">
                {DEV_NAME.split(' ')[1]}
              </span>
            </h1>
            
            {/* Typewriter Effect */}
            <div className="h-16 md:h-10 flex items-center justify-center lg:justify-start">
               <p className="text-lg md:text-3xl text-slate-600 dark:text-slate-300 font-light">
                 Je conçois des <br className="md:hidden" />
                 <span className="font-semibold text-blue-600 dark:text-blue-400 border-b-2 border-blue-400 pb-1">{displayedText}</span>
                 <span className="animate-pulse text-blue-600 dark:text-blue-400 ml-1">|</span>
               </p>
            </div>
          </div>

          <p className="text-slate-600 dark:text-slate-300 text-base md:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0 lg:border-l-4 border-blue-300 dark:border-blue-700 lg:pl-6">
            {DEV_BIO}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
            <a 
              href="#projects" 
              className="w-full sm:w-auto group relative px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-bold overflow-hidden shadow-xl shadow-blue-500/20 transition-all hover:scale-105 hover:shadow-blue-500/40 text-center"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
              <span className="relative flex items-center justify-center gap-3">
                Voir mes travaux <ArrowRight className="w-5 h-5" />
              </span>
            </a>
            <a 
              href="#contact" 
              className="w-full sm:w-auto px-8 py-4 glass-button text-slate-700 dark:text-slate-200 rounded-2xl font-bold transition-all hover:bg-white/60 dark:hover:bg-slate-700/60 flex items-center justify-center gap-3 group"
            >
              Me contacter
            </a>
          </div>

          <div className="flex items-center justify-center lg:justify-start gap-6 pt-6 border-t border-slate-200 dark:border-slate-800/50 w-full lg:w-max">
            <div className="flex gap-3">
                {[
                  { icon: Github, link: SOCIAL_LINKS.github },
                  { icon: Linkedin, link: SOCIAL_LINKS.linkedin }
                ].map((social, idx) => (
                  <a key={idx} href={social.link} className="p-3 rounded-xl glass-button hover:text-blue-600 dark:hover:text-blue-400 transition-all hover:-translate-y-1">
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
            </div>
            <a 
              href={RESUME_URL} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm font-bold text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-2 group"
            >
              <Download className="w-4 h-4 group-hover:animate-bounce" /> Télécharger CV
            </a>
          </div>
        </div>

        {/* --- Visual Composition (Right Side) --- */}
        <div className="relative order-1 lg:order-2 flex justify-center items-center perspective-1000 w-full">
           
           {/* Main Image Container - Scaled down on mobile */}
           <div className="relative w-[280px] h-[340px] md:w-[400px] md:h-[500px] lg:w-[450px] lg:h-[550px] group transform scale-90 md:scale-100">
             
             {/* Abstract Background Blobs behind image */}
             <div className="absolute top-10 -right-10 w-24 h-24 md:w-32 md:h-32 bg-cyan-400/30 rounded-full blur-2xl animate-pulse"></div>
             <div className="absolute -bottom-5 -left-5 w-32 h-32 md:w-40 md:h-40 bg-blue-400/30 rounded-full blur-2xl animate-pulse animation-delay-2000"></div>

             {/* Back Layer (Decorative) */}
             <div className="absolute inset-0 bg-slate-900/5 dark:bg-white/5 rounded-[3rem] rotate-6 scale-95 border border-slate-200/20 dark:border-white/10 backdrop-blur-sm transition-transform duration-700 group-hover:rotate-12"></div>
             
             {/* Main Glass Card with Image */}
             <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden glass-card shadow-2xl shadow-blue-500/20 transition-transform duration-500 group-hover:-rotate-2 group-hover:scale-105 bg-white/30 dark:bg-slate-800/30">
               
               <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent mix-blend-overlay z-10"></div>
               
               <img 
                 src="https://picsum.photos/800/1000?grayscale" 
                 alt={DEV_NAME} 
                 className="w-full h-full object-cover filter contrast-110 dark:brightness-90 transition-transform duration-1000 group-hover:scale-110" 
               />
               
               {/* Overlay Content inside Image */}
               <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white/90 via-white/50 to-transparent dark:from-slate-900/90 dark:via-slate-900/50 backdrop-blur-sm z-20 border-t border-white/20">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-blue-600 dark:text-blue-300 font-bold uppercase tracking-wider mb-1">Expertise</p>
                      <div className="flex gap-2">
                         <span className="w-2 h-2 rounded-full bg-blue-500 mt-1.5"></span>
                         <p className="text-sm font-medium text-slate-700 dark:text-slate-200">NestJS, Spring Boot, Angular, React</p>
                      </div>
                    </div>
                    <Sparkles className="text-cyan-500 w-6 h-6 animate-spin-slow" />
                  </div>
               </div>
             </div>

             {/* Floating Badge 1: Experience */}
             <div className="absolute top-8 -left-4 md:top-12 md:-left-12 glass-panel p-3 md:p-4 rounded-2xl shadow-xl border-l-4 border-l-blue-500 animate-float bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl max-w-[140px] md:max-w-[160px]">
                <div className="flex items-center gap-3 mb-1">
                   <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg text-blue-600 dark:text-blue-300">
                      <MousePointer2 className="w-4 h-4 md:w-5 md:h-5" />
                   </div>
                   <span className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-white">3+</span>
                </div>
                <p className="text-[10px] md:text-xs text-slate-500 dark:text-slate-400 font-medium leading-tight">Années d'expérience professionnelle</p>
             </div>

             {/* Floating Badge 2: Tech Stack (Bottom Right) */}
             <div className="absolute bottom-16 -right-6 md:bottom-20 md:-right-10 glass-panel p-3 md:p-4 rounded-2xl shadow-xl animate-float animation-delay-2000 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl">
                <div className="flex items-center gap-3">
                   <div className="flex -space-x-3">
                      <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-white dark:border-slate-700 flex items-center justify-center shadow-md">
                        <Code className="w-4 h-4 md:w-5 md:h-5 text-blue-500" />
                      </div>
                      <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-white dark:border-slate-700 flex items-center justify-center shadow-md">
                        <Terminal className="w-4 h-4 md:w-5 md:h-5 text-cyan-500" />
                      </div>
                   </div>
                   <div>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Full Stack</p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400">Maîtrise</p>
                   </div>
                </div>
             </div>

           </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-[30px] h-[50px] rounded-full border-2 border-slate-400 dark:border-slate-600 flex justify-center p-2">
          <div className="w-1 h-3 bg-blue-500 rounded-full animate-scroll"></div>
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        .animate-spin-slow {
            animation: spin 4s linear infinite;
        }
        @keyframes scroll {
            0% { transform: translateY(0); opacity: 1; }
            100% { transform: translateY(10px); opacity: 0; }
        }
        .animate-scroll {
            animation: scroll 1.5s cubic-bezier(0.65, 0, 0.35, 1) infinite;
        }
        @keyframes gradient {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
        .animate-gradient {
            animation: gradient 6s ease infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
