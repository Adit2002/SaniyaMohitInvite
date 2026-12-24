'use client';

import { MotionConfig } from 'framer-motion';

// reducedMotion="user" turns off Framer Motion transforms for users who prefer reduced motion
export default function Providers({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
