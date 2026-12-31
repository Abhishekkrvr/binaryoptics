import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { ink: "#0a0a0a", lime: "#cdf22b", blue: "#1e45fb", paper: "#fbfcf6" }, fontFamily: { sans: ['"Inter Tight Variable"', "system-ui", "sans-serif"] } } },
  plugins: [],
} satisfies Config;
