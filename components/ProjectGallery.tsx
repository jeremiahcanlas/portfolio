import { Box, HStack } from '@chakra-ui/react';
import Image from 'next/image';
import {
  m,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import type projects from '../data/projects.json';

type Project = (typeof projects)[number];

// How long each screenshot stays up before the next one fades in
const AUTO_ADVANCE_MS = 4000;
const FADE_SECONDS = 0.6;
// Only cycle while most of the frame is on screen
const IN_VIEW_AMOUNT = 0.6;

const ProjectGallery = ({ project }: { project: Project }) => {
  const { images } = project;
  const hasMultipleImages = images.length > 1;

  const tiltRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const isInView = useInView(galleryRef, { amount: IN_VIEW_AMOUNT });
  const prefersReducedMotion = useReducedMotion();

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

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-5, 5]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!tiltRef.current) return;
    const rect = tiltRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) / rect.width);
    y.set((e.clientY - centerY) / rect.height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const pause = () => setIsPaused(true);
  const resume = () => setIsPaused(false);

  return (
    <Box
      ref={galleryRef}
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocus={pause}
      onBlur={resume}
    >
      <m.div
        ref={tiltRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: 1000, transformStyle: 'preserve-3d' }}
      >
        <m.div
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <a href={project.url} target="_blank" rel="noopener noreferrer">
            <Box
              position="relative"
              display="block"
              overflow="hidden"
              borderRadius="lg"
              boxShadow="lg"
              width="100%"
              aspectRatio="16/9"
              sx={{
                '& img': {
                  transition: `transform 0.4s ease-out, opacity ${FADE_SECONDS}s ease-in-out`,
                },
                '&:hover img': { transform: 'scale(1.03)' },
                '@media (prefers-reduced-motion: reduce)': {
                  '& img': { transition: 'none' },
                  '&:hover img': { transform: 'none' },
                },
              }}
            >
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
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              ))}
            </Box>
          </a>
        </m.div>
      </m.div>

      {hasMultipleImages && (
        <HStack spacing="1" mt="3" justify="center">
          {images.map((image, index) => (
            <Box
              as="button"
              type="button"
              key={image.src}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show screenshot ${index + 1} of ${images.length}: ${image.alt}`}
              aria-current={index === activeIndex}
              // 24px tall hit area around a thin bar
              h="6"
              px="1"
              display="flex"
              alignItems="center"
              borderRadius="sm"
              _focusVisible={{ boxShadow: 'outline', outline: 'none' }}
            >
              <Box
                h="3px"
                w={index === activeIndex ? '8' : '4'}
                borderRadius="full"
                bg={index === activeIndex ? 'fg' : 'gray.500'}
                transition="width 0.3s ease-out, background-color 0.3s ease-out"
              />
            </Box>
          ))}
        </HStack>
      )}
    </Box>
  );
};

export default ProjectGallery;
