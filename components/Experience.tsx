import Link from 'next/link';
import resume from '../data/resume.json';
import { yearRange } from '../utils/dates';
import { SECTION_IDS } from './Layout';
import styles from './Experience.module.scss';

const Experience = () => (
  <section
    id={SECTION_IDS.experience}
    className={`container ${styles.section}`}
    aria-labelledby="experience-heading"
  >
    <h2 id="experience-heading" className={styles.heading}>
      Experience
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
      Full resume →
    </Link>
  </section>
);

export default Experience;
