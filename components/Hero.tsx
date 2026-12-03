import { Container, Box, Text, Button } from '@chakra-ui/react';
import hero from '../data/hero.json';
import { scrollToId } from '../utils/scrollTo';

const Hero = () => {
  return (
    <Container
      maxW="content"
      minH="100vh"
      sx={{ '@supports (min-height: 100svh)': { minHeight: '100svh' } }}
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
            lineHeight={1}
            fontWeight={700}
            bgGradient="linear(to-l, #8711c1,#2472fc)"
            bgClip="text"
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
          <Text fontSize={'0.4em'} lineHeight="5">
            {hero.info}
          </Text>
        </Box>
        <Button
          className="fade-in-delayed"
          onClick={() => scrollToId('about', -50)}
          size="md"
          mt="0.5em"
          borderWidth={'1px'}
          borderRadius="2px"
          borderColor="blackAlpha.700"
          variant="outline"
          _active={{ backgroundColor: 'transparent' }}
          _focus={{ outline: 'none' }} // this removes chakra ui weird focus border
        >
          <Text fontWeight={700} color="blackAlpha.800" letterSpacing="0.5px">
            Know more
          </Text>
        </Button>
      </Box>
    </Container>
  );
};

export default Hero;
