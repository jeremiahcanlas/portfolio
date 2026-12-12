import { useRef } from 'react';
import hero from '../data/hero.json';
import site from '../data/site.json';
import { useMotion } from './MotionContext';
import Rotator, { rotatorKeyframes, SECONDS_PER_ITEM } from './Rotator';
import { usePausableAnimations } from './usePausableAnimations';
import styles from './Hero.module.scss';

const KEYFRAMES = 'hero-rotate';

// Joins the rotator lines into one sentence for screen readers ("a, b, and
// c"). Intl.ListFormat brings the commas and "and" for the page's language,
// so neither is hardcoded copy.
const listForScreenReaders = new Intl.ListFormat(site.language, {
  type: 'conjunction',
});

const Hero = () => {
  const words = hero.rotator.map((item) => ({ id: item.id, label: item.text }));
  const places = hero.rotator.map((item) => ({
    id: item.id,
    label: `${hero.captionPrefix} ${item.where}`,
  }));

  const heroRef = useRef<HTMLElement>(null);
  const { isMotionPaused, toggleMotion } = useMotion();
  usePausableAnimations(heroRef, {
    isPaused: isMotionPaused,
    steppedAnimation: KEYFRAMES,
    stepMs: SECONDS_PER_ITEM * 1000,
  });

  return (
    <section ref={heroRef} className={`container ${styles.hero}`}>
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
          {listForScreenReaders.format(
            words.map((word) => word.label.replace(/\.$/, ''))
          )}
          .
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
      {/* Also stops the project galleries, which read the same shared state */}
      <button type="button" className={styles.toggle} onClick={toggleMotion}>
        {isMotionPaused ? hero.playLabel : hero.pauseLabel}
      </button>
    </section>
  );
};

export default Hero;
