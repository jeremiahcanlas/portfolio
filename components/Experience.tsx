import Link from 'next/link';
import labels from '../data/labels.json';
import resume from '../data/resume.json';
import { yearRange } from '../utils/dates';
import { ROUTES } from '../utils/routes';
import LabelledSection from './LabelledSection';
import { SECTION_IDS } from './Layout';
import styles from './Experience.module.scss';

const Experience = () => (
  <LabelledSection
    id={SECTION_IDS.experience}
    className={`container ${styles.section}`}
    headingClassName={styles.heading}
    heading={labels.experience.heading}
  >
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
    <Link href={ROUTES.resume} className={styles.more}>
      {labels.experience.resumeLink}{' '}
      <span aria-hidden="true">{labels.arrows.forward}</span>
    </Link>
  </LabelledSection>
);

export default Experience;
