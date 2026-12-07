import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "var(--ink)",
          2: "var(--ink-2)",
        },
        paper: "var(--paper)",
        tomato: "var(--tomato)",
        sun: "var(--sun)",
        mint: "var(--mint)",
        pink: "var(--pink)",
        sky: "var(--sky)",
        violet: "var(--violet)",
        tint: {
          paper: "var(--tint-paper)",
          mint: "var(--tint-mint)",
          butter: "var(--tint-butter)",
          lilac: "var(--tint-lilac)",
          sky: "var(--tint-sky)",
          navy: "var(--tint-navy)",
        },
        step: {
          observe: "var(--step-observe)",
          reason: "var(--step-reason)",
          act: "var(--step-act)",
          verify: "var(--step-verify)",
        },
        /* Compatibility keys during R1-R4 migration */
        bg: {
          0: "var(--bg-0)",
          1: "var(--bg-1)",
          2: "var(--bg-2)",
          3: "var(--bg-3)",
          4: "var(--bg-4)",
        },
        line: {
          1: "var(--line-1)",
          2: "var(--line-2)",
          3: "var(--line-3)",
        },
        text: {
          1: "var(--text-1)",
          2: "var(--text-2)",
          3: "var(--text-3)",
          4: "var(--text-4)",
        },
        observe: {
          DEFAULT: "var(--observe)",
          bg: "var(--observe-bg)",
        },
        reason: {
          DEFAULT: "var(--reason)",
          bg: "var(--reason-bg)",
        },
        act: {
          DEFAULT: "var(--act)",
          bg: "var(--act-bg)",
          "bg-2": "var(--act-bg-2)",
        },
        verify: {
          DEFAULT: "var(--verify)",
          bg: "var(--verify-bg)",
        },
        danger: {
          DEFAULT: "var(--danger)",
        },
      },
      borderRadius: {
        card: "var(--radius-card)",
        pill: "var(--radius-pill)",
        sm: "var(--radius-sm)",
      },
      boxShadow: {
        card: "var(--shadow-card)",
        hero: "var(--shadow-hero)",
        btn: "var(--shadow-btn)",
      },
      fontFamily: {
        display: ["var(--font-young-serif)", '"Bookman Old Style"', "Georgia", "serif"],
        sans: ["var(--font-carlito)", "Calibri", "system-ui", "sans-serif"],
        mono: ["var(--font-courier-prime)", "Courier", "monospace"],
        hand: ["var(--font-caveat)", "cursive"],
      },
    },
  },
  plugins: [],
};

export default config;
