import { motion } from 'framer-motion';
import { SITE_CONFIG } from '../../config/site-config';
import { GRAPHIC_CONFIG } from '../../config/graphic-config';
import { Link } from 'react-router-dom';
import { Plus, ArrowRight } from 'lucide-react';
import { GridDecoration } from '../layout/Layout';

export const ProjectsPreview = () => {
  // Take only the first 3 projects for the preview
  const recentProjects = SITE_CONFIG.projects.slice(0, 3);

  return (
    <section id="projets" className="section-padding bg-white relative overflow-hidden text-black transition-colors duration-1000">
      <GridDecoration className="top-0 left-0 -translate-x-1/2 -translate-y-1/2" />
      
      <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-16 md:mb-24">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
        >
          <div className="flex items-center gap-2 mb-8">
            <div className="p-1 bg-black rounded-full"><Plus size={10} className="text-white" /></div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-secondary font-mono">Dernières œuvres</span>
          </div>
          <h2 className="text-6xl md:text-[8vw] font-black leading-[0.8] tracking-tighter">
            Projets<span className="text-accent">.</span>
          </h2>
        </motion.div>
        
        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1, delay: 0.3 }}
        >
          <Link 
            to="/projets" 
            className="flex items-center gap-4 text-xs font-semibold uppercase tracking-widest group border-b border-black pb-2 hover:text-accent hover:border-accent transition-colors"
          >
            Voir tous les projets <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        {recentProjects.map((project, i) => {
          // Asymmetric layout
          const colSpan = i === 0 ? 'md:col-span-12' : i === 1 ? 'md:col-span-7' : 'md:col-span-5';
          const heightClass = i === 0 ? 'h-[60vh] md:h-[80vh]' : 'h-[50vh] md:h-[60vh]';

          return (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className={`group cursor-pointer ${colSpan} flex flex-col gap-6`}
            >
              <Link to={`/projets/${project.slug}`} className="w-full relative overflow-hidden rounded-2xl block">
                <div className={`w-full ${heightClass} overflow-hidden bg-gray-100 relative`}>
                  <motion.img 
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover grayscale opacity-90 group-hover:opacity-100 transition-opacity"
                  />
                  {/* Subtle overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                </div>
              </Link>
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div>
                  <h3 className="text-3xl md:text-5xl font-bold tracking-tighter hover:text-accent transition-colors">
                    <Link to={`/projets/${project.slug}`}>{project.title}</Link>
                  </h3>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.categories.map((cat, idx) => (
                       <span key={idx} className="text-[10px] font-mono text-text-secondary uppercase tracking-widest border border-gray-200 px-3 py-1 rounded-full">
                         {cat}
                       </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-4 group-hover:translate-x-0 hidden md:flex text-accent">
                   <span className="text-[10px] font-bold uppercase tracking-widest font-mono">Explorer</span>
                   <ArrowRight size={14} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
