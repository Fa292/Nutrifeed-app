/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: "#faf9f8",
        surfaceContainerLow: "#f4f3f2",
        surfaceContainerLowest: "#ffffff",
        surfaceContainerHigh: "#e8e6e3",
        primary: "#012d1d",
        primaryContainer: "#1b4332",
        secondary: "#82533d",
        tertiary: "#461700",
        onTertiaryContainer: "#ff8347",
        error: "#ba1a1a",
        onSurface: "#1a1c1c",
        onSurfaceVariant: "#414844",
        outlineVariant: "rgba(65, 72, 68, 0.2)",
      },
      fontFamily: {
        headline: ["Manrope", "sans-serif"],
        body: ["Public Sans", "sans-serif"],
      },
      spacing: {
        4: "1.4rem",   // base spacing
        5: "1.7rem",   // outer page margin
        10: "3.5rem",  // section gaps
      },
      borderRadius: {
        xl: "1.5rem",
        full: "9999px",
      },
    },
  },
  plugins: [],
  darkMode: "media", // uses system preference
};
