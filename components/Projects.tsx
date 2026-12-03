import { Box, Container } from '@chakra-ui/react';
import projects from '../data/projects.json';
import { SECTION_IDS } from '../utils/scrollTo';
import FadeIn from './FadeIn';
import ProjectItem from './ProjectItem';
import SectionHeading from './SectionHeading';

const Projects = () => {
  return (
    <Container id={SECTION_IDS.projects} maxW="content" py={['3em', '5em']}>
      <SectionHeading>Projects</SectionHeading>

      <Box width={'100%'}>
        {projects.map((project) => (
          <FadeIn key={project.name} delay={0.2}>
            <ProjectItem project={project} />
          </FadeIn>
        ))}
      </Box>
    </Container>
  );
};

export default Projects;
