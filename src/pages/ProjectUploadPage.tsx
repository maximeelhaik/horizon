import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Plus, CheckCircle2 } from 'lucide-react';
import { GridDecoration } from '../components/layout/Layout';
import { GRAPHIC_CONFIG } from '../config/graphic-config';

/**
 * PROJECT UPLOAD PAGE
 * A internal tool to generate formatted JSON for site-config.ts
 */
export const ProjectUploadPage = () => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    year: new Date().getFullYear().toString(),
    client: '',
    categories: '',
    challenge: '',
    result: '',
    image: '',
    gallery: ''
  });

  // Derived data
  const categoriesArray = formData.categories.split(',').map(c => c.trim()).filter(c => c !== '');
  const galleryArray = formData.gallery.split('\n').map(c => c.trim()).filter(c => c !== '');

  const projectJson = {
    slug: formData.slug || 'slug-du-projet',
    title: formData.title || 'Titre du Projet',
    year: formData.year,
    client: formData.client || 'Nom du Client',
    categories: categoriesArray.length > 0 ? categoriesArray : ["Branding"],
    challenge: formData.challenge || "Description du challenge...",
    result: formData.result || "Description du résultat...",
    image: formData.image || "https://images.unsplash.com/...",
    gallery: galleryArray.length > 0 ? galleryArray : ["https://images.unsplash.com/..."]
  };

  const jsonString = JSON.stringify(projectJson, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString + ',');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const generateSlug = () => {
    if (!formData.title) return;
    const slug = formData.title
      .toLowerCase()
      .trim()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // Remove accents
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
    setFormData(prev => ({ ...prev, slug }));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-white text-black pt-32 pb-24 px-4 md:px-12"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-16 relative">
          <GridDecoration className="-top-10 -left-10" />
          <div className="flex items-center gap-2 mb-4">
             <div className="p-1 bg-black rounded-full"><Plus size={10} className="text-white" /></div>
             <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-text-secondary font-mono">Outil Interne de Gestion</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.8] mb-8">
            Nouveau<br/>Projet<span className="text-accent">.</span>
          </h1>
          <p className="text-text-secondary max-w-xl text-lg leading-relaxed">
            Utilisez ce formulaire pour préparer les données de votre prochain projet. 
            Le formatage JSON est généré en temps réel pour être collé directement dans la configuration.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Form Side */}
          <div className="flex flex-col gap-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-3">
                <label className="text-[10px] uppercase font-mono font-bold tracking-widest text-text-secondary">Titre du Projet</label>
                <input 
                  type="text" 
                  value={formData.title} 
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  onBlur={generateSlug}
                  placeholder="ex: Boltshift"
                  className="bg-transparent border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-colors text-xl font-bold tracking-tight placeholder:opacity-30"
                />
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] uppercase font-mono font-bold tracking-widest text-text-secondary">Slug (URL)</label>
                <input 
                  type="text" 
                  value={formData.slug} 
                  onChange={(e) => setFormData({...formData, slug: e.target.value})}
                  placeholder="ex: boltshift"
                  className="bg-transparent border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-colors text-xl font-bold tracking-tight placeholder:opacity-30"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-3">
                <label className="text-[10px] uppercase font-mono font-bold tracking-widest text-text-secondary">Année</label>
                <input 
                  type="text" 
                  value={formData.year} 
                  onChange={(e) => setFormData({...formData, year: e.target.value})}
                  className="bg-transparent border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-colors text-xl font-bold tracking-tight"
                />
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] uppercase font-mono font-bold tracking-widest text-text-secondary">Client</label>
                <input 
                  type="text" 
                  value={formData.client} 
                  onChange={(e) => setFormData({...formData, client: e.target.value})}
                  placeholder="Nom du client"
                  className="bg-transparent border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-colors text-xl font-bold tracking-tight placeholder:opacity-30"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-[10px] uppercase font-mono font-bold tracking-widest text-text-secondary">Catégories (séparées par des virgules)</label>
              <input 
                type="text" 
                value={formData.categories} 
                onChange={(e) => setFormData({...formData, categories: e.target.value})}
                placeholder="Branding, Web, Direction Artistique..."
                className="bg-transparent border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-colors text-xl font-bold tracking-tight placeholder:opacity-30"
              />
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-[10px] uppercase font-mono font-bold tracking-widest text-text-secondary">Image de couverture (URL)</label>
              <input 
                type="text" 
                value={formData.image} 
                onChange={(e) => setFormData({...formData, image: e.target.value})}
                placeholder="https://images.unsplash.com/..."
                className="bg-transparent border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-colors text-sm font-mono placeholder:opacity-30"
              />
            </div>

            <div className="flex flex-col gap-4">
              <label className="text-[10px] uppercase font-mono font-bold tracking-widest text-text-secondary">Texte : Le Challenge</label>
              <textarea 
                rows={4}
                value={formData.challenge} 
                onChange={(e) => setFormData({...formData, challenge: e.target.value})}
                placeholder="Expliquez les enjeux du projet..."
                className="bg-gray-50 border-none p-6 rounded-2xl focus:outline-none focus:ring-2 focus:ring-black/5 transition-all text-lg leading-relaxed placeholder:opacity-30"
              />
            </div>

            <div className="flex flex-col gap-4">
              <label className="text-[10px] uppercase font-mono font-bold tracking-widest text-text-secondary">Texte : Le Résultat</label>
              <textarea 
                rows={4}
                value={formData.result} 
                onChange={(e) => setFormData({...formData, result: e.target.value})}
                placeholder="Expliquez la solution apportée..."
                className="bg-gray-50 border-none p-6 rounded-2xl focus:outline-none focus:ring-2 focus:ring-black/5 transition-all text-lg leading-relaxed placeholder:opacity-30"
              />
            </div>

            <div className="flex flex-col gap-4">
              <label className="text-[10px] uppercase font-mono font-bold tracking-widest text-text-secondary">Galerie (URLs, une par ligne)</label>
              <textarea 
                rows={6}
                value={formData.gallery} 
                onChange={(e) => setFormData({...formData, gallery: e.target.value})}
                placeholder="https://...&#10;https://..."
                className="bg-gray-50 border-none p-6 rounded-2xl focus:outline-none focus:ring-2 focus:ring-black/5 transition-all text-xs font-mono placeholder:opacity-30"
              />
            </div>
          </div>

          {/* Code Preview Side */}
          <div className="lg:sticky lg:top-32 h-fit flex flex-col gap-8">
            <div className="bg-black text-white p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                <GridDecoration className="top-8 right-8 text-white/10" />
                
                <div className="flex justify-between items-center mb-8">
                    <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-white/40">Configuration Output</span>
                        <div className="text-xs font-mono text-accent">site-config.ts</div>
                    </div>
                    <button 
                        onClick={handleCopy}
                        className="flex items-center gap-3 bg-white/10 hover:bg-white text-white hover:text-black px-6 py-3 rounded-full transition-all duration-300 group"
                    >
                        {copied ? <CheckCircle2 size={16} /> : <Copy size={16} />}
                        <span className="text-xs uppercase font-bold tracking-widest">{copied ? 'Copié !' : 'Copier JSON'}</span>
                    </button>
                </div>
                
                <div className="font-mono text-[13px] bg-white/5 p-6 rounded-2xl overflow-x-auto max-h-[50vh] scrollbar-thin scrollbar-thumb-white/20 custom-scrollbar">
                    <pre className="text-white/80">
                        <span className="text-accent">{jsonString}</span>,
                    </pre>
                </div>

                <div className="mt-10 pt-8 border-t border-white/10 flex flex-col gap-6">
                    <div className="flex items-start gap-4">
                        <div className="w-6 h-6 bg-accent text-black rounded-full flex items-center justify-center text-[11px] font-bold shrink-0">1</div>
                        <p className="text-xs text-white/50 leading-relaxed italic">Cliquez sur le bouton "Copier JSON" ci-dessus.</p>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="w-6 h-6 bg-white/10 text-white rounded-full flex items-center justify-center text-[11px] font-bold shrink-0">2</div>
                        <p className="text-xs text-white/50 leading-relaxed italic">Ouvrez <strong>src/config/site-config.ts</strong>.</p>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="w-6 h-6 bg-white/10 text-white rounded-full flex items-center justify-center text-[11px] font-bold shrink-0">3</div>
                        <p className="text-xs text-white/50 leading-relaxed italic">Collez votre bloc à la suite du projet <strong>Mastermail</strong>.</p>
                    </div>
                </div>
            </div>

            {/* Visual Micro-Preview */}
            <motion.div 
               layout
               className="p-8 border border-gray-100 rounded-[2.5rem] bg-gray-50/50 flex items-center gap-6"
            >
                <div className="w-24 h-24 bg-white rounded-2xl shadow-sm flex items-center justify-center overflow-hidden shrink-0 border border-gray-100">
                    {formData.image ? (
                        <img src={formData.image} alt="Cover preview" className="w-full h-full object-cover" />
                    ) : (
                        <Plus size={24} className="text-gray-200" />
                    )}
                </div>
                <div className="flex flex-col gap-1">
                    <h4 className="text-2xl font-black tracking-tighter">{formData.title || 'Titre du projet'}</h4>
                    <p className="text-[10px] font-mono font-bold text-text-secondary uppercase tracking-[0.2em]">
                        {categoriesArray.length > 0 ? categoriesArray.join(' • ') : 'Catégories'}
                    </p>
                    <div className="text-[10px] font-mono text-gray-400 mt-1">
                        /projets/{formData.slug || 'slug'}
                    </div>
                </div>
            </motion.div>
          </div>
        </div>
      </div>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </motion.div>
  );
};
