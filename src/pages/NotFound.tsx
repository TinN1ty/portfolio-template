import { useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import Header from '@/components/Header';
import { motion } from "framer-motion";

const NotFound = () => {
  const location = useLocation();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div ref={containerRef} className="min-h-screen bg-background">
      <Header />
      <div className="flex min-h-screen items-center justify-center bg-muted">
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold">404</h1>
          <p className="mb-4 text-xl text-muted-foreground">Oops! Page not found</p>
          <a href="/" className="text-primary underline hover:text-primary/90">
          Return to Home
        </a>
      </div>
    </div>
          {/* Footer */}
      <footer className="py-8 border-t border-border/10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="container mx-auto px-4 text-center"
        >
          <p className="text-sm text-muted-foreground">
            © 2025 — Designed with <span className="text-gradient">precision</span>
          </p>
        </motion.div>
      </footer>
    </div>
  );
};

export default NotFound;
