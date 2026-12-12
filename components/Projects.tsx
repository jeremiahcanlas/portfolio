import { useId } from 'react';
import labels from '../data/labels.json';
import projects from '../data/projects.json';
import { fillTemplate } from '../utils/template';
import ExternalLink from './ExternalLink';
import { SECTION_IDS } from './Layout';
import ProjectGallery from './ProjectGallery';
import styles from './Projects.module.scss';

const Projects = () => {
  const headingId = useId();

  return (
    <section
      id={SECTION_IDS.work}
      className={`container ${styles.section}`}
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className={styles.heading}>
        {labels.work.heading}
      </h2>
      <div className={styles.grid}>
        {projects.map((project) => (
          <article key={project.name} className={styles.card}>
            <ProjectGallery project={project} />
            <h3 className={styles.name}>{project.name}</h3>
            <p className={styles.summary}>{project.summary}</p>
            <ul className={styles.chips} aria-label={labels.work.stackLabel}>
              {project.stack.map((item) => (
                <li key={item} className={styles.chip}>
                  {item}
                </li>
              ))}
            </ul>
            <div className={styles.links}>
              <ExternalLink href={project.url}>
                {labels.work.liveLink}
                <span className="sr-only"> {project.name}</span>
              </ExternalLink>
              <ExternalLink href={project.repo}>
                {labels.work.codeLink}
                <span className="sr-only">
                  {' '}
                  {fillTemplate(labels.work.codeLinkContext, {
                    project: project.name,
                  })}
                </span>
              </ExternalLink>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
