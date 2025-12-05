import { motion, useTransform } from 'framer-motion';
import AnimatedText from '@/components/AnimatedText';

interface AboutSectionProps {
  y1: any;
  y2: any;
}

export function AboutSection({ y1, y2 }: AboutSectionProps) {
  return (
    <section className="py-16 md:py-32 pb-24 md:pb-40 relative px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-4xl mx-auto text-center space-y-6 md:space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-block px-3 md:px-4 py-2 glass-panel rounded-full text-xs md:text-sm mb-4"
          >
            <span className="text-gradient-orange">What I Do</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
            <AnimatedText stagger className="text-gradient-green glow-text-purple">
              Building the Future
            </AnimatedText>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground leading-relaxed"
          >
            Passionate about creating exceptional digital experiences that combine beautiful design with
            robust functionality. Specializing in modern web technologies and user-centered solutions.
          </motion.p>
        </motion.div>
      </div>

      {/* Floating particles */}
      <motion.div
        style={{ y: y2 }}
        className="absolute top-20 right-10 md:right-20 w-2 h-2 bg-primary rounded-full blur-sm hidden sm:block"
      />
      <motion.div
        style={{ y: y1 }}
        className="absolute bottom-20 left-10 md:left-20 w-2 h-2 bg-secondary rounded-full blur-sm hidden sm:block"
      />

           <motion.div
        style={{ y: y1 }}
        className="absolute top-40 right-30 md:right-25 w-2 h-2 bg-secondary rounded-full blur-sm hidden sm:block"
      />
    </section>
  );
}