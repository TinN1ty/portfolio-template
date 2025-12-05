import { animate, scroll } from 'framer-motion';
import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';

interface Project {
  title: string;
  description: string;
  technologies: string[];
  gradient: string;
  url?: string;
  github?: string;
  featured?: boolean;
  image?: string;
}

interface HorizontalScrollGalleryProps {
  projects: Project[];
  onViewProject?: (project: Project, index: number) => void;
}

export function HorizontalScrollGallery({ projects, onViewProject }: HorizontalScrollGalleryProps) {
  const containerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Motion scroll effects - called when component mounts
    const cleanup1 = scroll(
      animate(".img-group", {
        transform: ["none", `translateX(-${projects.length - 1}00vw)`],
      }),
      { target: container }
    );

    const cleanup2 = scroll(
      animate(".progress", { scaleX: [0, 1] }),
      { target: container }
    );

    return () => {
      cleanup1?.();
      cleanup2?.();
    };
  }, [projects.length]);

  return (
    <>
      <article id="project" className="w-[98vw] mx-auto">
        <section className="img-group-container" ref={containerRef}>
          <div>
            <ul className="img-group">
              {projects.map((project, index) => (
                <li className="img-container" key={index}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    className="relative"
                  >
                    {/* Project Card */}
                    <div className="relative overflow-hidden group transition-all duration-500 w-full max-w-lg mx-auto h-[600px] rounded-2xl bg-black backdrop-blur-sm border border-gray-800 shadow-xl">
                      {/* Live Preview Section - Top Half */}
                      <div className="h-1/2 relative overflow-hidden rounded-t-2xl group/preview">
                        {project.url ? (
                          // Live iframe preview for projects with URLs
                          <div className="relative w-full h-full">
                            <iframe
                              src={project.url}
                              className="w-full h-full border-0 rounded-t-2xl filter blur-sm"
                              title={`${project.title} Live Preview`}
                              loading="lazy"
                              sandbox="allow-scripts allow-same-origin"
                              style={{ pointerEvents: 'none' }}
                            />
                            {/* Preview Button Overlay */}
                            <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-t-2xl">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  window.open(project.url, '_blank');
                                }}
                                className="px-6 py-3 bg-white/90 backdrop-blur-sm text-black font-semibold rounded-full hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                              >
                                👁️ Preview Project
                              </button>
                            </div>
                          </div>
                        ) : project.title === "Car Rental for VTC Drivers" ? (
                          // Embedded BleuDrive component
                          <div className="relative w-full h-full">
                            <div className="w-full h-full filter blur-sm pointer-events-none overflow-hidden">
                              {/* BleuDrive component would go here */}
                              <div className="w-full h-full bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
                                <span className="text-white text-xl">BleuDrive Preview</span>
                              </div>
                            </div>
                            {/* Preview Button Overlay */}
                            <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-t-2xl">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onViewProject?.(project, index);
                                }}
                                className="px-6 py-3 bg-white/90 backdrop-blur-sm text-black font-semibold rounded-full hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                              >
                                👁️ Preview Project
                              </button>
                            </div>
                          </div>
                        ) : project.title === "Industrial Machinery Portal" ? (
                          // Embedded MasterMachine component
                          <div className="relative w-full h-full">
                            <div className="w-full h-full filter blur-sm pointer-events-none overflow-hidden">
                              {/* MasterMachine component would go here */}
                              <div className="w-full h-full bg-gradient-to-br from-gray-900 to-blue-900 flex items-center justify-center">
                                <span className="text-white text-xl">MasterMachine Preview</span>
                              </div>
                            </div>
                            {/* Preview Button Overlay */}
                            <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-t-2xl">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onViewProject?.(project, index);
                                }}
                                className="px-6 py-3 bg-white/90 backdrop-blur-sm text-black font-semibold rounded-full hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                              >
                                👁️ Preview Project
                              </button>
                            </div>
                          </div>
                        ) : (
                          // Background image for projects without URLs or components
                          <div className="relative w-full h-full">
                            <div
                              className="w-full h-full bg-cover bg-center rounded-t-2xl filter blur-sm"
                              style={{ backgroundImage: project.image ? `url(${project.image})` : undefined }}
                            />
                            {/* Overlay for non-interactive projects */}
                            <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-black/40 to-black/60 rounded-t-2xl" />
                            {/* Preview Button Overlay */}
                            <div className="absolute inset-0 flex items-center justify-center">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onViewProject?.(project, index);
                                }}
                                className="px-6 py-3 bg-white/90 backdrop-blur-sm text-black font-semibold rounded-full hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                              >
                                👁️ Preview Project
                              </button>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Separator Line */}
                      <div className="h-px bg-gradient-to-r from-transparent via-white/30 to-transparent mx-6" />

                      {/* Text Content Section - Bottom Half */}
                      <div className="p-6">
                        <motion.h3
                          className="text-xl sm:text-2xl font-bold mb-3 text-gradient glow-text"
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                        >
                          {project.title}
                        </motion.h3>

                        <motion.p
                          className="text-muted-foreground mb-4 text-sm leading-relaxed"
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ duration: 0.6, delay: 0.4 }}
                        >
                          {project.description}
                        </motion.p>

                        <motion.div
                          className="flex flex-wrap gap-2"
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ duration: 0.6, delay: 0.6 }}
                        >
                          {project.technologies.map((tech, i) => (
                            <span
                              key={i}
                              className="px-3 py-1.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors"
                            >
                              {tech}
                            </span>
                          ))}
                        </motion.div>
                      </div>

                      {/* Corner accent */}
                      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>

                    {/* Project Number */}
                    <motion.h3
                      className="m-0 text-4xl sm:text-5xl md:text-6xl font-bold text-center mt-8 text-gradient"
                      style={{
                        letterSpacing: '-3px',
                        lineHeight: '1.2',
                        fontFamily: '"Azeret Mono", monospace'
                      }}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                    >
                      #{String(index + 1).padStart(3, '0')}
                    </motion.h3>
                  </motion.div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </article>

      {/* Progress bar */}
      <div className="progress fixed left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary bottom-16 origin-left scale-x-0" ref={progressRef} />
    </>
  );
}