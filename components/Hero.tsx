import { Container, Box, Text, Button } from '@chakra-ui/react';
import hero from '../data/hero.json';
import { SECTION_IDS, scrollToSection } from '../utils/scrollTo';

const Hero = () => {
  return (
    <Container
      maxW="content"
      minH="100vh"
      css={{ '@supports (min-height: 100svh)': { minHeight: '100svh' } }}
      display="flex"
      flexDirection="column"
      justifyContent="center"
      cursor={'default'}
    >
      <Box className="fade-in">
        <Box letterSpacing="1px">
          <Text fontWeight={800} fontSize={['1em', '1.5em']}>
            {hero.intro}
          </Text>
          <Text
            w="fit-content"
            lineHeight={1}
            fontWeight={700}
            bgImage="linear-gradient(to left, {colors.brandPurple}, {colors.brandBlue})"
            bgClip="text"
            color="transparent"
            letterSpacing="1.5px"
            fontSize={['2.7em', '3em']}
          >
            {hero.name}
          </Text>
        </Box>

        <Box
          my="0.5em"
          letterSpacing={'2px'}
          fontWeight={500}
          fontSize={['2.5em', '3em']}
        >
          <Text fontSize={'0.4em'} lineHeight="1.25rem">
            {hero.info}
          </Text>
        </Box>
        <Button
          className="fade-in-delayed"
          onClick={() => scrollToSection(SECTION_IDS.about)}
          size="md"
          mt="0.5em"
          borderWidth={'1px'}
          borderColor="borderStrong"
          variant="outline"
          _active={{ backgroundColor: 'transparent' }}
        >
          <Text
            as="span"
            fontWeight={700}
            color="fgStrong"
            letterSpacing="0.5px"
          >
            Know more
          </Text>
        </Button>
      </Box>
    </Container>
  );
};

export default Hero;
