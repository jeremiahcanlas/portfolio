import { Text } from '@chakra-ui/react';
import type { ReactNode } from 'react';

const SectionHeading = ({ children }: { children: ReactNode }) => (
  <Text as="h2" fontSize="2.2rem" fontWeight={700} letterSpacing="1px">
    {children}
  </Text>
);

export default SectionHeading;
