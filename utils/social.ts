const labels: Record<string, string> = {
  email: 'Email',
  website: 'Website',
  github: 'GitHub',
  linkedin: 'LinkedIn',
};

// Unknown names fall back to the raw name.
export const getSocialLabel = (name: string) => labels[name] ?? name;
