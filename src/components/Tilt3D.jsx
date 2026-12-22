import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';

/**
 * Lightweight pointer-tilt wrapper (3D depth without WebGL).
 * Disabled automatically for users who prefer reduced motion.
 */
export default function Tilt3D({
  children,
  className = '',
  max = 9,
  scale = 1.015,
  style,
}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);

  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [max, -max]), {
    stiffness: 220,
    damping: 20,
    mass: 0.4,
  });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-max, max]), {
    stiffness: 220,
    damping: 20,
    mass: 0.4,
  });
  const lift = useSpring(0, { stiffness: 200, damping: 22 });

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType === 'touch') return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect || !rect.width || !rect.height) return;
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const reset = () => {
    px.set(0);
    py.set(0);
    lift.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => !reduceMotion && lift.set(scale)}
      onPointerLeave={reset}
      style={{
        rotateX,
        rotateY,
        scale: lift,
        transformPerspective: 900,
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}
