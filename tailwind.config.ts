import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  corePlugins: { preflight: false },
  theme: { extend: { colors: { navy: "#14213d", ivory: "#f7f1e3", gold: "#a8832f" } } },
  plugins: [],
};
export default config;
