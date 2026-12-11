// "June 2022" -> "2022"; anything without a year (like "Present") stays as is.
export const yearOf = (date: string) => date.match(/\d{4}/)?.[0] ?? date;

// "2022 – 2025", or just "2026" when a role started and ended the same year.
export const yearRange = (start: string, end: string) => {
  const from = yearOf(start);
  const to = yearOf(end);
  return from === to ? from : `${from} – ${to}`;
};
