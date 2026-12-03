import about from '../data/about.json';
import { Container, Stack, Text, Button } from '@chakra-ui/react';
import Link from 'next/link';
import { m } from 'framer-motion';
import { scrollToId } from '../utils/scrollTo';
import gradient from '../styles/gradients.module.scss';

const AboutMe = () => {
  return (
    <Container id="about" maxW="content" py={['3em', '4em']}>
      <Stack
        direction={'column'}
        maxW="70ch"
        spacing={'1em'}
        letterSpacing={['1px', '1.6px']}
        lineHeight={8}
      >
        <m.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <Text
            fontSize={'1.6em'}
            fontWeight={700}
            bgGradient="linear(to-l, black,black)"
            bgClip="text"
          >
            {about.title}
          </Text>
        </m.div>
        {about.body.map((text, index) => (
          <m.div
            key={`about_me_text_${index}`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <Text>{text}</Text>
          </m.div>
        ))}
      </Stack>
      <Stack direction="row" spacing="4" mt="3em" wrap="wrap">
        <Button
          onClick={() => scrollToId('project-section', -50)}
          borderRadius="2px"
          _focus={{ outline: 'none' }}
          letterSpacing="1px"
          size="lg"
          className={gradient.lightBGradient}
        >
          My Projects
        </Button>
        <Button
          as={Link}
          href="/resume"
          borderRadius="2px"
          _focus={{ outline: 'none' }}
          letterSpacing="1px"
          size="lg"
          variant="outline"
          borderColor="blackAlpha.700"
        >
          Resume
        </Button>
      </Stack>
    </Container>
  );
};

export default AboutMe;
