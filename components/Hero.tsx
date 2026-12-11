import hero from '../data/hero.json';
import Rotator, { rotatorKeyframes } from './Rotator';
import styles from './Hero.module.scss';

const KEYFRAMES = 'hero-rotate';

const listForScreenReaders = (items: string[]) =>
  items.length > 1
    ? `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`
    : items.join('');

const Hero = () => {
  const words = hero.rotator.map((item) => item.text);
  const places = hero.rotator.map((item) => `↳ ${item.where}`);

  return (
    <section className={`container ${styles.hero}`}>
      {/* Static CSS: the same keyframes drive the words and their captions,
          so they always move together */}
      <style
        dangerouslySetInnerHTML={{
          __html: rotatorKeyframes(KEYFRAMES, words.length),
        }}
      />
      <p className={styles.eyebrow}>{hero.eyebrow}</p>
      <h1 className={styles.title}>
        {hero.greeting.map((line) => (
          <span key={line} className={styles.line}>
            <span className={styles.lineInner}>{line}</span>
          </span>
        ))}
      </h1>
      <p className={styles.build}>
        <span className="sr-only">
          {hero.lead}{' '}
          {listForScreenReaders(words.map((word) => word.replace(/\.$/, '')))}.
        </span>
        <span aria-hidden="true">
          {hero.lead}{' '}
          <Rotator items={words} name={KEYFRAMES} itemClassName={styles.word} />
        </span>
      </p>
      <p className={styles.caption} aria-hidden="true">
        <Rotator items={places} name={KEYFRAMES} />
      </p>
      <p className={styles.info}>{hero.info}</p>
    </section>
  );
};

export default Hero;
