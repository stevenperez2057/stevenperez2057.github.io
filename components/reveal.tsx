'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

export function HeroActions({children}:{children:ReactNode}) {
  const reduce = useReducedMotion();
  return <motion.div className="actions" initial={false} animate={{y:0,opacity:1}} whileHover={reduce ? undefined : { y:-2 }} transition={{duration:0.15}}>{children}</motion.div>;
}
