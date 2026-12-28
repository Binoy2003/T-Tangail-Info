// Local web server for T-Tangail Info (needs only Node.js)
// Usage: node serve.js [--no-open]
const http = require("http");
const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");

const PORT = 5050;
const ROOT = __dirname;
const URL_TEXT = `http://localhost:${PORT}`;
const TYPES = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".jpg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
    ".woff2": "font/woff2",
    ".svg": "image/svg+xml"
};

function openBrowser() {
    if (process.argv.includes("--no-open")) return;
    const command = { win32: "start \"\"", darwin: "open" }[process.platform] || "xdg-open";
    exec(`${command} ${URL_TEXT}`);
}

const server = http.createServer((req, res) => {
    let name;
    try {
        name = decodeURIComponent(req.url.split("?")[0]);
    } catch {
        res.writeHead(400).end();
        return;
    }
    if (name.endsWith("/")) name += "index.html";
    const file = path.join(ROOT, name);
    const type = TYPES[path.extname(file).toLowerCase()];

    // Serve only website files, never hidden ones such as .env
    const hidden = name.split(/[\\/]/).some(part => part.startsWith("."));
    if (!file.startsWith(ROOT + path.sep) || hidden || !type) {
        res.writeHead(404).end("Not found");
        return;
    }
    fs.readFile(file, (error, data) => {
        if (error) {
            res.writeHead(404).end("Not found");
            return;
        }
        res.writeHead(200, { "Content-Type": type, "Cache-Control": "no-cache" }).end(data);
    });
});

server.on("error", error => {
    if (error.code === "EADDRINUSE") {
        console.log(`Port ${PORT} is already in use. Opening ${URL_TEXT}`);
        openBrowser();
    } else {
        console.error(error.message);
        process.exitCode = 1;
    }
});

server.listen(PORT, "localhost", () => {
    console.log(`T-Tangail Info: ${URL_TEXT}`);
    console.log("Press Ctrl+C to stop.");
    openBrowser();
});
