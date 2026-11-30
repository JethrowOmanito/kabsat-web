import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: '#B8966E',
        dusk: '#8B7355',
        stone: '#1C1917',
        linen: '#F5F0E8',
        ivory: '#FAFAF7',
        // Pre-revamp names still used across pages; mapped onto the current palette
        coral: '#A86B4C',
        sunset: '#C08A5B',
        ocean: '#2F4F4F',
        sand: '#E8DCC4',
        tide: '#F5F0E8',
      },
      fontFamily: {
        playfair: ['var(--font-playfair)', 'Georgia', 'serif'],
        inter: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
