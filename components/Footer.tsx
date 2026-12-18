import resume from '../data/resume.json';
import ExternalLink from './ExternalLink';
import styles from './Footer.module.scss';

const Footer = () => (
  <footer className={`container ${styles.footer}`}>
    <p>
      {/* Fixed at build time in next.config.mjs. Calling new Date() here would
          let the static HTML and the browser disagree after New Year. */}
      © {process.env.BUILD_YEAR} {resume.name}
    </p>
    <div className={styles.links}>
      {resume.social
        .filter((item) => item.showInFooter)
        .map((item) => (
          <ExternalLink key={item.url} href={item.url}>
            {item.label}
          </ExternalLink>
        ))}
    </div>
  </footer>
);

export default Footer;
