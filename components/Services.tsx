
import React from 'react';
import { SERVICES } from '../constants';
import { Layout, Server, Smartphone, Trello, CheckCircle2 } from 'lucide-react';

const Services: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'web': return <Layout className="w-8 h-8 text-white" />;
      case 'backend': return <Server className="w-8 h-8 text-white" />;
      case 'mobile': return <Smartphone className="w-8 h-8 text-white" />;
      case 'consulting': return <Trello className="w-8 h-8 text-white" />;
      default: return <Layout className="w-8 h-8 text-white" />;
    }
  };

  const getGradient = (index: number) => {
    const gradients = [
      'from-indigo-500 to-cyan-500',
      'from-fuchsia-500 to-indigo-500',
      'from-cyan-500 to-emerald-500',
      'from-violet-500 to-fuchsia-500'
    ];
    return gradients[index % gradients.length];
  };

  return (
    <section id="services" className="py-20 md:py-32 relative overflow-hidden">
        {/* Floating Background Blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-100/30 dark:bg-indigo-900/10 rounded-full blur-[100px] animate-blob mix-blend-multiply dark:mix-blend-screen -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-100/30 dark:bg-cyan-900/10 rounded-full blur-[80px] animate-blob animation-delay-4000 mix-blend-multiply dark:mix-blend-screen -z-10"></div>

        <div className="container mx-auto px-6">
            <div className="text-center mb-16 md:mb-24">
                <span className="inline-block px-4 py-1.5 rounded-full glass-button text-indigo-600 dark:text-indigo-300 text-xs font-bold uppercase tracking-widest mb-3 border border-indigo-100 dark:border-indigo-900">
                    Ce que je propose
                </span>
                <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-slate-900 dark:text-slate-100 mb-6">
                    Mes <span className="text-gradient">Services</span>
                </h2>
                <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
                    Des solutions sur mesure adaptées à vos besoins, de la conception architecturale au déploiement final.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 relative z-10">
                {SERVICES.map((service, index) => (
                    <div 
                        key={service.id} 
                        className="group glass-card p-8 rounded-[2.5rem] hover:-translate-y-2 transition-all duration-500 border border-white/60 dark:border-white/5 bg-white/40 dark:bg-slate-800/40 relative overflow-hidden"
                    >
                        {/* Decorative Background Glow */}
                        <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${getGradient(index)} opacity-10 blur-3xl rounded-full group-hover:scale-150 transition-transform duration-700`}></div>

                        <div className="relative z-10 flex flex-col h-full">
                            {/* Icon Bubble */}
                            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${getGradient(index)} flex items-center justify-center shadow-lg shadow-indigo-500/20 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                {getIcon(service.iconName)}
                            </div>

                            <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                {service.title}
                            </h3>
                            
                            <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed mb-8 flex-grow">
                                {service.description}
                            </p>

                            {/* Features List */}
                            <div className="space-y-3 pt-6 border-t border-indigo-50 dark:border-white/5">
                                {service.features.map((feature, idx) => (
                                    <div key={idx} className="flex items-center gap-3">
                                        <CheckCircle2 className={`w-5 h-5 flex-shrink-0 bg-gradient-to-br ${getGradient(index)} bg-clip-text text-transparent`} />
                                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
};

export default Services;
