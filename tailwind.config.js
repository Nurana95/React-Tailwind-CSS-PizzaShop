import { Config } from 'tailwindcss'

export default {
  content: [
    "./src/**/*.{html,js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary2: "rgb(227, 58, 94)",
    
      },
      screens: {
        'max320': { 'max': '320px' },
      },
    },
  },
  plugins: [],
}
