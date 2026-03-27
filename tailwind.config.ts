import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#111315',
          surface: '#1c1e21',
          elevated: '#262626',
        },
        border: {
          DEFAULT: '#333333',
          light: '#3a3a3a',
        },
        text: {
          DEFAULT: '#e4e4e7',
          muted: '#858585',
        },
        mateco: {
          red: '#FF0000',
          gray: '#97A6A7',
        },
        accent: '#FF0000',
        success: '#219A43',
        warning: '#FEB335',
        danger: '#FE324B',
        info: '#6699CC',
      },
      fontFamily: {
        sans: ['IBM Plex Sans', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
export default config;
