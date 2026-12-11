import projects from '../data/projects.json';
import { SECTION_IDS } from './Layout';
import ProjectGallery from './ProjectGallery';
import styles from './Projects.module.scss';

const Projects = () => (
  <section
    id={SECTION_IDS.work}
    className={`container ${styles.section}`}
    aria-labelledby="work-heading"
  >
    <h2 id="work-heading" className={styles.heading}>
      Selected work
    </h2>
    <div className={styles.grid}>
      {projects.map((project) => (
        <article key={project.name} className={styles.card}>
          <ProjectGallery project={project} />
          <h3 className={styles.name}>{project.name}</h3>
          <p className={styles.summary}>{project.summary}</p>
          <ul className={styles.chips} aria-label="Built with">
            {project.stack.map((item) => (
              <li key={item} className={styles.chip}>
                {item}
              </li>
            ))}
          </ul>
          <div className={styles.links}>
            <a href={project.url} target="_blank" rel="noopener noreferrer">
              Live ↗<span className="sr-only"> {project.name}</span>
            </a>
            <a href={project.repo} target="_blank" rel="noopener noreferrer">
              Code ↗<span className="sr-only"> for {project.name}</span>
            </a>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Projects;
