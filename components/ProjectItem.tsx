import {
  Badge,
  Box,
  Button,
  Container,
  Wrap,
  WrapItem,
  Stack,
  Text,
  useColorMode,
} from '@chakra-ui/react';
import Image from 'next/image';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useRef } from 'react';
import gradient from '../styles/gradients.module.scss';
import styles from '../styles/projects.module.scss';

const ProjectItem = ({ project }: any) => {
  const { colorMode } = useColorMode();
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
    <Stack my={'2em'} direction={['column', 'column', 'row']} spacing="6">
      <Container minW={['50%']} borderRadius="2px" padding="0">
        <Box>
          <Text fontWeight={'700'} letterSpacing="1px" fontSize="1.5em">
            {project.name}
          </Text>
          <Text lineHeight={'7'} letterSpacing="0.2px" mt="1em">
            {project.details}
          </Text>
        </Box>

        <Box mt="1em">
          <Wrap mt="0.5em" maxW={'90%'} direction={'row'} spacing="1.5">
            {project.stack.map((item: string) => {
              return (
                <WrapItem key={item}>
                  <Badge
                    variant={colorMode === 'light' ? 'outline' : 'subtle'}
                    fontSize="0.7em"
                  >
                    {item}
                  </Badge>
                </WrapItem>
              );
            })}
          </Wrap>{' '}
        </Box>
        <Stack mt="1em" direction={'row'}>
          <a href={project.url} target="_blank" rel="noreferrer">
            <Button
              className={
                colorMode === 'light'
                  ? gradient.lightBGradient
                  : gradient.darkBGradient
              }
            >
              See Live
            </Button>
          </a>
          <a href={project.repo} target="_blank" rel="noreferrer">
            <Button
              borderRadius="2px"
              variant="ghost"
              className={styles.buttonstyle}
            >
              Source Code
            </Button>
          </a>
        </Stack>
      </Container>

      <Container margin="0" p={0}>
        <motion.div
          ref={ref}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            perspective: 1000,
            transformStyle: 'preserve-3d',
          }}
        >
          <motion.div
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
                border="2px solid white"
                overflow={'hidden'}
                width="100%"
                height="auto"
                aspectRatio="16/9"
              >
                <Image
                  src={
                    project.altImage && colorMode === 'light'
                      ? project.altImage
                      : project.image
                  }
                  alt={`${project.name} image`}
                  fill
                  style={{ objectFit: 'cover' }}
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </Box>
            </a>
          </motion.div>
        </motion.div>
      </Container>
    </Stack>
  );
};

export default ProjectItem;
