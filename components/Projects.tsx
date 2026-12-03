import { Box, Container, Text } from '@chakra-ui/react';
import projects from '../data/projects.json';
import ProjectItem from './ProjectItem';
import { m } from 'framer-motion';

const Projects = () => {
  return (
    <Container id="project-section" maxW="content" py={['3em', '5em']}>
      <Text as="h2" fontSize="2.2rem" fontWeight={700} letterSpacing="1px">
        Projects
      </Text>

      <Box width={'100%'}>
        {projects.map((project) => {
          return (
            <m.div
              key={project.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <ProjectItem project={project} />
            </m.div>
          );
        })}
      </Box>
    </Container>
  );
};

export default Projects;
