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
          50: '#F5F4FA',
          100: '#E8E6F4',
          200: '#F2CBD1',
          300: '#FFB17A',
          400: '#FFB17A',
          500: '#4F4789',
          600: '#4F4789',
          700: '#4F4789',
          800: '#201355', // signature deep royal maroon
          900: '#201355',
          950: '#150B3B',
        },
        gold: {
          50: '#FFFDED',
          100: '#F7F0DC',
          200: '#EEE0B9',
          300: '#FFB17A',
          400: '#FCE762',
          500: '#FCE762', // signature antique gold
          600: '#EBCB28',
          700: '#876433',
          800: '#6B4D2B',
          900: '#553E24',
        },
        ivory: {
          50: '#FFFEFC',
          100: '#FFFDED', // signature warm ivory background
          200: '#FAF5DC',
          300: '#FAF5DC',
          400: '#D8C9B4',
          500: '#C3B097',
        },
        charcoal: {
          700: '#3D3430',
          800: '#201355',
          900: '#201355',
          950: '#150B3B',
        }
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        display: ['Cinzel', 'Cormorant Garamond', 'serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
      },
      backgroundImage: {
        'gold-shimmer': 'linear-gradient(135deg, #FFB17A 0%, #FCE762 50%, #9E7D37 100%)',
        'maroon-silk': 'linear-gradient(145deg, #4F4789 0%, #201355 60%, #201355 100%)',
        'ivory-gradient': 'linear-gradient(180deg, #FFFDED 0%, #FAF5DC 100%)',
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
