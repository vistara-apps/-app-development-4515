/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(210, 15%, 95%)',
        accent: 'hsl(130, 70%, 45%)',
        primary: 'hsl(210, 90%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
        'text-primary': 'hsl(210, 15%, 20%)',
        'text-secondary': 'hsl(210, 15%, 40%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      spacing: {
        'lg': '20px',
        'md': '12px',
        'sm': '8px',
        'gutter': '24px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(210, 15%, 10%, 0.12)',
      },
      animation: {
        'slide-up': 'slide-up 0.25s cubic-bezier(0.22,1,0.36,1)',
        'fade-in': 'fade-in 0.15s cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        'slide-up': {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}