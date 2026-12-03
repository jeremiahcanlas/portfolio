import {
  Badge,
  Box,
  Button,
  Container,
  Wrap,
  WrapItem,
  Stack,
  Text,
} from '@chakra-ui/react';
import Image from 'next/image';
import { m, useMotionValue, useTransform } from 'framer-motion';
import { useRef } from 'react';
import gradient from '../styles/gradients.module.scss';
import type projects from '../data/projects.json';

type Project = (typeof projects)[number];

const ProjectItem = ({ project }: { project: Project }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-5, 5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) / rect.width);
    y.set((e.clientY - centerY) / rect.height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Stack
      my={'2em'}
      direction={['column-reverse', 'column-reverse', 'row']}
      spacing="6"
    >
      <Container minW={['50%']} borderRadius="2px" padding="0">
        <Box>
          <Text as="h3" fontWeight={'700'} letterSpacing="1px" fontSize="1.5em">
            {project.name}
          </Text>
          <Text lineHeight={'7'} letterSpacing="0.2px" mt="1em">
            {project.details}
          </Text>
        </Box>

        <Box mt="1em">
          <Wrap mt="0.5em" maxW={'90%'} direction={'row'} spacing="1.5">
            {project.stack.map((item) => {
              return (
                <WrapItem key={item}>
                  <Badge
                    variant="subtle"
                    bg="gray.200"
                    color="gray.700"
                    textTransform="none"
                    fontSize="0.8em"
                    fontWeight={500}
                    borderRadius="full"
                    px="2.5"
                    py="0.5"
                  >
                    {item}
                  </Badge>
                </WrapItem>
              );
            })}
          </Wrap>{' '}
        </Box>
        <Stack mt="1em" direction={'row'}>
          <Button
            as="a"
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className={gradient.lightBGradient}
          >
            See Live
          </Button>
          <Button
            as="a"
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            borderRadius="2px"
            variant="ghost"
          >
            Source Code
          </Button>
        </Stack>
      </Container>

      <Container margin="0" p={0}>
        <m.div
          ref={ref}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            perspective: 1000,
            transformStyle: 'preserve-3d',
          }}
        >
          <m.div
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <a href={project.url} target="_blank" rel="noreferrer">
              <Box
                position="relative"
                display="block"
                overflow={'hidden'}
                borderRadius="lg"
                boxShadow="lg"
                width="100%"
                height="auto"
                aspectRatio="16/9"
                sx={{
                  '& img': { transition: 'transform 0.4s ease-out' },
                  '&:hover img': { transform: 'scale(1.03)' },
                  '@media (prefers-reduced-motion: reduce)': {
                    '&:hover img': { transform: 'none' },
                  },
                }}
              >
                <Image
                  src={project.image}
                  alt={`${project.name} image`}
                  fill
                  style={{ objectFit: 'cover' }}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </Box>
            </a>
          </m.div>
        </m.div>
      </Container>
    </Stack>
  );
};

export default ProjectItem;
