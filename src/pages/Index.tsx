import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import Header from '@/components/Header';
import { HeroSection, AboutSection, ProjectsSection, ContactSection } from '@/sections';
import { StarsBackground } from '@/components/animate-ui/components/backgrounds/stars';
import { cn } from '@/lib/utils';
import { GravityStarsBackground } from '@/components/animate-ui/components/backgrounds/gravity-stars';
import ContactForm from '@/components/ContactForm';
import { Github, Twitter, MessageCircle } from 'lucide-react';
import { ScrollToTop } from '@/components/ScrollToTop';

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
const Index = () => {
  const { resolvedTheme } = useTheme();
  const [isContactOpen, setIsContactOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const heroOpacity = useTransform(smoothProgress, [0, 0.2], [1, 0]);
  const heroY = useTransform(smoothProgress, [0, 0.2], [0, -100]);
  const heroScale = useTransform(smoothProgress, [0, 0.2], [1, 0.95]);

  // Parallax effects
  const y1 = useTransform(smoothProgress, [0, 1], [0, 300]);
  const y2 = useTransform(smoothProgress, [0, 1], [0, -300]);
  const rotate = useTransform(smoothProgress, [0, 1], [0, 360]);

  const projects: Project[] = [
    {
      title: "Project Title 1",
      description: "A brief description of your first amazing project. Highlight the key features and technologies used to build this innovative solution.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js"],
      gradient: "linear-gradient(135deg, #ff00e5 0%, #00d9ff 100%)",
      url: "https://example1.com",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=600&fit=crop&crop=center"
    },
    {
      title: "Project Title 2",
      description: "An innovative web application that solves real-world problems. Built with modern technologies and best practices for optimal performance.",
      technologies: ["Next.js", "PostgreSQL", "Prisma", "Stripe"],
      gradient: "linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)",
      url: "https://example2.com",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop&crop=center"
    },
    {
      title: "Project Title 3",
      description: "A comprehensive platform that streamlines workflows and enhances user experience. Features advanced analytics and intuitive design.",
      technologies: ["Vue.js", "Express", "MongoDB", "Socket.io"],
      gradient: "linear-gradient(135deg, #b300ff 0%, #ff00e5 100%)",
      url: "https://example3.com",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop&crop=center"
    },
    {
      title: "Project Title 4",
      description: "An enterprise-grade solution with robust architecture and scalable infrastructure. Designed for high-performance and reliability.",
      technologies: ["React", "Python", "Django", "AWS"],
      gradient: "linear-gradient(135deg, #00d9ff 0%, #b300ff 100%)",
      url: "https://example4.com",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop&crop=center"
    }
  ];

  const handleViewProject = (project: Project, index: number) => {
    // This will be handled by the ProjectCard component's existing modal logic
    // For now, we'll trigger a click on the appropriate project card
    const projectCards = document.querySelectorAll('[data-project-index]');
    const targetCard = Array.from(projectCards).find(card =>
      card.getAttribute('data-project-index') === index.toString()
    );
    if (targetCard) {
      const viewButton = targetCard.querySelector('button:last-child') as HTMLButtonElement;
      if (viewButton) {
        viewButton.click();
      }
    }
  };

  return (
    <>
      <ScrollToTop />
      <div ref={containerRef} className="min-h-screen bg-background">
      <Header />
        <StarsBackground className="fix inset-0 pointer-events-none">
        <HeroSection
          smoothProgress={smoothProgress}
          heroOpacity={heroOpacity}
          heroY={heroY}
          heroScale={heroScale}
          y1={y1}
          y2={y2}
          rotate={rotate}
        />
       </StarsBackground>


        <AboutSection y1={y1} y2={y2} />


        
          <ProjectsSection
            projects={projects}
            onViewProject={handleViewProject}
            y1={y1}
            y2={y2}
          />
        

        <ContactSection onContactClick={() => setIsContactOpen(true)} />

        {/* Footer */}
        <footer className="py-8 border-t border-border/10">
          <GravityStarsBackground className="absolute inset-0 items-center" />
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="container mx-auto px-4 relative z-10"
          >
            <div className="flex flex-col items-center justify-center space-y-4">
              {/* Social Media Links */}
              <div className="flex items-center space-x-6">
                <motion.a
                  href="https://github.com/TinN1ty"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 rounded-full bg-background/50 backdrop-blur-sm border border-border/20 hover:border-primary/50 transition-all duration-300 group"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </motion.a>

                <motion.a
                  href="https://x.com/TiiNasro"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 rounded-full bg-background/50 backdrop-blur-sm border border-border/20 hover:border-primary/50 transition-all duration-300 group"
                  aria-label="X (Twitter) Profile"
                >
                  <Twitter className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </motion.a>

                <motion.a
                  href="https://wa.me/213553498967"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 rounded-full bg-background/50 backdrop-blur-sm border border-border/20 hover:border-primary/50 transition-all duration-300 group"
                  aria-label="WhatsApp Contact"
                >
                  <MessageCircle className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </motion.a>
              </div>

              {/* Copyright */}
              <p className="text-sm text-muted-foreground text-center">
                © 2025 — Designed with <span className="text-gradient">precision</span>
              </p>
            </div>
          </motion.div>
        </footer>
      </div>

      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  );
};

export default Index;
