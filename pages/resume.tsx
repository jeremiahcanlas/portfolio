import type { NextPage } from 'next';
import Resume from '../components/Resume';
import Meta from '../components/Meta';

const ResumePage: NextPage = () => (
  <>
    <Meta title="Resume - Jeremiah Canlas" path="/resume" />
    <Resume />
  </>
);

export default ResumePage;
