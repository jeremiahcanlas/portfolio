import about from '../data/about.json';
import { Container, Stack, Text, Button } from '@chakra-ui/react';
import Link from 'next/link';
import { SECTION_IDS, scrollToSection } from '../utils/scrollTo';
import gradient from '../styles/gradients.module.scss';
import FadeIn from './FadeIn';
import SectionHeading from './SectionHeading';

const AboutMe = () => {
  return (
    <Container id={SECTION_IDS.about} maxW="content" py={['3em', '4em']}>
      <Stack
        direction={'column'}
        maxW="70ch"
        spacing={'1em'}
        fontSize={['md', 'lg']}
        lineHeight="tall"
      >
        <FadeIn>
          <SectionHeading>{about.title}</SectionHeading>
        </FadeIn>
        {about.body.map((text) => (
          <FadeIn key={text}>
            <Text>{text}</Text>
          </FadeIn>
        ))}
      </Stack>
      <Stack direction="row" spacing="4" mt="3em" wrap="wrap">
        <Button
          onClick={() => scrollToSection(SECTION_IDS.projects)}
          borderRadius="2px"
          letterSpacing="1px"
          size="lg"
          className={gradient.gradientBorder}
        >
          My Projects
        </Button>
        <Button
          as={Link}
          href="/resume"
          borderRadius="2px"
          letterSpacing="1px"
          size="lg"
          variant="outline"
          borderColor="borderStrong"
        >
          Resume
        </Button>
      </Stack>
    </Container>
  );
};

export default AboutMe;
