/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#1a1f24',
        muted: '#6b7075',
        line: '#e4e4e4',
        'bg-alt': '#f6f6f6',
        btn: '#0c121c',
        'btn-hover': '#2a3442',
        whatsapp: '#25D366',
      },
      fontFamily: {
        sans: ['var(--font-archivo)', 'Archivo', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
