import { motion } from 'framer-motion';
import { Github, Twitter, MessageCircle } from 'lucide-react';
import { GravityStarsBackground } from '@/components/animate-ui/components/backgrounds/gravity-stars';

export default function Footer() {
  return (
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
              href="https://x.com/your-twitter-handle"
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
              href="https://wa.me/your-whatsapp-number"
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
            © {new Date().getFullYear()} — Designed with <span className="text-gradient">precision</span> <span>by nasro T</span>
          </p>
        </div>
      </motion.div>
    </footer>
  );
}