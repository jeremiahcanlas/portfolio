import labels from '../data/labels.json';

// Typed as a plain lookup so any social name from resume.json can be passed in
const socialLabels: Record<string, string> = labels.social;

// Unknown names fall back to the raw name.
export const getSocialLabel = (name: string) => socialLabels[name] ?? name;
