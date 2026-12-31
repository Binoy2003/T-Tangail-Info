// Forest green, off-white and orange. Every colour name used on the site points into these families.
const green = { 50: "#edf4ef", 100: "#dbe9e0", 200: "#b7d3c2", 300: "#8ccaa8", 400: "rgb(var(--green-400) / <alpha-value>)", 500: "#1f8a5b", 600: "#0b5d3c", 700: "#064a30", 800: "#043a26", 900: "#032e1e", 950: "#00241a" };
const orange = { 50: "#fff3ec", 100: "#ffe3d5", 200: "#ffc6ab", 300: "#ffa27b", 400: "rgb(var(--orange-400) / <alpha-value>)", 500: "#fa541c", 600: "#cb400f", 700: "#a9360d", 800: "#872d0d", 900: "#5f220c", 950: "#371306" };
const sand = { 50: "#fdf6e7", 100: "#faeaca", 200: "#f3d797", 300: "#eac267", 400: "#dfab42", 500: "#c48d22", 600: "#8f6412", 700: "#75510f", 800: "#5b400f", 900: "#42300f", 950: "#271b06" };
const slate = { 50: "#f0f4ef", 100: "#e6ece6", 200: "#d5dfd7", 300: "rgb(var(--slate-300) / <alpha-value>)", 400: "rgb(var(--slate-400) / <alpha-value>)", 500: "#40564b", 600: "rgb(var(--slate-600) / <alpha-value>)", 700: "rgb(var(--slate-700) / <alpha-value>)", 800: "rgb(var(--slate-800) / <alpha-value>)", 900: "rgb(var(--slate-900) / <alpha-value>)", 950: "rgb(var(--slate-950) / <alpha-value>)" };

// The var() shades are lighter in dark mode; both sets are at the top of style.css
module.exports = {
    darkMode: "class",
    content: ["./index.html", "./app.js", "./bot.js", "./search.js", "./chat.js", "./data.js", "./motion.js"],
    theme: {
        extend: {
            fontFamily: { sans: ['"Tangail Sans"', "system-ui", "sans-serif"], mono: ['"Tangail Sans"', "ui-monospace", "monospace"], siliguri: ['"Tangail Sans"', "system-ui", "sans-serif"] },
            // One step up at the light end, so small Bangla text stays easy to read
            fontWeight: { normal: "500", medium: "600", semibold: "600", bold: "700", extrabold: "800", black: "800" },
            colors: {
                slate, gray: slate, emerald: green, green, teal: green, cyan: green, sky: green, blue: green, indigo: green,
                amber: orange, orange, pink: orange, rose: orange, purple: sand, violet: sand, yellow: sand
            }
        }
    }
};
