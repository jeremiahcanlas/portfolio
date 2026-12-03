import { Text, Box, Container, Link, Icon, HStack } from '@chakra-ui/react';
import { FaChevronUp } from 'react-icons/fa';
import resume from '../data/resume.json';
import mapIcon from '../utils/mapIcon';
import { scrollToTop } from '../utils/scrollTo';

const socialLabels: Record<string, string> = {
  github: 'GitHub',
  linkedin: 'LinkedIn',
  website: 'Website',
  email: 'Email',
};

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
          <Icon as={FaChevronUp} color={'black'} fontSize="1em" />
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
              aria-label={`${socialLabels[item.name] ?? item.name} (opens in new tab)`}
              cursor="pointer"
              _focus={{ outline: 'none' }}
              key={`social_key_${item.name}`}
            >
              <Icon
                as={mapIcon(item.name)}
                color={'black'}
                fontSize="2em"
                mb="1em"
                opacity="0.8"
                _hover={{ opacity: '1', color: 'smoke' }}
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
