import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react';
import { listAnatomy } from '@chakra-ui/react/anatomy';
import { Geist } from 'next/font/google';
import { canvas } from './colors';

const geist = Geist({ subsets: ['latin'] });

// Chakra 3 changed its default grays, alphas and component sizes. The values
// below are the ones the site used on Chakra 2, so it looks the same after
// the upgrade.
const config = defineConfig({
  theme: {
    tokens: {
      fonts: {
        heading: { value: geist.style.fontFamily },
        body: { value: geist.style.fontFamily },
      },
      sizes: {
        content: { value: '1000px' },
      },
    },
    semanticTokens: {
      colors: {
        canvas: { value: { base: canvas.light, _dark: canvas.dark } },
        surface: {
          value: { base: '#ffffff', _dark: 'rgba(255, 255, 255, 0.06)' },
        },
        fg: {
          // Chakra's own fg sets _light, which outranks base when the themes
          // merge, so the override has to use _light too.
          DEFAULT: {
            value: { _light: '#1a202c', _dark: 'rgba(255, 255, 255, 0.92)' },
          },
        },
        fgStrong: {
          value: {
            base: 'rgba(0, 0, 0, 0.8)',
            _dark: 'rgba(255, 255, 255, 0.92)',
          },
        },
        borderStrong: {
          value: {
            base: 'rgba(0, 0, 0, 0.64)',
            _dark: 'rgba(255, 255, 255, 0.64)',
          },
        },
        badgeBg: {
          value: { base: '#e2e8f0', _dark: 'rgba(255, 255, 255, 0.08)' },
        },
        badgeFg: { value: { base: '#2d3748', _dark: '#edf2f7' } },
        // Chakra 2's default badge colors (the résumé's skill and date labels)
        badgeSubtleBg: {
          value: { base: '#edf2f7', _dark: 'rgba(226, 232, 240, 0.16)' },
        },
        badgeSubtleFg: { value: { base: '#1a202c', _dark: '#e2e8f0' } },
        // Brand gradient: lighter stops in dark mode keep it above 3:1
        brandPurple: { value: { base: '#8711c1', _dark: '#b26ef0' } },
        brandBlue: { value: { base: '#2472fc', _dark: '#6ea2ff' } },
        gray: {
          // Every component here uses the gray palette, so this colors the
          // focus ring site-wide: solid brand blue, drawn 2px outside the
          // element, which keeps it above 3:1 against the page.
          focusRing: { value: '{colors.brandBlue}' },
        },
      },
    },
    recipes: {
      button: {
        base: {
          borderRadius: '2px',
          fontWeight: 'semibold',
          transitionProperty: 'transform, box-shadow, background-color, color',
          transitionDuration: '0.2s',
          transitionTimingFunction: 'ease-out',
          _hover: {
            transform: 'translateY(-2px)',
            boxShadow: 'md',
            _disabled: { transform: 'none', boxShadow: 'none' },
          },
          _active: {
            transform: 'translateY(0)',
            boxShadow: 'sm',
          },
          _motionReduce: {
            _hover: { transform: 'none' },
          },
        },
        variants: {
          variant: {
            outline: {
              _hover: { bg: 'surface' },
            },
          },
          // Chakra 3 pins icons in buttons to 20px; Chakra 2 sized them in em,
          // so they grew and shrank with the button's (or the icon's) font size.
          size: {
            md: {
              h: '10',
              minW: '10',
              px: '4',
              textStyle: 'md',
              _icon: { boxSize: '1em' },
            },
            lg: {
              h: '12',
              minW: '12',
              px: '6',
              textStyle: 'lg',
              _icon: { boxSize: '1em' },
            },
          },
        },
        // Chakra 2's default button was a light gray fill; Chakra 3's "solid"
        // is near-black, and "subtle" is the light one.
        defaultVariants: { variant: 'subtle' },
      },
      badge: {
        base: {
          textTransform: 'uppercase',
          fontWeight: 'bold',
          borderRadius: 'sm',
        },
        variants: {
          variant: { subtle: { bg: 'badgeSubtleBg', color: 'badgeSubtleFg' } },
          // Chakra 2 badges had no minimum height and took the surrounding line height.
          size: { sm: { px: '1', minH: 'auto', lineHeight: 'inherit' } },
        },
      },
      container: {
        base: { maxWidth: '60ch', px: '4' },
      },
    },
    slotRecipes: {
      list: {
        slots: listAnatomy.keys(),
        variants: {
          variant: {
            // Chakra 3 dims bullets to a muted gray; keep them the text color.
            marker: { item: { _marker: { color: 'currentColor' } } },
          },
        },
      },
    },
  },
  globalCss: {
    body: {
      bg: 'canvas',
      color: 'fg',
    },
  },
});

export const system = createSystem(defaultConfig, config);
