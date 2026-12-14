"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ y: 0 }}
      whileInView={reduceMotion ? undefined : { y: [10, 0], opacity: [0.82, 1] }}
      viewport={{ once: true, amount: 0.13 }}
      transition={{ duration: 0.48, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}
