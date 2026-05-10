/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        ink: '#0f0e0d',
        paper: '#f5f0e8',
        accent: '#e85d2f',
        muted: '#8c8375',
        card: '#ede8df',
      },
      animation: {
        'slide-in': 'slideIn 0.3s ease forwards',
        'fade-up': 'fadeUp 0.4s ease forwards',
      },
      keyframes: {
        slideIn: {
          from: { opacity: '0', transform: 'translateX(-12px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

