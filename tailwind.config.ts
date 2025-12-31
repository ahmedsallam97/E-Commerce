import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: "#eef7ff",
                    100: "#dcebff",
                    200: "#b9d8ff",
                    300: "#8fc1ff",
                    400: "#63a6ff",
                    500: "#3b82f6",
                    600: "#2563eb",
                    700: "#1e4fb7",
                    800: "#1a3f8e",
                    900: "#152f66"
                },
                accent: {
                    50: "#fff3eb",
                    100: "#ffe3d1",
                    200: "#ffc8a3",
                    300: "#ffac75",
                    400: "#ff8f47",
                    500: "#f97316",
                    600: "#dd5c0a",
                    700: "#b74608",
                    800: "#913807",
                    900: "#6c2a05"
                },
                ink: "#0f172a"
            },
            fontFamily: {
                display: ["'DM Sans'", "system-ui", "sans-serif"],
                body: ["'Inter'", "system-ui", "sans-serif"]
            },
            boxShadow: {
                card: "0 10px 30px rgba(15,23,42,0.08)"
            }
        }
    },
    plugins: [require("@tailwindcss/forms")]
};

export default config;
