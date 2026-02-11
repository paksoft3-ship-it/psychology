/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        "primary": "#5c3a5f",
        "secondary": "#4B6B68",
        "background-light": "#F6F4F7",
        "background-dark": "#1b171b",
        "text-main": "#151315",
        "text-muted": "#7a6f7b",
      },
      fontFamily: {
        "display": ["var(--font-inter)", "sans-serif"],
        "body": ["var(--font-inter)", "sans-serif"]
      },
      borderRadius: {
        "xl": "0.75rem",
        "2xl": "1rem",
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(75, 107, 104, 0.05)',
        'card': '0 2px 10px rgba(0, 0, 0, 0.03)',
      }
    },
  },
  plugins: [],
};

