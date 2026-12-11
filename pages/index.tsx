import type { NextPage } from 'next';
import Meta from '../components/Meta';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Experience from '../components/Experience';

const Home: NextPage = () => (
  <>
    <Meta />
    <Hero />
    <Projects />
    <Experience />
  </>
);

export default Home;
