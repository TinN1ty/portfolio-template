import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import ContactForm from './ContactForm';

export default function Header() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollThreshold = 10; // Minimum scroll distance before hiding/showing

      if (Math.abs(currentScrollY - lastScrollY) < scrollThreshold) {
        return;
      }

      if (currentScrollY > lastScrollY && currentScrollY > 40) {
        // Scrolling down and past 80px
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ 
          y: isVisible ? 0 : -100, 
          opacity: isVisible ? 1 : 0 
        }}
        transition={{ 
          duration: 0.3,
          ease: "easeInOut"
        }}
        className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-border/20"
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-xl md:text-2xl font-bold text-gradient glow-text cursor-pointer"
              onClick={() => scrollToSection('home')}
              animate={{ 
                textShadow: [
                  '0 0 20px rgba(0, 217, 255, 0.5)',
                  '0 0 30px rgba(179, 0, 255, 0.5)',
                  '0 0 20px rgba(0, 217, 255, 0.5)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Portfolio
            </motion.div>

            {/* Navigation */}
            <nav className="flex items-center gap-4 md:gap-8">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('home')}
                className="text-sm md:text-base text-foreground hover:text-primary transition-colors font-medium"
              >
                Home
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsContactOpen(true)}
                className="px-4 md:px-6 py-2 bg-primary/10 border border-primary/20 text-primary rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300 font-medium text-sm md:text-base"
              >
                Contact
              </motion.button>
            </nav>
          </div>
        </div>
      </motion.header>

      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  );
}
