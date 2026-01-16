import portfolioData from '../data/data.json';
import { Box, Stack, Text, useColorMode, Button } from '@chakra-ui/react';
import Link from 'next/link';
import { Link as LinkScroll } from 'react-scroll';
import { motion } from 'framer-motion';
import gradient from '../styles/gradients.module.scss';

const AboutMe = () => {
  const { colorMode } = useColorMode();

  const { about } = portfolioData;

  return (
    <Box id="about" my="3em" width={['100%', '100%', '60%']} mx="auto">
      <Stack
        direction={'column'}
        mx="1em"
        spacing={'1em'}
        letterSpacing={['1px', '1.6px']}
        lineHeight={8}
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <Text
            fontSize={'1.6em'}
            fontWeight={700}
            bgGradient={
              colorMode === 'light'
                ? 'linear(to-l, black,black)'
                : 'linear(to-l, #f7ba2c 60%,#ea5459)'
            }
            bgClip="text"
          >
            {about.title}
          </Text>
        </motion.div>
        {about.body.map((text, index) => (
          <motion.div
            key={`about_me_text_${index}`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <Text>{text}</Text>
          </motion.div>
        ))}
      </Stack>
      <Box mt="3em">
        <Link href={'/resume'} passHref>
          <Button
            mx="1em"
            borderRadius="2px"
            _focus={{ outline: 'none' }}
            display="block"
            letterSpacing="1px"
            variant="outline"
          >
            Resume
          </Button>
        </Link>
        <LinkScroll to="project-section" smooth duration={800} offset={-50}>
          <Button
            mt="1em"
            mx="1em"
            borderRadius="2px"
            _focus={{ outline: 'none' }}
            display="block"
            letterSpacing="1px"
            size="lg"
            className={
              colorMode === 'light'
                ? gradient.lightBGradient
                : gradient.darkBGradient
            }
          >
            My Projects
          </Button>
        </LinkScroll>
      </Box>
    </Box>
  );
};

export default AboutMe;
