import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  gradient: string;
  index: number;
  url?: string;
  github?: string;
}

export default function ProjectCard({ title, description, technologies, gradient, index, url, github }: ProjectCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [zoomedImage, setZoomedImage] = useState<{src: string, alt: string} | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Helper function to render live preview for project cards
  const renderLivePreview = () => {
    // For template purposes, show placeholder content
    return (
      <div className="w-full h-full bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto bg-primary/20 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-primary">{title}</h3>
            <p className="text-sm text-muted-foreground">Live preview coming soon</p>
            {url && (
              <p className="text-xs text-primary/70">Demo: {url}</p>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Helper function to render project preview content for modal
  const renderProjectPreview = () => {
    return (
      <div className="w-full h-full flex flex-col">
        <div className="flex-1 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center">
          <div className="text-center space-y-4 p-8">
            <div className="w-20 h-20 mx-auto bg-primary/20 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-primary">{title}</h3>
              <p className="text-muted-foreground">{description}</p>
              <div className="flex flex-wrap gap-2 justify-center mt-4">
                {technologies.map((tech, idx) => (
                  <span key={idx} className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
              {url && (
                <div className="mt-4 pt-4 border-t border-primary/20">
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    View Live Demo
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="mt-2 p-3 bg-blue-100 dark:bg-blue-900/20 border border-blue-300 dark:border-blue-700 rounded-lg">
          <p className="text-blue-800 dark:text-blue-200 text-sm text-center font-medium">
            📋 Template Preview - Replace with your actual project
          </p>
        </div>
      </div>
    );
  };

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'zoomImage') {
        setZoomedImage({ src: event.data.src, alt: event.data.alt });
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const component = (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 100, rotateX: 45 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 100, rotateX: 45 }}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      whileHover={{ y: -10, transition: { duration: 0.3 } }}
      onClick={() => setIsPreviewOpen(true)}
      className="glass-panel rounded-2xl p-6 md:p-8 relative overflow-hidden group hover:scale-[1.02] transition-all duration-500 cursor-pointer"
      style={{ transformStyle: 'preserve-3d' }}
      data-project-index={index}
    >
      {/* Gradient overlay */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
        style={{ background: gradient }}
      />

      {/* Glow effect on hover */}
      <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" />

      <div className="relative z-10">
        {/* Project Preview Section */}
        <motion.div
          className="relative mb-6 overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6, delay: index * 0.15 + 0.1 }}
        >
          <div className="aspect-video relative">
            {/* Live Preview with blur effect */}
            <div className="w-full h-full filter blur-sm">
              {renderLivePreview()}
            </div>
            {/* Overlay - always visible */}
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center z-10">
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsPreviewOpen(true);
                }}
                className="bg-white/90 hover:bg-white text-black font-semibold px-6 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105 z-20 relative"
              >
                Full Preview
              </Button>
            </div>
          </div>
        </motion.div>

        <motion.h3 
          className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 md:mb-4 text-gradient glow-text"
          initial={{ x: -30, opacity: 0, filter: 'blur(10px)' }}
          animate={isInView ? { x: 0, opacity: 1, filter: 'blur(0px)' } : { x: -30, opacity: 0, filter: 'blur(10px)' }}
          transition={{ duration: 0.8, delay: index * 0.15 + 0.2 }}
          whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
        >
          {title}
        </motion.h3>

        <motion.p 
          className="text-muted-foreground mb-4 md:mb-6 text-sm sm:text-base md:text-lg leading-relaxed"
          initial={{ x: -20, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
          transition={{ duration: 0.6, delay: index * 0.2 + 0.4 }}
        >
          {description}
        </motion.p>

        <motion.div 
          className="flex flex-wrap gap-2 md:gap-3"
          initial={{ x: -20, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
          transition={{ duration: 0.6, delay: index * 0.2 + 0.5 }}
        >
          {technologies.map((tech, i) => (
            <span
              key={i}
              className="px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-medium bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors"
            >
              {tech}
            </span>
          ))}
        </motion.div>

        {/* Corner accent */}
        <div className="absolute top-0 right-0 w-20 md:w-32 h-20 md:h-32 bg-gradient-to-br from-primary/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </motion.div>
  );

  return (
    <>
      {component}

      {/* Project Preview Modal */}
      <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
        <DialogContent className="max-w-6xl w-full h-[90vh] flex flex-col">
          <DialogHeader className="pb-2">
            <DialogTitle>{title} - Project Preview</DialogTitle>
          </DialogHeader>
          <div className="flex-1 overflow-hidden rounded-lg">
            {renderProjectPreview()}
          </div>
        </DialogContent>
      </Dialog>

      {zoomedImage && (
        <div 
          className="fixed inset-0 bg-black/80 z-[9999] flex items-center justify-center"
        >
          <button
            onClick={() => {
              setZoomedImage(null);
            }}
            className="absolute top-4 right-4 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center text-white text-2xl font-bold transition-colors"
            aria-label="Close zoom"
          >
            ×
          </button>
          <img 
            src={zoomedImage.src} 
            alt={zoomedImage.alt}
            className="max-w-[90vw] max-h-[90vh] object-contain cursor-pointer"
            onClick={() => {
              setZoomedImage(null);
            }}
          />
        </div>
      )}
    </>
  );
}
