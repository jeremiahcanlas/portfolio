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
import gradient from '../styles/gradients.module.scss';
import type projects from '../data/projects.json';
import ProjectGallery from './ProjectGallery';

type Project = (typeof projects)[number];

const ProjectItem = ({ project }: { project: Project }) => {
  return (
    <Stack
      my={'2em'}
      direction={['column-reverse', 'column-reverse', 'row']}
      gap="6"
    >
      <Container minW={['50%']} padding="0">
        <Box>
          <Text as="h3" fontWeight={'700'} letterSpacing="1px" fontSize="1.5em">
            {project.name}
          </Text>
          <Text lineHeight="1.75rem" letterSpacing="0.2px" mt="1em">
            {project.details}
          </Text>
        </Box>

        <Box mt="1em">
          <Wrap mt="0.5em" maxW={'90%'} direction={'row'} gap="1.5">
            {project.stack.map((item) => (
              <WrapItem key={item}>
                <Badge
                  variant="subtle"
                  bg="badgeBg"
                  color="badgeFg"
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
            ))}
          </Wrap>
        </Box>
        <Stack mt="1em" direction={'row'}>
          <Button asChild className={gradient.gradientBorder}>
            <a href={project.url} target="_blank" rel="noopener noreferrer">
              See Live
            </a>
          </Button>
          <Button asChild variant="ghost">
            <a href={project.repo} target="_blank" rel="noopener noreferrer">
              Source Code
            </a>
          </Button>
        </Stack>
      </Container>

      <Container margin="0" p={0}>
        <ProjectGallery project={project} />
      </Container>
    </Stack>
  );
};

export default ProjectItem;
