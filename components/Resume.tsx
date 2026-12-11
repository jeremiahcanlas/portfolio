import resume from '../data/resume.json';
import { getSocialLabel } from '../utils/social';
import styles from './Resume.module.scss';

// mailto: links open the mail app, so only web links get a new tab.
const externalLinkProps = (url: string) =>
  url.startsWith('mailto:')
    ? {}
    : { target: '_blank', rel: 'noopener noreferrer' };

const Resume = () => {
  const {
    name,
    title,
    specialty,
    summary,
    social,
    technical,
    employment,
    resumePath,
    workAuthorization,
  } = resume;

  return (
    <div className={`container ${styles.resume}`}>
      <h1 className={styles.name}>{name}</h1>
      <p className={styles.title}>
        {title} · {specialty}
      </p>

      <ul className={styles.contact}>
        {social.map((item) => (
          <li key={item.name}>
            <a
              href={item.url}
              aria-label={`${getSocialLabel(item.name)}: ${item.username}`}
              {...externalLinkProps(item.url)}
            >
              {item.username}
            </a>
          </li>
        ))}
      </ul>

      <div className={styles.summary}>
        <p>
          <b>Work authorization:</b> {workAuthorization}
        </p>
        <p>{summary}</p>
      </div>

      <a
        className={styles.download}
        href={resumePath}
        target="_blank"
        rel="noopener noreferrer"
      >
        Download PDF ↓
      </a>

      <section className={styles.section} aria-labelledby="skills-heading">
        <h2 id="skills-heading" className={styles.heading}>
          Technical skills
        </h2>
        <div className={styles.skills}>
          {technical.map((group) => (
            <div key={group.type} className={styles.skillGroup}>
              <h3>{group.type}</h3>
              <ul className={styles.chips}>
                {group.skills.map((skill) => (
                  <li key={skill} className={styles.chip}>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="employment-heading">
        <h2 id="employment-heading" className={styles.heading}>
          Employment
        </h2>
        {employment.map((job) => (
          <article
            key={`${job.company}-${job.startDate}`}
            className={styles.job}
          >
            <div className={styles.jobHead}>
              <h3 className={styles.jobTitle}>
                {job.position} <span>· {job.company}</span>
              </h3>
              <p className={styles.dates}>
                {job.startDate} – {job.endDate}
                {job.location && ` · ${job.location}`}
              </p>
            </div>
            <ul className={styles.objectives}>
              {job.objectives.map((objective) => (
                <li key={objective}>{objective}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </div>
  );
};

export default Resume;
