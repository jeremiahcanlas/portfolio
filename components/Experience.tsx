import Link from 'next/link';
import { useId } from 'react';
import labels from '../data/labels.json';
import resume from '../data/resume.json';
import { yearRange } from '../utils/dates';
import { SECTION_IDS } from './Layout';
import styles from './Experience.module.scss';

const Experience = () => {
  const headingId = useId();

  return (
    <section
      id={SECTION_IDS.experience}
      className={`container ${styles.section}`}
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className={styles.heading}>
        {labels.experience.heading}
      </h2>
      <ul className={styles.list}>
        {resume.employment.map((job) => (
          <li key={`${job.company}-${job.startDate}`} className={styles.row}>
            <span className={styles.role}>{job.position}</span>
            <span className={styles.years}>
              {yearRange(job.startDate, job.endDate)}
            </span>
            <span className={styles.company}>{job.company}</span>
          </li>
        ))}
      </ul>
      <Link href="/resume" className={styles.more}>
        {labels.experience.resumeLink}{' '}
        <span aria-hidden="true">{labels.arrows.forward}</span>
      </Link>
    </section>
  );
};

export default Experience;
