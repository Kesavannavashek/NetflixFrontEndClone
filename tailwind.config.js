import { keyframes } from '@emotion/react';

/** @type {import('tailwindcss').Config} */
export const content = [
  "./pages/**/*.{js,ts,jsx,tsx,mdx}",
  "./components/**/*.{js,ts,jsx,tsx,mdx}",
  "./app/**/*.{js,ts,jsx,tsx,mdx}"
];
export const theme = {
  extend: {
    backgroundImage: {
      "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
    },
    keyframes:{
      scale:{
        from:{width:'0px'},
        to:{width:'100%'}
      }
    },
    animation:{
      scale:'scale 3s ease-in-out'
    }
  },
};
export const plugins = [
  require('daisyui'),
];
