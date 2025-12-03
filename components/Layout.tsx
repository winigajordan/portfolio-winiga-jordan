
import React, { useState, useEffect } from 'react';
import { Menu, X, Code2 } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#home' },
    { name: 'À Propos', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projets', href: '#projects' },
  ];

  return (
    <div className="flex flex-col min-h-screen relative">
      {/* Floating Navigation Pill */}
      <header 
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 w-[90%] md:w-auto rounded-full border ${
          isScrolled 
            ? 'glass-card py-3 px-6 border-white/40 dark:border-white/10 shadow-xl shadow-indigo-500/5' 
            : 'bg-transparent border-transparent py-4 px-4'
        }`}
      >
        <div className="flex justify-between items-center md:gap-24 w-full">
          {/* Logo Icon Only */}
          <a href="#" className="flex items-center gap-2 text-lg font-bold text-slate-800 dark:text-slate-100 group">
            <div className="p-2 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">
                <Code2 className="text-white w-5 h-5" />
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="px-5 py-2 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-slate-800 rounded-full transition-all text-sm font-medium"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className="ml-2 px-6 py-2.5 bg-indigo-600 text-white text-sm font-bold rounded-full transition-all hover:shadow-lg hover:shadow-indigo-500/30 hover:scale-105 hover:bg-indigo-700"
            >
              Contact
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 p-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl flex flex-col justify-center items-center gap-8 animate-in fade-in duration-200">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-3xl font-light text-slate-800 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
            <a 
            href="#contact" 
            onClick={() => setMobileMenuOpen(false)}
            className="mt-4 px-10 py-4 bg-indigo-600 text-white text-xl font-bold rounded-full shadow-xl shadow-indigo-500/30 active:scale-95 transition-transform"
          >
            Contact
          </a>
        </div>
      )}

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-white/50 dark:bg-slate-900/50 pt-20 pb-10 border-t border-slate-200 dark:border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-200 dark:via-indigo-900 to-transparent"></div>
        <div className="container mx-auto px-6 text-center text-slate-500 dark:text-slate-400 text-sm relative z-10">
          <p className="mb-2">© {new Date().getFullYear()} <span className="text-slate-700 dark:text-slate-200 font-medium">Portfolio</span>.</p>
          <p className="text-xs opacity-60">Design Light Liquid Glass</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
