import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { FocusEvent, PointerEvent, RefObject } from 'react';
import labels from '../data/labels.json';
import type projects from '../data/projects.json';
import tokens from '../styles/tokens.json';
import { fillTemplate } from '../utils/template';
import { useMotion } from './MotionContext';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';
import styles from './ProjectGallery.module.scss';

type Project = (typeof projects)[number];

// How long each screenshot stays up before the next one fades in
const AUTO_ADVANCE_MS = 4000;
// Only cycle while most of the frame is on screen
const IN_VIEW_AMOUNT = 0.6;

// How wide a card is at each viewport width, so the browser downloads a
// screenshot that fits. Projects.module.scss lays the grid out with the same
// tokens: one card per row until two minimum-width cards, the gap between
// them and both page gutters fit (840px), then two, which stop growing once
// the page reaches its max width (520px each).
const { containerMaxWidth, gutter, cardMinWidth, cardGap } = tokens;
const TWO_COLUMNS_FROM = 2 * cardMinWidth + cardGap + 2 * gutter;
const WIDEST_CARD = (containerMaxWidth - 2 * gutter - cardGap) / 2;
const IMAGE_SIZES = [
  `(max-width: ${TWO_COLUMNS_FROM - 1}px) calc(100vw - ${2 * gutter}px)`,
  `(max-width: ${containerMaxWidth - 1}px) calc(50vw - ${gutter + cardGap / 2}px)`,
  `${WIDEST_CARD}px`,
].join(', ');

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
  const [isHovered, setIsHovered] = useState(false);
  const [hasKeyboardFocus, setHasKeyboardFocus] = useState(false);
  const { isInView, hasBeenInView } = useInView(galleryRef);
  const prefersReducedMotion = usePrefersReducedMotion();
  // The hero's "Pause motion" button stops the galleries too
  const { isMotionPaused } = useMotion();

  const shouldAutoAdvance =
    hasMultipleImages &&
    isInView &&
    !isHovered &&
    !hasKeyboardFocus &&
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

  // Only a mouse counts as hovering. A tap on a touch screen also fires
  // pointerenter, but no leave until the next tap somewhere else, which would
  // keep the gallery paused long after the finger is gone.
  const handlePointerEnter = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') setIsHovered(true);
  };
  const handlePointerLeave = () => setIsHovered(false);

  // Only keyboard focus pauses. A clicked or tapped dot takes focus too, but
  // it doesn't match :focus-visible, so it doesn't stop the gallery.
  const handleFocus = (event: FocusEvent) => {
    setHasKeyboardFocus(event.target.matches(':focus-visible'));
  };
  // Tabbing from one dot to the next stays inside the gallery: not a leave
  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (event.currentTarget.contains(event.relatedTarget)) return;
    setHasKeyboardFocus(false);
  };

  return (
    <div
      ref={galleryRef}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      <div className={styles.frame}>
        {/* Screenshots are stacked, so switching is an opacity crossfade.
            Only the first loads with the page; the rest mount once the
            gallery is on screen, about 4s before the first switch. After
            that they stay mounted, so a switch never waits on a download. */}
        {images.map((image, index) => {
          const isShown = index === activeIndex;
          const shouldLoad = hasBeenInView || isShown;
          if (!shouldLoad) return null;
          return (
            <Image
              key={image.src}
              src={image.src}
              // Hidden slides get empty alt so screen readers only hear the visible one
              alt={isShown ? image.alt : ''}
              fill
              className={
                isShown
                  ? `${styles.screenshot} ${styles.isShown}`
                  : styles.screenshot
              }
              sizes={IMAGE_SIZES}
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
              aria-label={fillTemplate(labels.gallery.showScreenshot, {
                current: index + 1,
                total: images.length,
                description: image.alt,
              })}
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
