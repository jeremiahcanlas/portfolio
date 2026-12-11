import type { ReactNode } from 'react';
import labels from '../data/labels.json';

type ExternalLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  arrow?: string;
};

// A link that opens in a new tab. The arrow is only a visual hint, so it's
// hidden from screen readers, which hear "(opens in new tab)" instead.
const ExternalLink = ({
  href,
  children,
  className,
  arrow = labels.arrows.external,
}: ExternalLinkProps) => (
  <a
    href={href}
    className={className}
    target="_blank"
    rel="noopener noreferrer"
  >
    {children} <span aria-hidden="true">{arrow}</span>
    <span className="sr-only"> {labels.opensInNewTab}</span>
  </a>
);

export default ExternalLink;
