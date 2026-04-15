import { useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

import { GRAPHIC_CONFIG } from './config/graphic-config';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectUploadPage } from './pages/ProjectUploadPage';

/**
 * Animated Routes Wrapper
 */
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/projets" element={<ProjectsPage />} />
        <Route path="/projets/:slug" element={<ProjectDetailPage />} />
        <Route path="/admin" element={<ProjectUploadPage />} />
      </Routes>
    </AnimatePresence>
  );
};

/**
 * Main App
 */
export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  // Gentle background transition based on scroll depth
  const bgColor = useTransform(
    scrollYProgress,
    [0, 0.4, 0.6, 0.9, 1],
    [
      GRAPHIC_CONFIG.colors.white, 
      GRAPHIC_CONFIG.colors.white, 
      GRAPHIC_CONFIG.colors.gray[100], 
      GRAPHIC_CONFIG.colors.white, 
      GRAPHIC_CONFIG.colors.white
    ]
  );

  return (
    <Router>
      <motion.div
        ref={containerRef}
        style={{ backgroundColor: bgColor }}
        className="grain min-h-screen selection:bg-accent selection:text-black font-sans text-black overflow-x-hidden transition-colors duration-1000"
      >
        <Layout>
          <AnimatedRoutes />
        </Layout>
      </motion.div>
    </Router>
  );
}
