import type { NextPage } from 'next';
import Resume from '../components/Resume';
import Meta from '../components/Meta';
import resume from '../data/resume.json';

const ResumePage: NextPage = () => (
  <>
    <Meta title={`Resume - ${resume.name}`} path="/resume" />
    <Resume />
  </>
);

export default ResumePage;
