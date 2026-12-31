// Forest green, off-white and orange. Every colour name used on the site points into these families.
const shades = name => Object.fromEntries([50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map(step => [step, `rgb(var(--${name}-${step}) / <alpha-value>)`]));
const green = shades("green");
const orange = { 50: "#fff3ec", 100: "#ffe3d5", 200: "#ffc6ab", 300: "#ffa27b", 400: "rgb(var(--orange-400) / <alpha-value>)", 500: "#fa541c", 600: "#cb400f", 700: "#a9360d", 800: "#872d0d", 900: "#5f220c", 950: "#371306" };
const sand = { 50: "#fdf6e7", 100: "#faeaca", 200: "#f3d797", 300: "rgb(var(--sand-300) / <alpha-value>)", 400: "rgb(var(--sand-400) / <alpha-value>)", 500: "#c48d22", 600: "#8f6412", 700: "#75510f", 800: "#5b400f", 900: "#42300f", 950: "#271b06" };
const slate = shades("slate");

// The green and slate shades have a light and a dark set, both at the top of style.css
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
