import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site-config';
import { GRAPHIC_CONFIG } from '../../config/graphic-config';

export const GridDecoration = ({ className }: { className?: string }) => (
  <div className={`absolute pointer-events-none opacity-20 ${className}`}>
    <Plus size={16} />
  </div>
);

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen]);

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const getHref = (href: string) => {
    if (href.startsWith('#') && !isHome) {
      return `/${href}`;
    }
    if (href === '#projets') return '/projets';
    return href;
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-[70] flex justify-between items-center px-4 md:px-12 py-4 transition-colors duration-500 ${isOpen ? 'text-black bg-transparent border-transparent' : 'text-black bg-white/80 backdrop-blur-sm border-b border-gray-100'}`}>
        <Link to="/" className="text-xl font-bold tracking-tighter flex items-center gap-1 z-[70]">
          {SITE_CONFIG.brand.name.toLowerCase()}®
        </Link>
        <div className={`hidden md:flex items-center flex-1 justify-around px-8 lg:px-24 font-medium text-sm tracking-tight transition-opacity duration-300 ${isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          {SITE_CONFIG.navigation.map(link => (
            <Link key={link.label} to={getHref(link.href)} className="hover:text-text-secondary transition-colors flex items-start gap-0.5">
              {link.label}
              {link.label === 'Projets' && <span className="text-[10px] font-medium text-text-secondary leading-none">27</span>}
            </Link>
          ))}
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="interactive-target group outline-none z-[70] relative w-8 h-8 flex items-center justify-center hover:scale-110 transition-transform"
          aria-label="Toggle menu"
        >
          <div className="flex flex-col gap-1.5 w-6 items-end">
             <motion.div 
               animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} 
               className="h-[2px] bg-black w-full origin-center transition-all duration-300"
             />
             <motion.div 
               animate={isOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 0 }} 
               className="h-[2px] bg-black w-full origin-center transition-all duration-300"
             />
          </div>
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%', transition: { ...GRAPHIC_CONFIG.animations.transition, duration: 0.6 } }}
            transition={GRAPHIC_CONFIG.animations.transition}
            className="fixed top-0 left-0 w-full z-[60] bg-white text-black px-4 md:px-12 pt-32 pb-8 md:pb-12 flex flex-col shadow-[0_30px_60px_rgba(0,0,0,0.1)] md:rounded-b-[2.5rem] overflow-hidden max-h-screen overflow-y-auto"
          >
            <div className="flex flex-col items-center justify-center gap-4 py-8 md:py-12 mb-8 md:mb-16">
              {SITE_CONFIG.navigation.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  transition={{ delay: 0.2 + i * 0.1, ...GRAPHIC_CONFIG.animations.transition }}
                  className="overflow-hidden"
                >
                  <Link
                    to={getHref(link.href)}
                    onClick={() => setIsOpen(false)}
                    className="block text-6xl md:text-[7vw] font-medium leading-none tracking-tighter hover:text-text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, transition: { duration: 0.2 } }}
               transition={{ delay: 0.5, ...GRAPHIC_CONFIG.animations.transition }}
               className="flex flex-col md:flex-row justify-between items-center md:items-end w-full gap-10 md:gap-0 pt-8 mt-auto relative"
            >
                <div className="flex flex-col items-center md:items-start gap-2">
                    <p className="text-lg font-medium opacity-100">
                        <a href="tel:+33184601245" className="hover:text-text-secondary transition-colors">+33 (0)1 84 60 12 45</a>
                    </p>
                    <a href={`mailto:${SITE_CONFIG.footer.email}`} className="group flex flex-col hover:text-text-secondary transition-colors">
                        <div className="flex items-center gap-3">
                           <div className="bg-black text-white px-3 py-1 md:px-4 md:py-1.5 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform origin-left">
                              <Plus size={16} />
                           </div>
                           <span className="text-[28px] md:text-[34px] font-semibold tracking-tight">{SITE_CONFIG.footer.email}</span>
                        </div>
                        <div className="h-[2px] bg-black w-full mt-1.5 origin-left scale-x-100 group-hover:scale-x-95 transition-transform" />
                    </a>
                </div>

                <div className="flex gap-4 md:gap-8 text-base font-medium md:absolute md:left-1/2 md:-translate-x-1/2 mb-4 md:mb-0 md:bottom-2">
                    <a href="#privacy" className="hover:text-text-secondary text-black transition-colors underline-offset-4 decoration-1 decoration-black/20 hover:underline">Privacy Policy</a>
                    <a href="#terms" className="hover:text-text-secondary text-black transition-colors underline-offset-4 decoration-1 decoration-black/20 hover:underline">Terms of Service</a>
                </div>

                <div className="text-base font-medium text-text-secondary md:mb-2">
                    © {new Date().getFullYear()} {SITE_CONFIG.brand.name}® Studio
                </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export const Footer = () => {
  return (
    <>
      <footer id="contact" className="section-padding bg-white/50 backdrop-blur-sm text-black border-t border-gray-100 relative mt-16">
        <GridDecoration className="top-0 left-1/4 -translate-x-1/2 -translate-y-1/2" />
        <GridDecoration className="top-0 left-2/4 -translate-x-1/2 -translate-y-1/2" />
        <GridDecoration className="top-0 left-3/4 -translate-x-1/2 -translate-y-1/2" />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-24"
        >
          <div className="flex flex-col gap-10">
            <p className="text-[9px] font-mono font-bold text-text-secondary mt-1 uppercase tracking-widest">Prendre contact</p>
            <motion.a
              href={`mailto:${SITE_CONFIG.footer.email}`}
              whileHover={{ color: "var(--accent)" }}
              className="text-4xl md:text-5xl font-black underline underline-offset-[16px] decoration-1 decoration-black/10 transition-all leading-none italic tracking-tighter break-all"
            >
              {SITE_CONFIG.footer.email}
            </motion.a>
            <p className="text-xs text-text-secondary max-w-xs">Basés à Paris. On travaille avec des structures qui ont quelque chose à raconter, où qu'elles soient.</p>
          </div>

          <div className="flex flex-col gap-10">
            <p className="text-[9px] uppercase font-bold text-gray-300 tracking-[0.3em] font-mono">L’Exploration</p>
            <ul className="flex flex-col gap-4 text-4xl font-black tracking-tighter">
              {SITE_CONFIG.navigation.map(link => {
                const isProjects = link.label === 'Projets';
                return (
                  <li key={link.label}>
                    <Link
                      to={isProjects ? '/projets' : `/${link.href}`}
                      className="hover:text-text-secondary transition-colors block"
                    >
                      <motion.span whileHover={{ x: 10 }} className="inline-block">
                        {link.label}
                      </motion.span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex flex-col gap-10">
            <p className="text-[9px] uppercase font-bold text-gray-300 tracking-[0.3em] font-mono">Le Réseau</p>
            <ul className="flex flex-col gap-4 text-4xl font-black tracking-tighter">
              {SITE_CONFIG.footer.socials.map(social => (
                <li key={social.platform}>
                  <motion.a
                    href={social.url}
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-4 hover:text-text-secondary transition-colors"
                  >
                    {social.platform} <ArrowRight size={32} className="-rotate-45 text-accent" />
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <div className="flex flex-col md:flex-row justify-between items-end gap-12 pt-12 border-t border-gray-100 relative overflow-hidden">
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gray-100" />
          <motion.h2
            initial={{ y: 200 }}
            whileInView={{ y: 48 }}
            viewport={{ once: true }}
            transition={{ ...GRAPHIC_CONFIG.animations.transition, duration: 1.5 }}
            className="text-[25vw] font-black leading-[0.7] tracking-tighter opacity-100 select-none pointer-events-none"
          >
            horizon®
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex flex-col items-end gap-2 pb-12 self-end"
          >
            <span className="text-sm font-mono font-bold tracking-[0.5em] text-text-secondary uppercase">Studio</span>
            <span className="text-[9px] font-mono text-text-secondary uppercase">Propulsé par l’élégance</span>
          </motion.div>
        </div>
      </footer>
      <div className="bottom-blur-overlay" aria-hidden="true" />
    </>
  );
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {children}
      </main>
      <Footer />
    </>
  );
};
