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
        gap={'1em'}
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
      <Stack direction="row" gap="4" mt="3em" wrap="wrap">
        <Button
          onClick={() => scrollToSection(SECTION_IDS.projects)}
          letterSpacing="1px"
          size="lg"
          className={gradient.gradientBorder}
        >
          My Projects
        </Button>
        <Button
          asChild
          letterSpacing="1px"
          size="lg"
          variant="outline"
          borderColor="borderStrong"
        >
          <Link href="/resume">Resume</Link>
        </Button>
      </Stack>
    </Container>
  );
};

export default AboutMe;
