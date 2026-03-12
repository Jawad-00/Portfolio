/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        accent: '#06b6d4',
        'accent-light': '#22d3ee',
        'dark-bg': '#050810',
        'dark-card': '#0d1424',
        'dark-border': '#1e293b',
      },
      animation: {
        'float': 'float 4s ease-in-out infinite alternate',
        'ping-slow': 'ping 2s cubic-bezier(0,0,0.2,1) infinite',
        'fade-up': 'fadeUp 0.6s ease forwards',
        'slide-down': 'slideDown 0.4s ease forwards',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'cursor-blink': 'blink 1s step-end infinite',
      },
      keyframes: {
        float: { '0%': { transform: 'translateY(0px)' }, '100%': { transform: 'translateY(-14px)' } },
        fadeUp: { '0%': { opacity: 0, transform: 'translateY(30px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        slideDown: { '0%': { opacity: 0, transform: 'translateY(-10px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        glowPulse: { '0%,100%': { opacity: 0.6 }, '50%': { opacity: 1 } },
        blink: { '0%,100%': { opacity: 1 }, '50%': { opacity: 0 } },
      },
    },
  },
  plugins: [],
};
