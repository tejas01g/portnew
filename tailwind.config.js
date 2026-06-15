/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#030712', // Very dark slate/navy
          900: '#0b1329', // Deep navy
          800: '#1c2541', // Slate/navy card bg
          700: '#3a506b', // Muted slate
        },
        electric: {
          blue: '#00f0ff', // Cyberpunk electric blue / cyan
          glow: '#0066ff', // Bright blue glow
          indigo: '#4f46e5', // Deep indigo
        }
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
        'glass-glow': '0 0 20px rgba(0, 240, 255, 0.15)',
        'card-glow': '0 10px 30px -10px rgba(0, 240, 255, 0.2)',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
