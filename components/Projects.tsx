import { Box, Text } from '@chakra-ui/react';
import portfolioData from '../data/data.json';
import ProjectItem from './ProjectItem';
import { motion } from 'framer-motion';

const Projects = () => {
  const { projects } = portfolioData;

  return (
    <Box
      className="project-section"
      maxW={['90%', '70%']}
      my="20em"
      mx="auto"
      height={'100%'}
    >
      <Text
        style={{ letterSpacing: '1px', fontWeight: 700, fontSize: '2.2em' }}
      >
        Projects
      </Text>

      <Box width={'100%'}>
        {projects.map((project) => {
          return (
            <motion.div
              key={project.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <ProjectItem project={project} />
            </motion.div>
          );
        })}
      </Box>
    </Box>
  );
};

export default Projects;
