import resume from '../data/resume.json';
import { getSocialLabel } from '../utils/social';
import styles from './Footer.module.scss';

const Footer = () => (
  <footer className={`container ${styles.footer}`}>
    <p>
      © {new Date().getFullYear()} {resume.name}
    </p>
    <div className={styles.links}>
      {resume.social
        .filter((item) => item.showInFooter)
        .map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {getSocialLabel(item.name)} ↗
          </a>
        ))}
    </div>
  </footer>
);

export default Footer;
