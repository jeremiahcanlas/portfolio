import type { IconType } from 'react-icons';
import { IoGlobeOutline, IoLogoGithub, IoLogoLinkedin } from 'react-icons/io5';
import { SiGmail } from 'react-icons/si';

const socials: Record<string, { label: string; icon: IconType }> = {
  email: { label: 'Email', icon: SiGmail },
  website: { label: 'Website', icon: IoGlobeOutline },
  github: { label: 'GitHub', icon: IoLogoGithub },
  linkedin: { label: 'LinkedIn', icon: IoLogoLinkedin },
};

// Unknown names fall back to a globe icon and the raw name, rather than
// rendering an icon with no component.
export const getSocial = (name: string) =>
  socials[name] ?? { label: name, icon: IoGlobeOutline };
