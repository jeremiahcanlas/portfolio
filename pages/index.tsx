import type { NextPage } from 'next';
import { Box } from '@chakra-ui/react';
import Meta from '../components/Meta';
import Hero from '../components/Hero';
import AboutMe from '../components/AboutMe';
import Projects from '../components/Projects';
import Footer from '../components/Footer';

const Home: NextPage = () => {
  return (
    <>
      <Meta />
      <Box>
        <Hero />
        <AboutMe />
        <Projects />
        <Footer />
      </Box>
    </>
  );
};

export default Home;
