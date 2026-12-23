/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Stadium Pro Palette (100% solid, electric, athletic & ultra-clean!)
        chalk: '#F1F5F9',       // Clean cool athletic ice canvas
        cream: '#FFFFFF',       // Crisp pure white cards
        linen: '#E2E8F0',       // Soft cool slate tint
        ink: {
          DEFAULT: '#0B132B',   // Deep Midnight Stadium Navy
          soft: '#1E293B',      // Slate 800
          muted: '#64748B',     // Slate 500
        },
        track: {
          DEFAULT: '#FF3B5C',   // Hyper Stadium Crimson (primary action & LIVE)
          hover: '#E11D48',
          soft: '#FFE4E9',
        },
        forest: {
          DEFAULT: '#1D4ED8',   // Electric Cobalt Blue (secondary hero/brand band)
          deep: '#1E3A8A',
          soft: '#DBEAFE',
        },
        gold: {
          DEFAULT: '#FFB703',   // Championship Gold
          soft: '#FEF3C7',
        },
        // Compatibility aliases mapped cleanly to Stadium Pro
        obsidian: {
          DEFAULT: '#0B132B',
          900: '#0B132B',
          800: '#131E3A',
          700: '#1E2B4D',
          600: '#2E3F6B',
        },
        volt: {
          DEFAULT: '#FF3B5C',
          hover: '#E11D48',
          soft: '#FFE4E9',
          muted: 'rgba(255, 59, 92, 0.12)',
        },
        surface: {
          DEFAULT: '#F1F5F9',
          alt: '#E2E8F0',
          subtle: '#CBD5E1',
        },
      },
      opacity: {
        8: '0.08',
        12: '0.12',
        18: '0.18',
        55: '0.55',
        65: '0.65',
        85: '0.85',
        92: '0.92',
      },
      fontFamily: {
        display: ['Outfit', 'system-ui', 'sans-serif'],
        serif: ['"Barlow Condensed"', 'system-ui', 'sans-serif'],
        heading: ['Outfit', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 22px 48px -18px rgba(11, 19, 43, 0.24)',
        'editorial-sm': '0 10px 26px -12px rgba(11, 19, 43, 0.2)',
        'editorial-track': '0 12px 28px -10px rgba(255, 59, 92, 0.45)',
        soft: '0 8px 24px -14px rgba(11, 19, 43, 0.16)',
        pill: '0 10px 30px -12px rgba(11, 19, 43, 0.28)',
        track: '0 12px 26px -10px rgba(255, 59, 92, 0.48)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.85)', opacity: '0.9' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        fadeSlide: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        marquee: 'marquee 34s linear infinite',
        'marquee-slow': 'marquee 48s linear infinite',
        'pulse-ring': 'pulseRing 1.8s cubic-bezier(0.215, 0.61, 0.355, 1) infinite',
        'float-slow': 'floatSlow 5s ease-in-out infinite',
        'fade-slide': 'fadeSlide 0.4s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-up': 'fadeSlide 0.4s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
    },
  },
  plugins: [],
};
