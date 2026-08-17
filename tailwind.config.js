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
        // Premium dark system — sophisticated charcoal with depth
        background: '#0A0A0D',
        foreground: '#F8F8FB',
        surface: {
          DEFAULT: '#12121A',
          raised: '#1A1A26',
          lowered: '#08080B',
          glass: 'rgba(18,18,26,0.7)',
        },
        border: {
          DEFAULT: 'rgba(255,255,255,0.08)',
          strong: 'rgba(255,255,255,0.16)',
          subtle: 'rgba(255,255,255,0.03)',
          glow: 'rgba(249,115,22,0.3)',
          glowBlue: 'rgba(59,130,246,0.3)',
        },
        text: {
          primary: '#F8F8FB',
          secondary: '#A6A6B8',
          muted: '#6E6E82',
          disabled: '#4A4A5E',
        },
        // Enhanced brand accent colors with gradients
        'primary-orange': '#FF8C42',
        'primary-blue': '#42A5FF',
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
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.5px' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem', letterSpacing: '0.3px' }],
        'base': ['1rem', { lineHeight: '1.5rem', letterSpacing: '0px' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem', letterSpacing: '-0.3px' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem', letterSpacing: '-0.4px' }],
        '2xl': ['1.5rem', { lineHeight: '2rem', letterSpacing: '-0.5px' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem', letterSpacing: '-0.6px' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem', letterSpacing: '-0.8px' }],
        '5xl': ['3rem', { lineHeight: '3.5rem', letterSpacing: '-1px' }],
        '6xl': ['3.75rem', { lineHeight: '4.5rem', letterSpacing: '-1.2px' }],
        '7xl': ['4.5rem', { lineHeight: '5.5rem', letterSpacing: '-1.5px' }],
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
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'float-delayed': 'float 8s ease-in-out infinite',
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
        'glow-orange': '0 0 30px rgba(255,140,66,0.2), 0 0 60px rgba(255,140,66,0.08)',
        'glow-blue': '0 0 30px rgba(66,165,255,0.2), 0 0 60px rgba(66,165,255,0.08)',
        'glow-sm': '0 0 16px rgba(255,140,66,0.15)',
        'inner-highlight': 'inset 0 1px 0 rgba(255,255,255,0.08)',
        'card': '0 2px 4px rgba(0,0,0,0.5), 0 12px 32px rgba(0,0,0,0.24), inset 0 1px 0 rgba(255,255,255,0.06)',
        'card-hover': '0 4px 8px rgba(0,0,0,0.6), 0 20px 48px rgba(255,140,66,0.12), inset 0 1px 0 rgba(255,255,255,0.1)',
        'nav': '0 1px 0 rgba(255,255,255,0.06), 0 8px 32px rgba(0,0,0,0.5)',
        'elevation-1': '0 1px 2px rgba(0,0,0,0.4)',
        'elevation-2': '0 4px 12px rgba(0,0,0,0.35)',
        'elevation-3': '0 12px 32px rgba(0,0,0,0.3)',
      },
    },
  },
  plugins: [],
}
