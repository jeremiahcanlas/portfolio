import { m } from 'framer-motion';
import type { ReactNode } from 'react';

// Fades its children in once, when they scroll into view.
const FadeIn = ({
  delay = 0.1,
  children,
}: {
  delay?: number;
  children: ReactNode;
}) => (
  <m.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true, margin: '-100px' }}
    transition={{ delay, duration: 0.5 }}
  >
    {children}
  </m.div>
);

export default FadeIn;
