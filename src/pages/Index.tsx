import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import Header from '@/components/Header';
import { HeroSection, AboutSection, ProjectsSection, ContactSection } from '@/sections';
import { StarsBackground } from '@/components/animate-ui/components/backgrounds/stars';
import { cn } from '@/lib/utils';
import ContactForm from '@/components/ContactForm';
import { ScrollToTop } from '@/components/ScrollToTop';
import Footer from '@/components/Footer';
import { projects } from '@/data/projects';
import { Project } from '@/types/project';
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

        <Footer />
      </div>

      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  );
};

export default Index;
