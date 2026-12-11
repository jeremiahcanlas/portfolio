import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import type projects from '../data/projects.json';
import { useMotion } from './MotionContext';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';
import styles from './ProjectGallery.module.scss';

type Project = (typeof projects)[number];

// How long each screenshot stays up before the next one fades in
const AUTO_ADVANCE_MS = 4000;
// Only cycle while most of the frame is on screen
const IN_VIEW_AMOUNT = 0.6;

// Whether most of the element is on screen now, and whether it ever has been
const useInView = (ref: RefObject<HTMLElement | null>) => {
  const [isInView, setIsInView] = useState(false);
  const [hasBeenInView, setHasBeenInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) setHasBeenInView(true);
      },
      { threshold: IN_VIEW_AMOUNT }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return { isInView, hasBeenInView };
};

const ProjectGallery = ({ project }: { project: Project }) => {
  const { images } = project;
  const hasMultipleImages = images.length > 1;

  const galleryRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoveredOrFocused, setIsHoveredOrFocused] = useState(false);
  const { isInView, hasBeenInView } = useInView(galleryRef);
  const prefersReducedMotion = usePrefersReducedMotion();
  // The hero's "Pause motion" button stops the galleries too
  const { isMotionPaused } = useMotion();

  const shouldAutoAdvance =
    hasMultipleImages &&
    isInView &&
    !isHoveredOrFocused &&
    !isMotionPaused &&
    !prefersReducedMotion;

  // A timeout per slide (not an interval) so picking a dot restarts the clock
  useEffect(() => {
    if (!shouldAutoAdvance) return;
    const timeoutId = setTimeout(() => {
      setActiveIndex((index) => (index + 1) % images.length);
    }, AUTO_ADVANCE_MS);
    return () => clearTimeout(timeoutId);
  }, [activeIndex, shouldAutoAdvance, images.length]);

  const holdStill = () => setIsHoveredOrFocused(true);
  const letGo = () => setIsHoveredOrFocused(false);

  return (
    <div
      ref={galleryRef}
      onMouseEnter={holdStill}
      onMouseLeave={letGo}
      onFocus={holdStill}
      onBlur={letGo}
    >
      <div className={styles.frame}>
        {/* Screenshots are stacked, so switching is an opacity crossfade.
            Only the first loads with the page; the rest mount once the
            gallery is on screen, about 4s before the first switch. After
            that they stay mounted, so a switch never waits on a download. */}
        {images.map((image, index) => {
          const shouldLoad = hasBeenInView || index === activeIndex;
          if (!shouldLoad) return null;
          return (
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
          );
        })}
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
