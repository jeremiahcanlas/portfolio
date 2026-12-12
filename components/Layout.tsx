import Link from 'next/link';
import type { ReactNode } from 'react';
import labels from '../data/labels.json';
import resume from '../data/resume.json';
import Footer from './Footer';
import styles from './Layout.module.scss';

export const SECTION_IDS = {
  work: 'work',
  experience: 'experience',
} as const;

const Layout = ({ children }: { children: ReactNode }) => (
  <div className={styles.shell}>
    {/* The header spans the full width so content scrolling under it is
        covered edge to edge; the inner .container keeps it aligned */}
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Link href="/" className={styles.brand}>
          {resume.name}
        </Link>
        <nav className={styles.nav} aria-label={labels.nav.ariaLabel}>
          <Link href={`/#${SECTION_IDS.work}`}>{labels.nav.work}</Link>
          <Link href={`/#${SECTION_IDS.experience}`}>
            {labels.nav.experience}
          </Link>
          <Link href="/resume">{labels.nav.resume}</Link>
        </nav>
      </div>
    </header>
    <main className={styles.main}>{children}</main>
    <Footer />
  </div>
);

export default Layout;
