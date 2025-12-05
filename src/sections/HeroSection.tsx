import { motion, useTransform } from 'framer-motion';
import AnimatedText from '@/components/AnimatedText';

interface HeroSectionProps {
  smoothProgress: any;
  heroOpacity: any;
  heroY: any;
  heroScale: any;
  y1: any;
  y2: any;
  rotate: any;
}

export function HeroSection({
  smoothProgress,
  heroOpacity,
  heroY,
  heroScale,
  y1,
  y2,
  rotate
}: HeroSectionProps) {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-20 px-4">
      {/* Minimal grid background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />

      {/* Animated radial glow */}
      <motion.div
        style={{ scale: useTransform(smoothProgress, [0, 0.5], [1, 1.5]) }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] rounded-full blur-3xl"
      >
        <div className="w-full h-full bg-gradient-to-r from-primary/20 to-secondary/20 animate-pulse" />
      </motion.div>

      <motion.div
        style={{ opacity: heroOpacity, y: heroY, scale: heroScale }}
        className="container mx-auto relative z-10"
      >
        <div className="max-w-5xl mx-auto text-center space-y-6 md:space-y-8">
          <motion.div className="space-y-2 md:space-y-4 relative">
            {/* Handwritten intro with arrow */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -top-10 md:-top-14 left-4 md:left-8 lg:left-16 xl:left-24 flex items-end gap-1"
            >
              <span className="font-handwriting text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-neon-orange whitespace-nowrap">
                Hi I'm [Your Name]
              </span>
              {/* Curved arrow SVG */}
              <svg
                className="w-10 h-10 md:w-12 md:h-12 lg:w-18 lg:h-16 text-neon-orange -mb-4 md:-mb6"
                viewBox="3 17 100 90"
                fill="none"
              >
                <motion.path
                  d="M10 20 Q 30 80, 70 60 Q 90 50, 85 85"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.8 }}
                />
                <motion.path
                  d="M75 75 L 85 85 L 95 75"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 1.8 }}
                />
              </svg>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight tracking-tight pt-8 md:pt-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <AnimatedText text="Web Developer" stagger className="text-gradient glow-text" />
            </motion.h1>

            <motion.h2
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <AnimatedText delay={1.2} className="text-gradient-green glow-text-green">
                & Designer
              </AnimatedText>
            </motion.h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.8 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4"
          >
            <AnimatedText delay={2}>
              Passionate about creating beautiful, functional web experiences that make a difference
            </AnimatedText>
          </motion.p>

          <motion.div
            className="pt-4 md:pt-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 2.2 }}
          >
            <div className="inline-flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 glass-panel rounded-full">
              <motion.div
                className="w-2 h-2 bg-neon-green rounded-full"
                animate={{
                  scale: [0.75, 1.25, 0.75],
                  opacity: [1.7, 0.2, 1.7]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-xs md:text-sm text-muted-foreground">Available for freelance</span>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Floating geometric shapes with parallax - hidden on mobile */}
      <motion.div
        style={{ y: y1, rotate }}
        className="absolute top-1/4 right-1/4 w-16 md:w-32 h-16 md:h-32 border-2 border-primary/30 rounded-lg pointer-events-none sm:block"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-1/4 left-1/4 w-12 md:w-24 h-12 md:h-24 border-2 border-secondary/30 rounded-full pointer-events-none sm:block"
      />
      <motion.div
        style={{ y: y1 }}
        className="absolute top-1/3 left-1/3 w-8 md:w-16 h-8 md:h-16 border-2 border-neon-green/30 pointer-events-none sm:block"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* Minimal scroll indicator */}
      <motion.div
        className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 12, 0], opacity: [1, 0.5, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-px h-12 md:h-16 bg-gradient-to-b from-primary/0 via-primary to-primary/0" />
      </motion.div>
    </section>
  );
}