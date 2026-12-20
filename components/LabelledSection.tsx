import { useId } from 'react';
import type { ReactNode } from 'react';

type LabelledSectionProps = {
  heading: string;
  // Only for sections that anchor links jump to
  id?: string;
  className?: string;
  headingClassName?: string;
  children: ReactNode;
};

// A section named by its own heading, so screen readers list it as a landmark
const LabelledSection = ({
  heading,
  id,
  className,
  headingClassName,
  children,
}: LabelledSectionProps) => {
  const headingId = useId();

  return (
    <section id={id} className={className} aria-labelledby={headingId}>
      <h2 id={headingId} className={headingClassName}>
        {heading}
      </h2>
      {children}
    </section>
  );
};

export default LabelledSection;
