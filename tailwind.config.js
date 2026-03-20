/** @type {import('tailwindcss').Config} */

const strictBlueScale = {
  50: '#f4f7fb',   // off-white tint blue
  100: '#e6edf5',  // very light blue
  200: '#cddceb',
  300: '#a3c0db',
  400: '#729bc6',
  500: '#4d7ab1',
  600: '#375e8d',
  700: '#2d4c73',
  800: '#274061',
  900: '#001736',  // The core navy blue
  950: '#000f24',
};

const strictRedScale = {
  50: '#fff1f2',
  100: '#ffe4e6',
  200: '#fecdd3',
  300: '#fda4af',
  400: '#fb7185',
  500: '#f43f5e',
  600: '#e11d48',
  700: '#be123c',
  800: '#9f1239',
  900: '#881337',
  950: '#4c0519',
};

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#001736", 
        accent: "#DC2626", 
        background: "#FFFFFF", 
        surface: "#FFFFFF", 
        textPrimary: "#001736", 
        textSecondary: strictBlueScale[600],
        border: strictBlueScale[100],
        
        // Force all neutral / grayscale classes into the strict blue theme
        gray: strictBlueScale,
        slate: strictBlueScale,
        zinc: strictBlueScale,
        neutral: strictBlueScale,
        stone: strictBlueScale,

        // Let's standardise blue, red, and black
        blue: strictBlueScale,
        red: strictRedScale,
        black: strictBlueScale[950],
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 10px 40px rgba(0,23,54,0.06)',
      }
    },
  },
  plugins: [],
}
