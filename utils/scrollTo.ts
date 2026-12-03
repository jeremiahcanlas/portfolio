// Native smooth scroll, replaces react-scroll.
export const scrollToId = (id: string, offset = 0) => {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: 'smooth' });
};

export const scrollToTop = () =>
  window.scrollTo({ top: 0, behavior: 'smooth' });
