import { useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Star, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site-config';
import { GRAPHIC_CONFIG } from '../config/graphic-config';
import { GridDecoration } from '../components/layout/Layout';
import { ProjectsPreview } from '../components/home/ProjectsPreview';
import heroPortrait from '../assets/hero-portrait.png';

// --- Hero Section ---
const Hero = () => {
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();

  const bgY = useTransform(scrollY, [0, 800], [0, 200]);
  const textY = useTransform(scrollY, [0, 800], [0, -100]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative min-h-[90vh] w-full flex flex-col bg-white overflow-hidden">
      <motion.div
        style={{ y: shouldReduceMotion ? 0 : bgY }}
        className="absolute inset-x-4 md:inset-x-8 top-8 bottom-8 rounded-3xl overflow-hidden z-0 bg-black"
      >
        <motion.img
          src={heroPortrait}
          alt="Portrait créatif Horizon Studio"
          className="w-full h-full object-cover opacity-70"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      </motion.div>

      <div className="relative z-10 px-container flex-1 flex flex-col justify-between py-20 text-white">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <motion.div
            style={{ y: shouldReduceMotion ? 0 : textY, opacity }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...GRAPHIC_CONFIG.animations.transition, duration: 1.2 }}
          >
            <h1 className="text-[18vw] md:text-[14vw] font-black leading-[0.8] tracking-tighter mix-blend-difference mt-8">
              horizon®<br />
              <span className="opacity-0 italic font-light">Studio</span>
            </h1>
          </motion.div>

          <div className="md:pt-12 flex flex-col gap-2 text-right self-end md:self-start mix-blend-difference">
            {SITE_CONFIG.services.map((s, i) => (
              <motion.span
                key={s.title}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.1, duration: 0.8, ease: "easeOut" }}
                className="text-[10px] md:text-sm font-mono uppercase tracking-widest text-gray-200"
              >
                {s.title}
              </motion.span>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-end gap-12 mt-32 md:mt-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="max-w-md"
          >
            <p className="text-xl md:text-3xl font-medium leading-tight tracking-tight">
              {SITE_CONFIG.brand.slogan}
            </p>
            <p className="mt-6 text-[10px] text-gray-200 uppercase tracking-[0.3em] font-mono">© {new Date().getFullYear()} Studio créatif Paris</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 1.5, ...GRAPHIC_CONFIG.animations.spring }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="bg-white text-black p-4 rounded-2xl shadow-2xl flex gap-4 items-center cursor-pointer"
          >
            <div className="w-16 h-20 rounded-xl overflow-hidden bg-gray-100">
              <motion.img
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
                src={SITE_CONFIG.team.founder.image}
                className="w-full h-full object-cover"
                alt={SITE_CONFIG.team.founder.name}
              />
            </div>
            <div>
              <p className="text-[9px] uppercase font-semibold text-gray-200 tracking-widest">{SITE_CONFIG.team.founder.role}</p>
              <p className="text-base font-semibold">{SITE_CONFIG.team.founder.name}</p>
              <a 
                href={`mailto:${SITE_CONFIG.footer.email}`}
                className="mt-3 py-1.5 px-5 bg-black text-white rounded-full text-[10px] font-semibold flex items-center gap-2 group hover:gap-4 transition-all"
              >
                {SITE_CONFIG.team.founder.cta} <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// --- About Section ---
const About = () => {
  return (
    <section id="studio" className="section-padding bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-16 md:mb-24">
          {SITE_CONFIG.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="flex flex-col gap-4"
            >
              <span className="text-5xl md:text-8xl font-black tracking-tighter leading-none">
                {stat.value}
              </span>
              <p className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-text-secondary leading-relaxed max-w-[160px]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="w-full h-px bg-gray-100 mb-16 md:mb-24" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
          <div className="md:col-span-3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-xl font-black tracking-tighter">
                {SITE_CONFIG.brand.name.toLowerCase()}®
              </p>
              <p className="text-[10px] md:text-xs text-text-secondary mt-4 leading-relaxed font-mono uppercase tracking-wider max-w-[180px]">
                {SITE_CONFIG.brand.foundingYear} — {SITE_CONFIG.brand.location}
              </p>
            </motion.div>
          </div>

          <div className="md:col-span-9">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...GRAPHIC_CONFIG.animations.transition, duration: 1 }}
            >
              <h3 className="text-3xl md:text-6xl font-bold tracking-tighter leading-[1.05] mb-8 md:mb-16">
                Votre travail est exceptionnel.{' '}
                <span className="text-text-secondary">Est-ce que ça se voit ?</span>
              </h3>

              <div className="space-y-10 text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl border-l border-gray-100 pl-8 md:pl-12">
                <p>
                  Vous tenez un café céramique dans le 11e, un atelier de yoga à Belleville,
                  une épicerie lente dans le Marais. L'espace est soigné. Les gens qui entrent
                  comprennent tout de suite. En ligne, quelque chose se perd.
                </p>
                <p>
                  On construit des identités de marque pour des structures qui ont du fond.
                  Direction artistique, photographie éditoriale, design graphique, site web.
                  Pas en silo — en un seul projet, pensé d'un bout à l'autre, par les mêmes mains.
                </p>
                <p>
                  Ce qu'on cherche à chaque fois : que votre image soit aussi juste que ce que
                  vous faites. Que quelqu'un qui tombe sur votre site depuis un café du Marais
                  comprenne en dix secondes pourquoi vous, et pas un autre.
                </p>

                <motion.a
                  href={`mailto:${SITE_CONFIG.footer.email}`}
                  whileHover={{ x: 10 }}
                  className="inline-flex items-center gap-4 text-xs font-semibold uppercase tracking-widest group text-left pt-8 text-black opacity-100"
                >
                  On en parle ?
                  <div className="w-12 h-12 rounded-full border border-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                    <ArrowRight size={16} />
                  </div>
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <GridDecoration className="bottom-0 left-1/4 -translate-x-1/2 translate-y-1/2" />
    </section>
  );
};

// --- Services Section ---
const ServiceItem = ({ id, title, description, categories }: { id: string, title: string, description: string, categories: string[] }) => {
  const [isOpen, setIsOpen] = useState(id === "001");

  return (
    <div className="border-t border-white/5 py-12 first:border-none">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-start md:items-center justify-between group text-left"
      >
        <div className="flex flex-col md:flex-row md:items-center gap-12 flex-1">
          <span className="text-[10px] font-mono text-text-secondary">({id})</span>

          <div className="flex-1 flex flex-col md:flex-row md:items-center gap-12">
            <AnimatePresence mode="wait">
              {isOpen && (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, x: -20, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -20, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 200, damping: 25 }}
                  className="w-32 h-20 rounded-xl overflow-hidden hidden md:block grayscale hover:grayscale-0 transition-all duration-700"
                >
                  <img
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=500&auto=format&fit=crop"
                    className="w-full h-full object-cover"
                    alt={title}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex-1">
              <h3 className="text-3xl md:text-5xl font-bold tracking-tighter transition-all duration-500 group-hover:pl-4">{title}</h3>
              <AnimatePresence>
                {isOpen && (
                  <motion.p
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: "auto", marginTop: 16 }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    className="text-gray-500 max-w-md text-sm md:text-base leading-relaxed overflow-hidden"
                  >
                    {description}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="hidden lg:flex flex-wrap gap-2 max-w-sm justify-end">
            <p className="text-[9px] uppercase font-mono text-text-secondary w-full text-right mb-2 tracking-widest">Expertises</p>
            {categories.map((cat, i) => (
              <motion.span
                key={cat}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="px-3 py-1 bg-white/5 hover:bg-accent hover:text-black transition-colors text-[9px] uppercase font-bold rounded-full border border-white/10"
              >
                {cat}
              </motion.span>
            ))}
          </div>
        </div>

        <div className={`w-12 h-12 rounded-full border border-white/10 flex items-center justify-center transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-black ${isOpen ? 'rotate-180 bg-accent text-black border-accent' : ''}`}>
          {isOpen ? <Minus size={14} /> : <Plus size={14} />}
        </div>
      </button>
    </div>
  );
};

// --- Testimonials ---
const Testimonials = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.3 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: GRAPHIC_CONFIG.animations.spring }
  };

  return (
    <section className="section-padding bg-gray-100 flex flex-col gap-12 relative overflow-hidden">
      <GridDecoration className="top-0 left-0 -translate-x-1/2 -translate-y-1/2" />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="flex flex-col md:flex-row justify-between items-start gap-12 relative z-10"
      >
        <div className="flex items-center gap-2">
          <div className="p-1 bg-black rounded-full"><Plus size={10} className="text-white" /></div>
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-secondary font-mono">Ce qu'ils en disent</span>
        </div>
        <h2 className="text-[15vw] md:text-[12vw] font-black leading-none tracking-tighter">Paroles<span className="text-accent">.</span></h2>
        <span className="text-2xl font-bold text-text-secondary self-end font-mono">003</span>
      </motion.div>

      <motion.div variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-stretch relative z-10">
        <motion.div variants={itemVariants} className="bg-white p-8 rounded-3xl flex flex-col justify-between h-80 md:h-[550px] border border-gray-200 group overflow-hidden">
          <div>
            <p className="text-8xl font-black leading-[0.8] tracking-tighter">4.9<span className="text-xl text-text-secondary ml-2">/5</span></p>
            <p className="mt-8 text-sm font-medium text-text-secondary leading-relaxed uppercase tracking-wider font-mono text-[10px]">Satisfaction moyenne sur l’ensemble des collaborations 2024-2025.</p>
          </div>
          <button className="w-full py-4 bg-black text-white rounded-full font-bold text-xs uppercase tracking-widest hover:bg-gray-800 transition-colors">Laisser un avis</button>
        </motion.div>

        {/* ... Testimonial Cards ... */}
        <motion.div variants={itemVariants} whileHover={{ y: -8 }} className="bg-white p-8 rounded-3xl flex flex-col h-80 md:h-[550px] border border-gray-200 transition-all duration-500 hover:shadow-xl group">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-gray-100 overflow-hidden"><img src="https://i.pravatar.cc/150?u=1" className="w-full h-full grayscale" /></div>
            <div>
              <p className="text-xs font-bold">Clémence Roche</p>
              <p className="text-[10px] font-mono text-text-secondary uppercase">Atelier Maison</p>
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <div className="flex gap-1 text-accent mb-6"><Star size={10} fill="currentColor" /><Star size={10} /><Star size={10} /><Star size={10} /><Star size={10} /></div>
            <p className="text-2xl font-semibold italic leading-tight">“Une approche d’une rare justesse. Le studio a su capter l’invisible pour le rendre mémorable.”</p>
          </div>
        </motion.div>
        
        <motion.div variants={itemVariants} whileHover={{ y: -8 }} className="bg-white p-8 rounded-3xl flex flex-col h-80 md:h-[550px] border border-gray-200  hover:shadow-xl group">
          <div className="flex-1 flex flex-col justify-center">
            <p className="text-3xl font-semibold tracking-tighter">“Plus qu’un studio, un véritable partenaire créatif qui comprend les enjeux de demain.”</p>
            <div className="flex gap-1 text-accent mt-6"><Star size={10} fill="currentColor" /><Star size={10} /><Star size={10} /><Star size={10} /><Star size={10} /></div>
          </div>
          <div className="flex items-center gap-3 pt-8 mt-auto border-t border-gray-100">
            <div className="w-10 h-10 rounded-xl bg-gray-100 overflow-hidden"><img src="https://i.pravatar.cc/150?u=2" className="w-full h-full grayscale" /></div>
            <div><p className="text-xs font-bold">Marc-Antoine Valet</p><p className="text-[10px] font-mono text-text-secondary uppercase">L’Hôtel Particulier</p></div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} whileHover={{ y: -8 }} className="bg-white p-8 rounded-3xl flex flex-col h-80 md:h-[550px] border border-gray-200 transition-all duration-500 hover:shadow-xl group">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-gray-100 overflow-hidden"><img src="https://i.pravatar.cc/150?u=3" className="w-full h-full grayscale" /></div>
            <div><p className="text-xs font-bold">Sophie Laurent</p><p className="text-[10px] font-mono text-text-secondary uppercase">Curator</p></div>
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <div className="flex gap-1 text-accent mb-6"><Star size={10} fill="currentColor" /><Star size={10} /><Star size={10} /><Star size={10} /><Star size={10} /></div>
            <p className="text-2xl font-semibold italic leading-tight">“L’esthétique Horizon est devenue notre signature. Un travail d’orfèvre moderne.”</p>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
};

