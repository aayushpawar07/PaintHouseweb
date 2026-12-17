/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Asian Paints Safe Painting Service inspired palette
        forest: {
          DEFAULT: '#431A80',
          dark: '#2D1059',
          light: '#5E25B2',
          muted: '#F6EDFF',
        },
        sand: {
          DEFAULT: '#FCAF17',
          dark: '#D98E00',
          light: '#FEF4E1',
        },
        coral: {
          DEFAULT: '#F47838',
          light: '#FFE9EA',
        },
        cream: {
          DEFAULT: '#FAF8FD',
          dark: '#F2EDF8',
        },
        charcoal: {
          DEFAULT: '#232426',
          muted: '#53565A',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Noto Sans Devanagari', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 6px 24px -6px rgba(67, 26, 128, 0.08)',
        elevated: '0 18px 40px -12px rgba(67, 26, 128, 0.16)',
      },
    },
  },
  plugins: [],
};
