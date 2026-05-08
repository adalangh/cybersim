import { motion } from 'motion/react';

export function ScanLine() {
  return (
    <motion.div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 100 }}
    >
      <motion.div
        className="absolute w-full h-1 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent blur-sm"
        animate={{
          y: ['0%', '100%']
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear"
        }}
      />
    </motion.div>
  );
}
