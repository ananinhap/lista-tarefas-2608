/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      colors: {
        background: '#f1f5f9',
        surface: '#ffffff',
        primary: '#8b5cf6',
        'primary-hover': '#7c3aed',
        text: '#0f172a',
        'text-muted': '#475569',
        border: '#cbd5e1',
        
        // Categoria Cores (Vibrantes)
        'cat-work': '#3b82f6',
        'cat-work-text': '#ffffff',
        'cat-personal': '#10b981',
        'cat-personal-text': '#ffffff',
        'cat-study': '#f59e0b',
        'cat-study-text': '#ffffff',
        'cat-other': '#ec4899',
        'cat-other-text': '#ffffff',
        
        // Prioridade Cores
        'prio-high': '#ef4444',
        'prio-high-text': '#ffffff', 
        'prio-medium': '#f97316',
        'prio-medium-text': '#ffffff',
        'prio-low': '#84cc16',
        'prio-low-text': '#ffffff',
      },
      boxShadow: {
        'soft': '0 10px 25px -5px rgba(139, 92, 246, 0.1)',
        'float': '0 20px 40px -10px rgba(139, 92, 246, 0.15)',
      }
    },
  },
  plugins: [
    require("tailwindcss-animate"),
  ],
}
