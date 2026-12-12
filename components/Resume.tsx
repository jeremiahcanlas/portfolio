import { useId } from 'react';
import labels from '../data/labels.json';
import resume from '../data/resume.json';
import { getSocialLabel } from '../utils/social';
import ExternalLink from './ExternalLink';
import styles from './Resume.module.scss';

type SocialLink = (typeof resume.social)[number];

// mailto: links open the mail app, so only web links get a new tab.
const isMailLink = (url: string) => url.startsWith('mailto:');

const contactLinkProps = (url: string) =>
  isMailLink(url) ? {} : { target: '_blank', rel: 'noopener noreferrer' };

// The link text is just the username, so the label also names the service,
// and says when the link opens a new tab.
const contactLinkLabel = (item: SocialLink) => {
  const label = `${getSocialLabel(item.name)}: ${item.username}`;
  return isMailLink(item.url) ? label : `${label} ${labels.opensInNewTab}`;
};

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
  const skillsHeadingId = useId();
  const employmentHeadingId = useId();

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
              aria-label={contactLinkLabel(item)}
              {...contactLinkProps(item.url)}
            >
              {item.username}
            </a>
          </li>
        ))}
      </ul>

      <div className={styles.summary}>
        <p>
          <b>{labels.resume.workAuthorization}</b> {workAuthorization}
        </p>
        <p>{summary}</p>
      </div>

      <ExternalLink
        className={styles.download}
        href={resumePath}
        arrow={labels.arrows.download}
      >
        {labels.resume.download}
      </ExternalLink>

      <section className={styles.section} aria-labelledby={skillsHeadingId}>
        <h2 id={skillsHeadingId} className={styles.heading}>
          {labels.resume.skillsHeading}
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

      <section className={styles.section} aria-labelledby={employmentHeadingId}>
        <h2 id={employmentHeadingId} className={styles.heading}>
          {labels.resume.employmentHeading}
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
