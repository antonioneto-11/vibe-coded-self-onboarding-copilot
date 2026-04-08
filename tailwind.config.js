/** @type {import('tailwindcss').Config} */

const defaultTheme = require('tailwindcss/defaultTheme');
const {isolateInsideOfContainer, scopedPreflightStyles} = require('tailwindcss-scoped-preflight');

const containerSelector = '.catalyst-app';

export default {
  content: [
    './src/**/*.{html,js,svelte,ts}',
    './catalyst/**/*.{html,js,svelte,ts}',
    './frontend-components/**/*.{html,js,svelte,ts}',
    './node_modules/flowbite-svelte/**/*.{html,js,svelte,ts}'
  ],
  darkMode: 'class',
  important: true,
  plugins: [
    require('@tailwindcss/container-queries'),
    require('tailwind-scrollbar')({
      nocompatible: true,
      preferredStrategy: 'pseudoelements'
    }),
    require('flowbite/plugin')({
      forms: false
    }),
    require('tailwindcss-box-shadow'),
    scopedPreflightStyles({
      isolationStrategy: isolateInsideOfContainer(containerSelector)
    })
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#FFF5F2',
          100: '#FFF1EE',
          200: '#FFE4DE',
          300: '#FFD5CC',
          400: '#FFBCAD',
          500: '#FE795D',
          600: '#EF562F',
          700: '#EB4F27',
          800: '#CC4522',
          900: '#A5371B'
        }
      },
      fontFamily: {
        sans: ['var(--theme-font-family, "Inter")', ...defaultTheme.fontFamily.sans]
      }
    }
  }
};
