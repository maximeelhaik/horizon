import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { SITE_CONFIG } from '../config/site-config';
import { GRAPHIC_CONFIG } from '../config/graphic-config';
import { GridDecoration } from '../components/layout/Layout';

export const ProjectsPage = () => {
  // Extract all unique categories
  const allCategories = useMemo(() => {
    const cats = new Set<string>();
    SITE_CONFIG.projects.forEach(p => p.categories.forEach(c => cats.add(c)));
    return Array.from(cats);
  }, []);

  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const toggleFilter = (category: string) => {
    setActiveFilters(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const filteredProjects = useMemo(() => {
    if (activeFilters.length === 0) return SITE_CONFIG.projects;
    // Projects that have at least one of the active filters
    return SITE_CONFIG.projects.filter(p => 
      p.categories.some(c => activeFilters.includes(c))
    );
  }, [activeFilters]);

  // Framer motion layout variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariant = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: GRAPHIC_CONFIG.animations.transition },
    exit: { opacity: 0, scale: 0.9, transition: { duration: 0.3 } }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-white"
    >
      <section className="px-4 md:px-12 pt-32 pb-24 max-w-screen-2xl mx-auto relative">
        <GridDecoration className="top-0 left-0 -translate-x-1/2 -translate-y-1/2" />
        
        {/* Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 mb-8"
          >
            <div className="p-1 bg-black rounded-full"><Plus size={10} className="text-white" /></div>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-secondary font-mono">Archive Studio</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-7xl md:text-[10vw] font-black leading-[0.8] tracking-tighter"
          >
            Travaux<span className="text-accent">.</span>
          </motion.h1>
        </div>

        {/* Filter System */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 py-8 border-y border-gray-100 mb-12"
        >
          <span className="text-[10px] uppercase font-mono tracking-widest text-text-secondary font-bold">
            Filtres ({filteredProjects.length})
          </span>
          <div className="flex flex-wrap gap-3 gap-y-4">
            <button
              onClick={() => setActiveFilters([])}
              className={`text-xs uppercase font-bold tracking-widest px-5 py-2.5 rounded-full transition-all duration-300 border ${
                activeFilters.length === 0 
                  ? 'bg-black text-white border-black' 
                  : 'bg-transparent text-gray-500 border-gray-200 hover:border-black hover:text-black'
              }`}
            >
              Tous
            </button>
            {allCategories.map(cat => (
              <button
                key={cat}
                onClick={() => toggleFilter(cat)}
                className={`text-xs uppercase font-bold tracking-widest px-5 py-2.5 rounded-full transition-all duration-300 border ${
                  activeFilters.includes(cat)
                    ? 'bg-accent text-black border-accent'
                    : 'bg-transparent text-gray-500 border-gray-200 hover:border-black hover:text-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project, i) => {
              // Create staggered height layouts
              const marginTop = i % 2 !== 0 ? 'md:mt-24' : '';
              
              return (
                <motion.div
                  key={project.slug}
                  layout
                  variants={itemVariant}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  className={`group flex flex-col gap-6 cursor-pointer ${marginTop}`}
                >
                  <Link to={`/projets/${project.slug}`} className="w-full relative overflow-hidden rounded-[2rem] block h-[50vh] md:h-[80vh] bg-gray-100">
                    <motion.img 
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover grayscale opacity-90 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700"
                    />
                  </Link>
                  <div className="flex flex-col gap-2 px-2">
                    <div className="flex justify-between items-start">
                      <h3 className="text-4xl md:text-5xl font-bold tracking-tighter hover:text-accent transition-colors">
                        <Link to={`/projets/${project.slug}`}>{project.title}</Link>
                      </h3>
                      <span className="text-sm font-mono text-text-secondary">{project.year}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {project.categories.map((cat, idx) => (
                         <span key={idx} className="text-[10px] font-mono font-bold text-gray-400 hover:text-black uppercase tracking-widest transition-colors">
                           {cat}{idx < project.categories.length - 1 && ','}
                         </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
        
        {filteredProjects.length === 0 && (
          <div className="py-32 text-center text-text-secondary text-xl font-mono uppercase tracking-widest">
            Aucun projet ne correspond à ces critères.
          </div>
        )}
      </section>
    </motion.div>
  );
};
