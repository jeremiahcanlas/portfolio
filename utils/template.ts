// Fills {name} placeholders in copy from data/, e.g.
// fillTemplate('Screenshot {current} of {total}', { current: 1, total: 4 })
// gives "Screenshot 1 of 4". A placeholder with no value is left as written.
export const fillTemplate = (
  template: string,
  values: Record<string, string | number>
) =>
  template.replace(/\{(\w+)\}/g, (placeholder, key: string) =>
    key in values ? String(values[key]) : placeholder
  );
