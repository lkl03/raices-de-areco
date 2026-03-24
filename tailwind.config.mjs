/** @type {import('tailwindcss').Config} */
const config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        raices: {
          canvas: '#fbf7f2',
          paper: '#f6efe7',
          sand: '#e8dbc9',
          clay: '#c2a88f',
          bark: '#7c614d',
          soil: '#614a39',
          ink: '#2c221b',
          muted: '#716254',
          line: '#d8cab8'
        }
      }
    }
  }
};

export default config;
