/** @type {import('tailwindcss').Config} */
const config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          ivory: '#f6f1ea',
          white: '#fffdf9',
          cream: '#f1eae2',
          line: '#e6ddd3',
          earth: '#6d5149',
          ink: '#28201d',
          muted: '#6e655f',
          forest: '#435f50',
        },
      },
    },
  },
};
export default config;
