/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#0B0D14',
        surface: '#10131C',
        'surface-2': '#171B26',
        'surface-3': '#1E2333',
        border: '#252A3D',
        'border-2': '#2E3450',
        accent: '#FF6B35',
        'accent-hover': '#FF8555',
        'accent-dim': 'rgba(255,107,53,0.12)',
        text: '#E8EAED',
        'text-2': '#A8ADBF',
        'text-3': '#6B7194',
        node: {
          start: '#10B981',
          'start-dim': 'rgba(16,185,129,0.15)',
          task: '#3B82F6',
          'task-dim': 'rgba(59,130,246,0.15)',
          approval: '#F59E0B',
          'approval-dim': 'rgba(245,158,11,0.15)',
          automated: '#8B5CF6',
          'automated-dim': 'rgba(139,92,246,0.15)',
          end: '#EF4444',
          'end-dim': 'rgba(239,68,68,0.15)',
        },
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-right': 'slideRight 0.25s ease-out',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { transform: 'translateY(16px)', opacity: '0' }, to: { transform: 'translateY(0)', opacity: '1' } },
        slideRight: { from: { transform: 'translateX(16px)', opacity: '0' }, to: { transform: 'translateX(0)', opacity: '1' } },
        pulseDot: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.3' } },
      },
    },
  },
  plugins: [],
};