// --- Exported Home Page ---
export const HomePage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col w-full" 
    >
      <Hero />
      
      <div className="relative border-b border-gray-100">
        <GridDecoration className="top-0 left-0 -translate-x-1/2 -translate-y-1/2" />
        <GridDecoration className="top-0 left-1/4 -translate-x-1/2 -translate-y-1/2" />
        <GridDecoration className="top-0 left-2/4 -translate-x-1/2 -translate-y-1/2" />
        <GridDecoration className="top-0 left-3/4 -translate-x-1/2 -translate-y-1/2" />
        <GridDecoration className="top-0 left-full -translate-x-1/2 -translate-y-1/2" />
      </div>

      <About />
      
      <ProjectsPreview />

      <section id="services" className="px-4 md:px-8 pb-8 bg-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ ...GRAPHIC_CONFIG.animations.transition, duration: 1 }}
          className="section-padding bg-black text-white rounded-[2.5rem] relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent opacity-5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />

          <div className="mb-16 flex flex-col md:flex-row justify-between items-end gap-12">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 }}>
              <div className="flex items-center gap-2 mb-8">
                <div className="p-1 bg-accent rounded-full"><Plus size={10} className="text-black" /></div>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-secondary font-mono">Expertises</span>
              </div>
              <h2 className="text-7xl md:text-[12vw] font-black leading-[0.8] tracking-tighter">Services<span className="text-white/10 ml-4 font-normal tracking-tight text-[5vw] align-top font-mono">(03)</span></h2>
            </motion.div>
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.4 }} className="max-w-xs text-sm text-text-secondary leading-relaxed italic">
              Chaque offre est taillée pour que votre image tienne dans le temps — sans silos, sans prestataires multiples.
            </motion.p>
          </div>

          <div className="flex flex-col">
            {SITE_CONFIG.services.map((service, i) => (
              <motion.div key={service.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.8 }}>
                <ServiceItem {...service} />
              </motion.div>
            ))}
          </div>

          <motion.a
            href={`mailto:${SITE_CONFIG.footer.email}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-16 py-5 px-14 bg-accent text-black font-semibold rounded-full text-xs uppercase tracking-widest inline-block hover:bg-accent transition-colors"
          >
            Parler de votre projet
          </motion.a>
        </motion.div>
      </section>

      <Testimonials />
    </motion.div>
  );
};
