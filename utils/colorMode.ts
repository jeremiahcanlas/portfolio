import type { ColorMode, ColorModeProviderProps } from '@chakra-ui/react';

type StorageManager = NonNullable<ColorModeProviderProps['colorModeManager']>;

// Chakra's built-in manager saves the resolved system mode on the first
// visit, after which the site stops following the OS setting. Here only an
// explicit toggle is saved; without one, the OS setting always wins.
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

export const colorModeManager: StorageManager = {
  type: 'localStorage',
  get: (init) => getSavedColorMode() ?? init,
  set: () => {},
};

// Runs before first paint: applies the saved choice, else the OS setting,
// in the same way Chakra's ColorModeScript does, but without saving anything.
export const colorModeScript = `(function(){try{var s=localStorage.getItem('${KEY}');var m=s==='dark'||s==='light'?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');var d=document.documentElement,b=document.body;b.classList.add('chakra-ui-'+m);b.classList.remove('chakra-ui-'+(m==='dark'?'light':'dark'));d.style.colorScheme=m;d.dataset.theme=m}catch(e){}})();`;
