// Chakra 3 leaves color mode to the app: its `_dark` styles and dark semantic
// tokens apply under a `dark` class on <html>. This module sets that class.
// Only an explicit toggle is saved; without one, the OS setting always wins.
export type ColorMode = 'light' | 'dark';

const KEY = 'color-mode';

export const getSavedColorMode = (): ColorMode | undefined => {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'light' || value === 'dark' ? value : undefined;
  } catch {
    return undefined;
  }
};

export const saveColorMode = (mode: ColorMode) => {
  try {
    localStorage.setItem(KEY, mode);
  } catch {
    // Storage unavailable (e.g. blocked); the toggle still works for this visit.
  }
};

export const getColorMode = (): ColorMode =>
  document.documentElement.classList.contains('dark') ? 'dark' : 'light';

// Changes the page synchronously, so a view transition captures the new theme.
export const applyColorMode = (mode: ColorMode) => {
  const root = document.documentElement;
  root.classList.remove(mode === 'dark' ? 'light' : 'dark');
  root.classList.add(mode);
  root.style.colorScheme = mode;
};

// Runs before first paint (see _document.tsx): applies the saved choice, else
// the OS setting, the same way applyColorMode does, without saving anything.
export const colorModeScript = `(function(){try{var s=localStorage.getItem('${KEY}');var m=s==='dark'||s==='light'?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');var d=document.documentElement;d.classList.remove(m==='dark'?'light':'dark');d.classList.add(m);d.style.colorScheme=m}catch(e){}})();`;
