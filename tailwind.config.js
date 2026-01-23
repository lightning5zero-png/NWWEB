/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        natwayu: {
          green: '#064e3b',   /* Deep Forest Green */
          dark: '#022c22',    /* Darker Shade */
          gold: '#D4AF37',    /* Metallic Gold */
          goldlight: '#F4D06F',
          cream: '#F9F9F7',
        }
      },
      fontFamily: {
        sans: ['Prompt', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        body: ['Sarabun', 'sans-serif'],
      },
      backgroundImage: {
        'hero-pattern': "url('https://images.unsplash.com/photo-1600596542815-27bfef402399?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
        'cta-pattern': "url('https://images.unsplash.com/photo-1513584685908-2274653dbf29?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
      }
    },
  },
  plugins: [],
}

