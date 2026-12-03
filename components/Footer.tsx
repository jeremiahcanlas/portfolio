import { Text, Box, Container, Link, Icon, HStack } from '@chakra-ui/react';
import { FaChevronUp } from 'react-icons/fa';
import resume from '../data/resume.json';
import { getSocial } from '../utils/social';
import { scrollToTop } from '../utils/scrollTo';

const Footer = () => {
  return (
    <Container as="footer" textAlign="center" py="0.8em">
      <Box mb="2em">
        <Box
          as="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          cursor="pointer"
          transition="transform 0.2s ease-out"
          _hover={{ transform: 'translateY(-2px)' }}
          sx={{
            '@media (prefers-reduced-motion: reduce)': {
              _hover: { transform: 'none' },
            },
          }}
        >
          <Icon as={FaChevronUp} color="fg" fontSize="1em" />
        </Box>

        <Text fontSize={'0.8em'}>Back to Top</Text>
      </Box>

      <HStack spacing={'1.5em'} justify="center" mx="auto">
        {resume.social
          .filter((item) => item.showInFooter)
          .map((item) => (
            <Link
              href={item.url}
              isExternal
              aria-label={`${getSocial(item.name).label} (opens in new tab)`}
              key={item.name}
            >
              <Icon
                as={getSocial(item.name).icon}
                color="fg"
                fontSize="2em"
                mb="1em"
                opacity="0.8"
                _hover={{ opacity: '1', color: 'brandBlue' }}
              />
            </Link>
          ))}
      </HStack>

      <Text fontWeight="300" fontSize="0.8em" letterSpacing="0.8px">
        © {new Date().getFullYear()} {resume.name}
      </Text>
    </Container>
  );
};

export default Footer;
