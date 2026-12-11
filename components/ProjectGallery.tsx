import Image from 'next/image';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { RefObject } from 'react';
import type projects from '../data/projects.json';
import styles from './ProjectGallery.module.scss';

type Project = (typeof projects)[number];

// How long each screenshot stays up before the next one fades in
const AUTO_ADVANCE_MS = 4000;
// Only cycle while most of the frame is on screen
const IN_VIEW_AMOUNT = 0.6;

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

const subscribeToReducedMotion = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};

const usePrefersReducedMotion = () =>
  useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false
  );

const useInView = (ref: RefObject<HTMLElement | null>) => {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: IN_VIEW_AMOUNT }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
};

const ProjectGallery = ({ project }: { project: Project }) => {
  const { images } = project;
  const hasMultipleImages = images.length > 1;

  const galleryRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const isInView = useInView(galleryRef);
  const prefersReducedMotion = usePrefersReducedMotion();

  const shouldAutoAdvance =
    hasMultipleImages && isInView && !isPaused && !prefersReducedMotion;

  // A timeout per slide (not an interval) so picking a dot restarts the clock
  useEffect(() => {
    if (!shouldAutoAdvance) return;
    const timeoutId = setTimeout(() => {
      setActiveIndex((index) => (index + 1) % images.length);
    }, AUTO_ADVANCE_MS);
    return () => clearTimeout(timeoutId);
  }, [activeIndex, shouldAutoAdvance, images.length]);

  const pause = () => setIsPaused(true);
  const resume = () => setIsPaused(false);

  return (
    <div
      ref={galleryRef}
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocus={pause}
      onBlur={resume}
    >
      <div className={styles.frame}>
        {/* All screenshots stay mounted and stacked, so switching is an
            opacity crossfade instead of a fresh image load */}
        {images.map((image, index) => (
          <Image
            key={image.src}
            src={image.src}
            // Hidden slides get empty alt so screen readers only hear the visible one
            alt={index === activeIndex ? image.alt : ''}
            fill
            style={{
              objectFit: 'cover',
              opacity: index === activeIndex ? 1 : 0,
            }}
            sizes="(max-width: 860px) 100vw, 540px"
          />
        ))}
      </div>

      {hasMultipleImages && (
        <div className={styles.dots}>
          {images.map((image, index) => (
            <button
              type="button"
              key={image.src}
              className={styles.dot}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show screenshot ${index + 1} of ${images.length}: ${image.alt}`}
              aria-current={index === activeIndex}
            >
              <span />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectGallery;
