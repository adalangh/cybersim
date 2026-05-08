import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface GlitchTextProps {
  children: string;
  className?: string;
}

export function GlitchText({ children, className = '' }: GlitchTextProps) {
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 100);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative ${className}`}>
      <span className="relative z-10">{children}</span>
      {glitch && (
        <>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.8, 0] }}
            transition={{ duration: 0.1 }}
            className="absolute inset-0 text-red-500"
            style={{ transform: 'translate(-2px, -2px)' }}
          >
            {children}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.8, 0] }}
            transition={{ duration: 0.1 }}
            className="absolute inset-0 text-cyan-500"
            style={{ transform: 'translate(2px, 2px)' }}
          >
            {children}
          </motion.span>
        </>
      )}
    </div>
  );
}
