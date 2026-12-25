/** @type {import('tailwindcss').Config} */
const colors = require("tailwindcss/colors");
const defaultTheme = require("tailwindcss/defaultTheme");

const round = (num) =>
  num
    .toFixed(7)
    .replace(/(\.[0-9]+?)0+$/, "$1")
    .replace(/\.0$/, "");
const em = (px, base) => `${round(px / base)}em`;

module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        amber: { 650: "#c76508" },
      },
      fontFamily: {
        sans: ["Inter", ...defaultTheme.fontFamily.sans],
      },
      lineHeight: {
        14: "3.5rem",
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: "70ch",
            "--tw-prose-invert-body": colors.stone["300"],
            "--tw-prose-invert-links": "#e0b17a",
            "--tw-prose-invert-bullets": colors.amber["600"],
            h2: {
              color: colors.amber["600"],
              marginTop: em(32, 20),
            },
            a: {
              fontWeight: "inherit",
              textDecorationColor: "#e0b17a59",
              textDecorationThickness: "1px",
              textUnderlineOffset: "4px",
              "&:hover": {
                color: colors.amber["600"],
              },
            },
            li: {
              marginTop: 0,
              marginBottom: 0,
            },
            code: {
              backgroundColor: colors.neutral["800"],
              borderRadius: "0.3em",
              padding: "0.15em 0.4em",
              fontWeight: "500",
            },
            pre: {
              borderRadius: 0,
              paddingLeft: 0,
              paddingRight: 0,
            },
            "pre > code": {
              display: "inline-block",
              minWidth: "100%",
            },
            "[data-line]": {
              paddingLeft: "1.25rem",
              paddingRight: "1.25rem",
            },
            "[data-highlighted-line]": {
              display: "inline-block",
              minWidth: "100%",
              backgroundColor: "#d977062e",
              borderLeft: `3px solid ${colors.amber["600"]}`,
              paddingLeft: "calc(1.25rem - 3px)",
            },
            "p > img": {
              marginLeft: "auto",
              marginRight: "auto",
            },
          },
        },
        lg: {
          css: {
            h2: {
              marginTop: em(44, 30),
            },
            pre: {
              borderRadius: 0,
              paddingLeft: 0,
              paddingRight: 0,
            },
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
