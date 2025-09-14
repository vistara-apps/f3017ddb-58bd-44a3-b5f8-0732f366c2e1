/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220, 80%, 50%)',
        accent: 'hsl(30, 90%, 50%)',
        bg: 'hsl(220, 10%, 95%)',
        'bg-dark': 'hsl(220, 10%, 15%)',
        surface: 'hsl(0, 0%, 100%)',
        'surface-dark': 'hsl(0, 0%, 20%)',
        'text-primary': 'hsl(220, 10%, 15%)',
        'text-primary-dark': 'hsl(220, 10%, 85%)',
        neon: {
          blue: '#00f5ff',
          pink: '#ff0080',
          purple: '#8000ff',
          green: '#00ff80'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 10%, 15%, 0.1)',
        'card-dark': '0 4px 12px hsla(0, 0%, 0%, 0.3)',
        'neon': '0 0 20px currentColor',
      },
      animation: {
        'pulse-neon': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px currentColor' },
          '100%': { boxShadow: '0 0 20px currentColor' },
        }
      }
    },
  },
  plugins: [],
}
