import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        surface: '#F7F8FA',
        card: '#ffffff',
        border: '#E6E8EB',
        ring: '#D4D7DD',
        primary: '#E53935',
        primarySoft: '#FBEAEA',
        secondary: '#1D2939',
        success: '#1F8A70',
        warning: '#F38B07',
        danger: '#D14343',
        info: '#2F67F6',
        dark: '#101828'
      },
      boxShadow: {
        soft: '0 24px 64px rgba(15, 23, 42, 0.08)',
        subtle: '0 8px 24px rgba(15, 23, 42, 0.08)'
      },
      borderRadius: {
        xl: '1.5rem'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: [require('@tailwindcss/typography')]
};

export default config;
