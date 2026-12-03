export const SECTION_IDS = {
  about: 'about',
  projects: 'project-section',
} as const;

// Leaves room for the sticky fade at the top of the page.
const SECTION_OFFSET = -50;

export const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY + SECTION_OFFSET;
  window.scrollTo({ top, behavior: 'smooth' });
};

export const scrollToTop = () =>
  window.scrollTo({ top: 0, behavior: 'smooth' });
