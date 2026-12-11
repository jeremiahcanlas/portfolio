import Link from 'next/link';
import type { ReactNode } from 'react';
import resume from '../data/resume.json';
import Footer from './Footer';
import styles from './Layout.module.scss';

export const SECTION_IDS = {
  work: 'work',
  experience: 'experience',
} as const;

const Layout = ({ children }: { children: ReactNode }) => (
  <div className={styles.shell}>
    <header className={`container ${styles.header}`}>
      <Link href="/" className={styles.brand}>
        {resume.name}
      </Link>
      <nav className={styles.nav} aria-label="Main">
        <Link href={`/#${SECTION_IDS.work}`}>Work</Link>
        <Link href={`/#${SECTION_IDS.experience}`}>Experience</Link>
        <Link href="/resume">Resume</Link>
      </nav>
    </header>
    <main className={styles.main}>{children}</main>
    <Footer />
  </div>
);

export default Layout;
