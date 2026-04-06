import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
export function ParticleBackground() {
  const particles = useMemo(() => {
    return Array.from(
      {
        length: 50
      },
      (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 1,
        duration: Math.random() * 8 + 6,
        delay: Math.random() * 5,
        opacity: Math.random() * 0.3 + 0.05
      })
    );
  }, []);
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Static dot grid */}
      <div className="absolute inset-0 bg-particles opacity-40"></div>

      {/* Animated floating particles */}
      {particles.map((p) =>
      <motion.div
        key={p.id}
        className="absolute rounded-full bg-[var(--particle-dot)]"
        style={{
          left: `${p.x}%`,
          top: `${p.y}%`,
          width: p.size,
          height: p.size
        }}
        animate={{
          y: [0, -30, 0, 20, 0],
          x: [0, 15, -10, 5, 0],
          opacity: [
          p.opacity,
          p.opacity * 2,
          p.opacity,
          p.opacity * 1.5,
          p.opacity]

        }}
        transition={{
          duration: p.duration,
          delay: p.delay,
          repeat: Infinity,
          ease: 'easeInOut'
        }} />

      )}
    </div>);

}