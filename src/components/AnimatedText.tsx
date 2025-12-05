import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface AnimatedTextProps {
  children?: ReactNode;
  text?: string;
  className?: string;
  delay?: number;
  stagger?: boolean;
}

export default function AnimatedText({ children, text, className = '', delay = 0, stagger = false }: AnimatedTextProps) {
  const content = text || (children && typeof children === 'string' ? children : '');
  
  if (stagger) {
    const lines = content.split('\n');
    let globalIndex = 0;
    
    return (
      <span className={className}>
        {lines.map((line, lineIndex) => (
          <span key={lineIndex}>
            {line.split(' ').map((word, wordIndex) => (
              <span key={`${lineIndex}-${wordIndex}`}>
                <motion.span
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: delay + globalIndex++ * 0.1,
                    ease: [0.6, 0.01, 0.05, 0.95]
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
                {wordIndex < line.split(' ').length - 1 && '\u00A0'}
              </span>
            ))}
            {lineIndex < lines.length - 1 && <br />}
          </span>
        ))}
      </span>
    );
  }
  
  const lines = content.split('\n');
  return (
    <motion.span
      initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.6, 0.01, 0.05, 0.95]
      }}
      className={className}
    >
      {lines.map((line, index) => (
        <span key={index}>
          {line}
          {index < lines.length - 1 && <br />}
        </span>
      ))}
    </motion.span>
  );
}
