import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { ink: "#27282b", warm: "#fffaf0", yellow: "#ffe561", line: "#ebe8e1", muted: "#85837d" }, boxShadow: { card: "0 10px 30px rgba(29,27,22,.07)" } } }, plugins: [] } satisfies Config;
