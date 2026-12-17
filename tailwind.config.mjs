/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'wabi-bg': '#F7F7F2',
        'wabi-paper': '#FAF9F6',
        'wabi-surface': '#FFFFFF',
        'wabi-sage-soft': '#E9EDE5',
        'wabi-sand-soft': '#F1E9DF',
        'wabi-mist': '#E9EDEB',
        'wabi-primary': '#263B3D',
        'wabi-primary-deep': '#1B2C2E',
        'wabi-sage-accent': '#5D8573',
        'wabi-income': '#6A9C89',
        'wabi-expense': '#B95A5A',
        'wabi-accent': '#E2B67A',
        'wabi-accent-deep': '#B9873E',
        'wabi-text-primary': '#253536',
        'wabi-text-secondary': '#5E6E6B',
        'wabi-border': '#DFE3DA',
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', 'system-ui', 'sans-serif'],
        serif: ['Iowan Old Style', 'Noto Serif TC', 'Georgia', 'Songti TC', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'wabi-sm': '0 2px 10px rgba(33, 55, 51, 0.045), 0 1px 2px rgba(33, 55, 51, 0.03)',
        'wabi-md': '0 14px 36px -14px rgba(33, 55, 51, 0.14), 0 2px 6px rgba(33, 55, 51, 0.04)',
        'wabi-float': '0 16px 38px -12px rgba(33, 55, 51, 0.16), 0 2px 8px rgba(33, 55, 51, 0.05)',
        'wabi-phone': '0 32px 64px -18px rgba(30, 48, 49, 0.24), 0 8px 20px -8px rgba(30, 48, 49, 0.12)',
      },
      borderRadius: {
        '2.5xl': '1.35rem',
        '3xl': '1.75rem',
      },
    },
  },
  plugins: [],
};
