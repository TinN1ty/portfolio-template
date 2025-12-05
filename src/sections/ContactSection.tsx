import { motion } from 'framer-motion';
import AnimatedText from '@/components/AnimatedText';

interface ContactSectionProps {
  onContactClick?: () => void;
}

export function ContactSection({ onContactClick }: ContactSectionProps = {}) {
  return (
    <section id="contact" className="py-16 md:py-32 relative px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-4xl mx-auto text-center space-y-6 md:space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-block px-3 md:px-4 py-2 glass-panel rounded-full text-xs md:text-sm mb-4"
          >
            <span className="text-gradient-orange">Get In Touch</span>
          </motion.div>

          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <AnimatedText stagger className="text-gradient glow-text-purple">
              Let's Work Together
            </AnimatedText>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Ready to bring your vision to life? Let's discuss how we can create something extraordinary.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="pt-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onContactClick}
              className="px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-full font-semibold text-lg hover:shadow-lg hover:shadow-primary/30 transition-all duration-300"
            >
              Get In Touch
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}