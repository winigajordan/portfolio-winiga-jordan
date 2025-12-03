
import React, { useState, useRef, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Loader2, ShieldCheck, RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';
import emailjs from '@emailjs/browser';

const Contact: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });

  // --- CAPTCHA STATE ---
  const [captcha, setCaptcha] = useState({ num1: 0, num2: 0 });
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaError, setCaptchaError] = useState(false);

  // Générer un nouveau captcha aléatoire
  const generateCaptcha = () => {
    const n1 = Math.floor(Math.random() * 10) + 1; // 1 à 10
    const n2 = Math.floor(Math.random() * 10) + 1; // 1 à 10
    setCaptcha({ num1: n1, num2: n2 });
    setCaptchaInput('');
    setCaptchaError(false);
  };

  // Initialisation du captcha au chargement
  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // --- VERIFICATION CAPTCHA ---
    const expectedAnswer = captcha.num1 + captcha.num2;
    if (parseInt(captchaInput) !== expectedAnswer) {
      setCaptchaError(true);
      setStatus({ type: 'error', message: 'Le calcul de vérification est incorrect.' });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: null, message: '' });
    setCaptchaError(false);

    // --- CONFIGURATION EMAILJS ---
    // 1. Créez un compte sur https://www.emailjs.com/
    // 2. Créez un Service (ex: Gmail) et un Template
    // 3. Remplacez les valeurs ci-dessous par les vôtres :
    const SERVICE_ID: string = 'service_ajloy6o'; // ex: 'service_xyz'
    const TEMPLATE_ID: string = 'template_gevmwy6'; // ex: 'template_abc'
    const PUBLIC_KEY: string = 'OXXBUjKbgbQd7slmI';   // ex: 'user_123456'

    // Si vous n'avez pas encore configuré, on simule un succès pour ne pas casser la démo
    if (SERVICE_ID === 'YOUR_SERVICE_ID') {
        setTimeout(() => {
            setStatus({ type: 'success', message: 'Message envoyé (Simulation) ! Configurez EmailJS pour le recevoir réellement.' });
            setFormData({ name: '', email: '', subject: '', message: '' });
            setIsSubmitting(false);
            generateCaptcha(); // Reset captcha après succès
        }, 1500);
        return;
    }

    // Préparation des données formatées selon votre demande
    const templateParams = {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: `Nom complet : ${formData.name}
Email : ${formData.email}
Objet : ${formData.subject}
Message : 
${formData.message}`
    };

    // Utilisation de .send() au lieu de .sendForm() pour passer les paramètres formatés
    emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
      .then((result) => {
          console.log(result.text);
          setStatus({ type: 'success', message: 'Message envoyé avec succès ! Je vous répondrai très vite.' });
          setFormData({ name: '', email: '', subject: '', message: '' });
          generateCaptcha(); // Reset captcha après succès
      }, (error) => {
          console.log(error.text);
          setStatus({ type: 'error', message: 'Une erreur est survenue. Veuillez réessayer ou m\'écrire directement par email.' });
      })
      .finally(() => {
          setIsSubmitting(false);
      });
  };

  return (
    <section id="contact" className="py-20 md:py-32 relative overflow-hidden">
      {/* Bottom glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-indigo-200/40 dark:bg-indigo-900/30 blur-[120px] -z-10 mix-blend-multiply dark:mix-blend-screen"></div>
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 md:mb-6 tracking-tighter text-slate-900 dark:text-slate-100">Restons en <span className="text-gradient">Contact</span></h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg">
             Un projet en tête ? Je suis toujours à l'écoute de nouvelles opportunités.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8 md:gap-12 items-start md:items-center">
          
          {/* Info Side */}
          <div className="space-y-6 md:space-y-8 order-2 lg:order-1">
             <div className="glass-card p-6 md:p-8 rounded-3xl space-y-6 md:space-y-8 bg-white/60 dark:bg-slate-800/60 border-white/80 dark:border-white/10">
                
                <div className="flex items-center gap-4 md:gap-6">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-900/50 flex items-center justify-center border border-indigo-100 dark:border-indigo-800 shadow-sm shrink-0">
                       <Mail className="w-5 h-5 md:w-6 md:h-6 text-indigo-600 dark:text-indigo-300" />
                    </div>
                    <div className="overflow-hidden">
                       <h4 className="text-xs md:text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Email</h4>
                       <a href={`mailto:${SOCIAL_LINKS.email}`} className="text-lg md:text-xl font-bold text-slate-800 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors truncate block font-sans">{SOCIAL_LINKS.email}</a>
                    </div>
                </div>

                <div className="flex items-center gap-4 md:gap-6">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-teal-50 dark:bg-teal-900/50 flex items-center justify-center border border-teal-100 dark:border-teal-800 shadow-sm shrink-0">
                       <Phone className="w-5 h-5 md:w-6 md:h-6 text-teal-600 dark:text-teal-300" />
                    </div>
                    <div>
                       <h4 className="text-xs md:text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Téléphone</h4>
                       <p className="text-lg md:text-xl font-bold text-slate-800 dark:text-slate-100 font-sans">{SOCIAL_LINKS.phone}</p>
                    </div>
                </div>

                <div className="flex items-center gap-4 md:gap-6">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-cyan-50 dark:bg-cyan-900/50 flex items-center justify-center border border-cyan-100 dark:border-cyan-800 shadow-sm shrink-0">
                       <MapPin className="w-5 h-5 md:w-6 md:h-6 text-cyan-600 dark:text-cyan-300" />
                    </div>
                    <div>
                       <h4 className="text-xs md:text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Localisation</h4>
                       <p className="text-lg md:text-xl font-bold text-slate-800 dark:text-slate-100 font-sans">Dakar, Sénégal</p>
                    </div>
                </div>
             </div>

             <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-br from-indigo-600 to-teal-600 text-white relative overflow-hidden shadow-xl shadow-indigo-500/20">
                <div className="relative z-10">
                    <h4 className="text-xl md:text-2xl font-bold mb-2 tracking-tight">Discutons de vive voix</h4>
                    <p className="text-indigo-50 mb-6 opacity-90 text-sm md:text-base font-medium">Réservez un créneau pour discuter de vos besoins en développement.</p>
                    <a href={`mailto:${SOCIAL_LINKS.email}`} className="inline-block bg-white text-indigo-700 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors shadow-lg w-full md:w-auto text-center">
                        Me Contacter
                    </a>
                </div>
                {/* Decorative circles */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
                <div className="absolute bottom-10 right-20 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
            </div>
          </div>

          {/* Form Side - Crystal Glass */}
          <form ref={formRef} onSubmit={handleSubmit} className="order-1 lg:order-2 glass-card p-6 md:p-10 rounded-3xl space-y-5 md:space-y-6 border border-white dark:border-white/10 shadow-xl shadow-slate-200/50 dark:shadow-black/50 relative bg-white/50 dark:bg-slate-800/50 backdrop-blur-3xl">
            
            {status.message && (
                <div className={`p-4 rounded-xl text-sm font-medium flex items-center gap-2 ${status.type === 'success' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200' : 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200'}`}>
                    {status.type === 'success' ? <CheckCircle2 className="w-5 h-5"/> : <AlertCircle className="w-5 h-5"/>}
                    {status.message}
                </div>
            )}

            <div className="relative space-y-4 md:space-y-5">
                <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 ml-1">Nom complet</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-white/80 dark:bg-slate-900/60 border border-indigo-100 dark:border-indigo-900/30 rounded-xl px-5 py-3 md:py-4 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 focus:shadow-lg transition-all placeholder:text-slate-400 font-medium"
                        placeholder="Votre Nom"
                    />
                </div>
                <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 ml-1">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-white/80 dark:bg-slate-900/60 border border-indigo-100 dark:border-indigo-900/30 rounded-xl px-5 py-3 md:py-4 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 focus:shadow-lg transition-all placeholder:text-slate-400 font-medium"
                        placeholder="votre@email.com"
                    />
                </div>
                <div className="space-y-2">
                    <label htmlFor="subject" className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 ml-1">Objet</label>
                    <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full bg-white/80 dark:bg-slate-900/60 border border-indigo-100 dark:border-indigo-900/30 rounded-xl px-5 py-3 md:py-4 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 focus:shadow-lg transition-all placeholder:text-slate-400 font-medium"
                        placeholder="Demande de devis / Recrutement..."
                    />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 ml-1">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full bg-white/80 dark:bg-slate-900/60 border border-indigo-100 dark:border-indigo-900/30 rounded-xl px-5 py-3 md:py-4 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 focus:shadow-lg transition-all resize-none placeholder:text-slate-400 font-medium"
                    placeholder="Bonjour, je souhaite discuter d'un projet..."
                  ></textarea>
                </div>

                {/* --- TECH SECURITY CAPTCHA --- */}
                <div className={`relative overflow-hidden rounded-2xl border transition-all duration-300 p-5 ${
                  captchaError 
                    ? 'bg-red-50/50 border-red-200 dark:bg-red-900/10 dark:border-red-800' 
                    : 'bg-indigo-50/30 dark:bg-indigo-900/10 border-indigo-100 dark:border-indigo-500/20'
                }`}>
                    {/* Abstract Security Pattern Background */}
                    <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '16px 16px' }}></div>

                    <div className="relative flex flex-col sm:flex-row items-center justify-between gap-4">
                        
                        {/* Label & Icon */}
                        <div className="flex items-center gap-3 w-full sm:w-auto">
                            <div className="p-2.5 bg-white dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 rounded-xl shadow-sm border border-indigo-50 dark:border-indigo-500/30">
                              <ShieldCheck className="w-5 h-5" />
                            </div>
                            <div className="flex flex-col">
                              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Vérification humaine</span>
                            </div>
                        </div>

                        {/* Interactive Zone */}
                        <div className="flex items-center gap-2 bg-white dark:bg-slate-900 p-1.5 rounded-xl border border-indigo-100 dark:border-slate-700 shadow-sm w-full sm:w-auto">
                            
                            {/* The Problem */}
                            <div className="flex items-center gap-1 px-3 text-slate-500 dark:text-slate-400 font-mono text-sm font-bold select-none border-r border-slate-100 dark:border-slate-800 pr-3">
                                <span>{captcha.num1}</span>
                                <span className="text-indigo-400">+</span>
                                <span>{captcha.num2}</span>
                                <span className="text-indigo-400">=</span>
                            </div>

                            {/* Input */}
                            <input 
                                type="number" 
                                value={captchaInput}
                                onChange={(e) => {
                                    setCaptchaInput(e.target.value);
                                    setCaptchaError(false);
                                }}
                                placeholder="?"
                                className="w-16 bg-transparent text-center font-bold text-slate-800 dark:text-white outline-none placeholder:text-slate-300 dark:placeholder:text-slate-600"
                            />

                            {/* Refresh Button */}
                            <button 
                                type="button" 
                                onClick={generateCaptcha}
                                className="p-2 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-slate-800 rounded-lg transition-all"
                                title="Nouveau calcul"
                            >
                                <RefreshCw className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                    
                    {captchaError && (
                      <div className="absolute bottom-2 left-0 w-full text-center sm:text-left sm:static sm:mt-2 animate-in slide-in-from-top-1 fade-in">
                         <p className="text-red-500 dark:text-red-400 text-xs font-bold ml-1 flex items-center gap-1 justify-center sm:justify-start">
                           <AlertCircle className="w-3 h-3" /> Résultat incorrect
                         </p>
                      </div>
                    )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group"
                >
                  {isSubmitting ? <><Loader2 className="w-5 h-5 animate-spin" /> Envoi en cours...</> : <>Envoyer le message <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></>}
                </button>
            </div>
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;
