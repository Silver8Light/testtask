import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1c40be',
          bg: 'rgba(28,64,190,0.1)',
          container: '#dde1ff',
          'on-container': '#374379',
        },
        surface: {
          low: '#f5f2fa',
          container: '#e9e7ef',
        },
        text: {
          dark: '#1b1b21',
          medium: '#45464f',
        },
        border: '#c6c5d0',
        sidebar: '#f3f4f6',
        topbar: '#1b243d',
        page: '#f9fafb',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      screens: {
        'bp-600':  '600px',
        'bp-905':  '905px',
        'bp-1024': '1024px',
        'bp-1240': '1240px',
        'bp-1440': '1440px',
      },
    },
  },
} satisfies Config
