import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Plus } from 'lucide-react';
import { SITE_CONFIG } from '../config/site-config';
import { GRAPHIC_CONFIG } from '../config/graphic-config';
import { GridDecoration } from '../components/layout/Layout';

export const ProjectDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { scrollY } = useScroll();

  // Find project
  const project = SITE_CONFIG.projects.find(p => p.slug === slug);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [project]);

  if (!project) {
    navigate('/projets', { replace: true });
    return null;
  }

  // Find next project
  const currentIndex = SITE_CONFIG.projects.findIndex(p => p.slug === slug);
  const nextProject = SITE_CONFIG.projects[(currentIndex + 1) % SITE_CONFIG.projects.length];

  // Hero parallax
  const bgY = useTransform(scrollY, [0, 1000], [0, 300]);
  const textY = useTransform(scrollY, [0, 800], [0, -100]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white min-h-screen" 
    >
      {/* Full bleed Hero */}
      <section className="relative h-screen w-full overflow-hidden bg-black text-white">
        <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
           <img 
             src={project.image} 
             alt={project.title} 
             className="w-full h-full object-cover opacity-60"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        </motion.div>
        
        <div className="relative z-10 px-4 md:px-12 pb-20 pt-40 h-full flex flex-col justify-between">
           <motion.div
             initial={{ opacity: 0, y: -20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.5 }}
             className="self-end"
           >
             <Link to="/projets" className="text-[10px] uppercase tracking-widest font-mono font-bold hover:text-accent transition-colors">
               ← Retour aux projets
             </Link>
           </motion.div>

           <motion.div
             style={{ y: textY }}
             initial={{ opacity: 0, y: 40 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ ...GRAPHIC_CONFIG.animations.transition, delay: 0.2 }}
           >
              <div className="mb-4 text-accent font-mono uppercase tracking-widest text-[10px] md:text-sm font-bold">
                 {project.categories.join(' — ')}
              </div>
              <h1 className="text-[15vw] md:text-[12vw] font-black leading-[0.8] tracking-tighter mix-blend-difference">
                 {project.title.replace('.', '')}<span className="text-accent">.</span>
              </h1>
           </motion.div>
        </div>
      </section>

      {/* Information Row */}
      <section className="border-b border-gray-100 relative">
        <GridDecoration className="top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 px-4 md:px-12 py-16">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-widest font-mono text-text-secondary">Client</span>
            <span className="font-bold">{project.client}</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-widest font-mono text-text-secondary">Année</span>
            <span className="font-bold">{project.year}</span>
          </div>
          <div className="flex flex-col gap-2 col-span-2 md:col-span-2">
             <span className="text-[10px] uppercase tracking-widest font-mono text-text-secondary">Expertises</span>
             <div className="flex flex-wrap gap-2">
               {project.categories.map(cat => (
                 <span key={cat} className="px-3 py-1 bg-gray-100 rounded-full text-xs font-semibold">{cat}</span>
               ))}
             </div>
          </div>
        </div>
      </section>

      {/* Intro Text */}
      <section className="px-4 md:px-12 py-24 max-w-screen-xl mx-auto relative relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-16">
           <div className="md:col-span-5 flex flex-col items-start gap-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1 bg-black rounded-full"><Plus size={10} className="text-white" /></div>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-secondary font-mono">Le Défi</span>
              </div>
              <p className="text-xl md:text-3xl font-medium leading-tight tracking-tight text-gray-400">
                {project.challenge}
              </p>
           </div>
           
           <div className="md:col-span-7 flex flex-col items-start gap-4 md:pt-24">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1 bg-black rounded-full"><Plus size={10} className="text-white" /></div>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-secondary font-mono">L'Approche</span>
              </div>
              <p className="text-lg md:text-2xl leading-relaxed text-black font-medium">
                {project.result}
              </p>
           </div>
        </div>
      </section>

      {/* Masonry / Asymmetric Image Grid */}
      <section className="px-4 md:px-12 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {project.gallery?.map((img, i) => {
            const isFullWidth = i % 3 === 0;
            const colClass = isFullWidth ? 'md:col-span-2' : 'md:col-span-1';
            const height = isFullWidth ? 'h-[60vh] md:h-[90vh]' : 'h-[50vh] md:h-[70vh]';
            const mt = (!isFullWidth && i % 2 !== 0) ? 'md:mt-24' : '';

            return (
               <motion.div
                 key={i}
                 initial={{ opacity: 0, y: 50 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true, margin: "-100px" }}
                 transition={{ ...GRAPHIC_CONFIG.animations.transition, duration: 1 }}
                 className={`${colClass} ${height} w-full rounded-[2rem] overflow-hidden bg-gray-100 ${mt}`}
               >
                 <img src={img} alt={`Gallery ${i}`} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
               </motion.div>
            );
          })}
        </div>
      </section>

      {/* Next Project Footer */}
      <section className="border-t border-gray-100 py-24 px-4 md:px-12 bg-black text-white rounded-t-[3rem] relative overflow-hidden group cursor-pointer" onClick={() => navigate(`/projets/${nextProject.slug}`)}>
         <div className="absolute top-0 right-0 w-96 h-96 bg-accent opacity-5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2 group-hover:opacity-10 transition-opacity" />
         
         <div className="flex flex-col items-center justify-center text-center relative z-10">
            <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-text-secondary mb-8">
              Projet Suivant
            </span>
            <h2 className="text-6xl md:text-[8vw] font-black tracking-tighter group-hover:text-accent transition-colors">
               <Link to={`/projets/${nextProject.slug}`}>{nextProject.title}</Link>
            </h2>
         </div>
      </section>
    </motion.div>
  );
};
