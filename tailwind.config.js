/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./shop-gifts/**/*.html",
    "./js/*.js",
  ],
  theme: {
    // Custom screens aligned with Webflow breakpoints
    screens: {
      sm: "480px",
      md: "768px",
      lg: "992px",
      xl: "1280px",
      xxl: "1440px",
    },
    container: {
      center: true,
      screens: {
        sm: "100%",
        md: "100%",
        lg: "992px",
        xl: "1280px",
      },
    },
    // Add Relume-specific theme extensions
    extend: {
      colors: {
        // Relume color system - using CSS variables from the Webflow CSS
        brand: {
          DEFAULT: "var(--color-scheme-1--accent, #f0ebdc)",
        },
        neutral: {
          darkest: "var(--_primitives---colors--neutral-darkest, #0c0b09)",
          darker: "var(--_primitives---colors--neutral-darker, #242321)",
          lighter: "var(--_primitives---colors--neutral-lighter, #dadada)",
          lightest: "var(--_primitives---colors--neutral-lightest, #f2f2f2)",
        },
        border: {
          DEFAULT: "var(--color-scheme-1--border, rgba(255, 255, 255, 0.2))",
        },
        background: {
          DEFAULT: "var(--color-scheme-1--background, #0c0b09)",
        },
        text: {
          DEFAULT: "var(--color-scheme-1--text, #fff)",
        },
        ecru: {
          white: "var(--_primitives---colors--ecru-white, #f0ebdc)",
          "white-dark": "var(--_primitives---colors--ecru-white-dark, #c0bcb0)",
          "white-lighter": "var(--_primitives---colors--ecru-white-lighter, #fcfbf8)",
          "white-lightest": "var(--_primitives---colors--ecru-white-lightest, #fdfdfb)",
          "white-light": "var(--_primitives---colors--ecru-white-light, #f4f1e6)",
          "white-darker": "var(--_primitives---colors--ecru-white-darker, #605e58)",
          "white-darkest": "var(--_primitives---colors--ecru-white-darkest, #484642)",
        },
      },
      fontFamily: {
        heading: "var(--_typography---font-styles--heading, 'Jost', sans-serif)",
        body: "var(--_typography---font-styles--body, 'Lato', sans-serif)",
      },
      borderRadius: {
        small: "var(--_ui-styles---radius--small, 16px)",
        medium: "var(--_ui-styles---radius--medium, 16px)",
        large: "var(--_ui-styles---radius--large, 16px)",
      },
      // Add custom utilities, spacing, typography, etc.
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require("@tailwindcss/typography"),
  ],
};

