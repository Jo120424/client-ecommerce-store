/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          50: '#FDF3F4',
          100: '#F9E4E7',
          200: '#F2CBD1',
          300: '#E6A5B0',
          400: '#D47083',
          500: '#BF435D',
          600: '#9F2B45',
          700: '#821F35',
          800: '#6B1724', // signature deep royal maroon
          900: '#4F0E19',
          950: '#2E060D',
        },
        gold: {
          50: '#FCF9F0',
          100: '#F7F0DC',
          200: '#EEE0B9',
          300: '#E3CC8F',
          400: '#D6B564',
          500: '#C5A059', // signature antique gold
          600: '#A98342',
          700: '#876433',
          800: '#6B4D2B',
          900: '#553E24',
        },
        ivory: {
          50: '#FFFEFC',
          100: '#FAF7F2', // signature warm ivory background
          200: '#F4ECE0',
          300: '#EAE0D0',
          400: '#D8C9B4',
          500: '#C3B097',
        },
        charcoal: {
          700: '#3D3430',
          800: '#2A221E',
          900: '#1A1412',
          950: '#110D0B',
        }
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        display: ['Cinzel', 'Cormorant Garamond', 'serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
      },
      backgroundImage: {
        'gold-shimmer': 'linear-gradient(135deg, #E3CC8F 0%, #C5A059 50%, #9E7D37 100%)',
        'maroon-silk': 'linear-gradient(145deg, #821F35 0%, #6B1724 60%, #4F0E19 100%)',
        'ivory-gradient': 'linear-gradient(180deg, #FAF7F2 0%, #F4ECE0 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'pulse-subtle': 'pulseSubtle 3s infinite ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
        }
      }
    },
  },
  plugins: [],
}
