/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Premium dark system — deep charcoal, not pure black
        background: '#0C0C0F',
        foreground: '#F2F2F7',
        surface: {
          DEFAULT: '#13131A',
          raised: '#1C1C26',
          lowered: '#09090D',
          glass: 'rgba(19,19,26,0.7)',
        },
        border: {
          DEFAULT: 'rgba(255,255,255,0.08)',
          strong: 'rgba(255,255,255,0.14)',
          subtle: 'rgba(255,255,255,0.04)',
          glow: 'rgba(249,115,22,0.25)',
          glowBlue: 'rgba(37,99,235,0.25)',
        },
        text: {
          primary: '#F2F2F7',
          secondary: '#9898A6',
          muted: '#5C5C6E',
          disabled: '#3A3A48',
        },
        // Brand accent colors
        'primary-orange': '#F97316',
        'primary-blue': '#3B82F6',
        // Semantic colors for states
        accent: {
          DEFAULT: '#F2F2F7',
          hover: '#FFFFFF',
        },
        // Depth tokens
        depth: {
          1: '#13131A',
          2: '#1C1C26',
          3: '#242432',
          4: '#2D2D3E',
        },
        gray: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0A0A0A',
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'Segoe UI', 'sans-serif'],
        display: ['var(--font-inter)', 'Inter', 'Segoe UI', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.16,1,0.3,1)',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16,1,0.3,1)',
        'scale-in': 'scaleIn 0.4s cubic-bezier(0.16,1,0.3,1)',
        'shimmer': 'shimmer 2.5s linear infinite',
        'grain': 'grain 8s steps(10) infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'border-flow': 'borderFlow 4s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-2%, -3%)' },
          '20%': { transform: 'translate(3%, 2%)' },
          '30%': { transform: 'translate(-1%, 4%)' },
          '40%': { transform: 'translate(4%, -2%)' },
          '50%': { transform: 'translate(-3%, 1%)' },
          '60%': { transform: 'translate(2%, 3%)' },
          '70%': { transform: 'translate(-4%, -1%)' },
          '80%': { transform: 'translate(1%, -4%)' },
          '90%': { transform: 'translate(-2%, 2%)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        borderFlow: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glow-orange': '0 0 30px rgba(249,115,22,0.15), 0 0 60px rgba(249,115,22,0.05)',
        'glow-blue': '0 0 30px rgba(59,130,246,0.15), 0 0 60px rgba(59,130,246,0.05)',
        'glow-sm': '0 0 12px rgba(249,115,22,0.12)',
        'inner-highlight': 'inset 0 1px 0 rgba(255,255,255,0.06)',
        'card': '0 1px 3px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.05)',
        'card-hover': '0 2px 8px rgba(0,0,0,0.5), 0 16px 40px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.08)',
        'nav': '0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.4)',
      },
    },
  },
  plugins: [],
}
