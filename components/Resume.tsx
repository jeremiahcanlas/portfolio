import {
  Badge,
  Box,
  Container,
  Separator,
  Wrap,
  WrapItem,
  Text,
  Icon,
  Stack,
  Link,
  List,
  Button,
} from '@chakra-ui/react';
import NextLink from 'next/link';
import type { ReactNode } from 'react';
import resume from '../data/resume.json';
import { FaDownload } from 'react-icons/fa';
import { AiFillHome } from 'react-icons/ai';
import { getSocial } from '../utils/social';

const Section = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <>
    <Container>
      <Separator my="1.5em" />
    </Container>
    <Container>
      <Text as="h2" fontWeight={700} fontSize="1.5em" letterSpacing="1.2px">
        {title}
      </Text>
      {children}
    </Container>
  </>
);

// mailto: links open the mail app, so only web links get a new tab.
const externalLinkProps = (url: string) =>
  url.startsWith('mailto:')
    ? {}
    : { target: '_blank', rel: 'noopener noreferrer' };

const Resume = () => {
  const {
    name,
    title,
    social,
    technical,
    employment,
    projects,
    resumePath,
    workAuthorization,
    referencesNote,
  } = resume;

  return (
    <Box as="main" height={'100%'}>
      <Button
        asChild
        position="sticky"
        top="1.5em"
        left={0}
        variant="ghost"
        size="md"
      >
        <NextLink href="/" aria-label="Home">
          <Icon aria-hidden fontSize={['1.2em', '2em']} as={AiFillHome} />
        </NextLink>
      </Button>
      <Container>
        <Text as="h1" fontSize={'2.2em'} fontWeight={700} letterSpacing="1px">
          {name}
        </Text>
        <Text fontSize={'0.8em'} fontWeight={500} letterSpacing="0.7px">
          {title.toUpperCase()}
        </Text>
        <Stack
          mt="1em"
          gap="3"
          direction={['column', 'column', 'row']}
          width="100%"
        >
          {social.map((item) => {
            return (
              <Stack key={item.name} direction="row">
                <Icon
                  aria-hidden
                  as={getSocial(item.name).icon}
                  display="inline-block"
                />
                <Text
                  fontSize={'0.8em'}
                  fontWeight="300"
                  display={'inline-block'}
                  ml="8px"
                  letterSpacing="0.8px"
                >
                  <Link href={item.url} {...externalLinkProps(item.url)}>
                    {item.username}
                  </Link>
                </Text>
              </Stack>
            );
          })}
        </Stack>
      </Container>

      <Section title="Technical Skills">
        <Stack gap="3" mt="1em">
          {technical.map((item) => (
            <Box key={item.type}>
              <Text as="h3" fontSize={'1em'} fontWeight={600}>
                {item.type}
              </Text>
              <Wrap gap="1">
                {item.skills.map((skill) => (
                  <WrapItem key={skill}>
                    <Badge fontSize={'0.7em'}>{skill}</Badge>
                  </WrapItem>
                ))}
              </Wrap>
            </Box>
          ))}
        </Stack>
      </Section>

      <Section title="Employment">
        <Stack gap={4} mt="1em">
          {employment.map((job) => (
            <Box key={`${job.company}-${job.startDate}`}>
              <Text as="h3" fontSize={'0.8em'}>
                <b>{job.position}</b>, <i>{job.company}</i>, {job.location}
              </Text>
              <Badge fontSize={'0.7em'}>
                {job.startDate} - {job.endDate}
              </Badge>
              <Box>
                <List.Root ps="1em">
                  {job.objectives.map((obj) => (
                    <List.Item key={obj} fontSize="0.8em">
                      {obj}
                    </List.Item>
                  ))}
                </List.Root>
              </Box>
            </Box>
          ))}
        </Stack>
      </Section>

      <Section title="Projects">
        <Stack mt="1em">
          {projects.map((proj) => (
            <Box key={proj.name}>
              <Text fontSize={'1em'} fontWeight={700}>
                {proj.name}
              </Text>
              <Link
                href={proj.url}
                target="_blank"
                rel="noopener noreferrer"
                display="block"
                fontSize="0.8em"
                fontStyle="italic"
              >
                {proj.link}
              </Link>

              <List.Root ps="1em">
                {proj.details.map((dets) => (
                  <List.Item key={dets} fontSize="0.8em">
                    {dets}
                  </List.Item>
                ))}
              </List.Root>
            </Box>
          ))}
          <Box fontSize={'0.8em'}>
            <Text mt="2em">
              <b>Work Authorization:</b> {workAuthorization}
            </Text>
            <Text fontWeight={600} mt="1em">
              {referencesNote}
            </Text>
          </Box>
        </Stack>
      </Section>

      <Container my="2em">
        <Button asChild fontSize={'0.8em'}>
          <a href={resumePath} target="_blank" rel="noopener noreferrer">
            <FaDownload /> Download PDF Version
          </a>
        </Button>
      </Container>
    </Box>
  );
};

export default Resume;
