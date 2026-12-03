"use strict";

const fs = require("node:fs/promises");
const http = require("node:http");
const path = require("node:path");

const siteRoot = path.resolve(__dirname, "..");
const host = process.env.HOST || "127.0.0.1";
const port = Number(process.env.PORT || 8080);
const contentTypes = {
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".webp": "image/webp"
};

if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new RangeError("PORT must be an integer between 1 and 65535.");
}

function getFilePath(requestUrl) {
    let pathname;

    try {
        pathname = decodeURIComponent(new URL(requestUrl || "/", "http://localhost").pathname);
    } catch {
        return null;
    }

    if (pathname.includes("\0")) return null;
    if (pathname === "/") pathname = "/index.html";
    if (pathname !== "/index.html" && !pathname.startsWith("/assets/")) return null;

    const filePath = path.resolve(siteRoot, `.${pathname}`);
    if (!filePath.startsWith(`${siteRoot}${path.sep}`)) return null;

    return filePath;
}

function sendText(response, statusCode, message, method) {
    const body = Buffer.from(`${message}\n`);

    response.writeHead(statusCode, {
        "Content-Length": body.length,
        "Content-Type": "text/plain; charset=utf-8",
        "X-Content-Type-Options": "nosniff"
    });
    response.end(method === "HEAD" ? undefined : body);
}

async function handleRequest(request, response) {
    if (request.method !== "GET" && request.method !== "HEAD") {
        response.setHeader("Allow", "GET, HEAD");
        sendText(response, 405, "Method Not Allowed", request.method);
        return;
    }

    const filePath = getFilePath(request.url);
    if (!filePath) {
        sendText(response, 404, "Not Found", request.method);
        return;
    }

    try {
        const stats = await fs.stat(filePath);
        if (!stats.isFile()) {
            sendText(response, 404, "Not Found", request.method);
            return;
        }

        const body = await fs.readFile(filePath);
        response.writeHead(200, {
            "Cache-Control": filePath.endsWith(`${path.sep}index.html`) ? "no-cache" : "public, max-age=3600",
            "Content-Length": body.length,
            "Content-Type": contentTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream",
            "X-Content-Type-Options": "nosniff"
        });
        response.end(request.method === "HEAD" ? undefined : body);
    } catch (error) {
        if (error.code === "ENOENT" || error.code === "ENOTDIR") {
            sendText(response, 404, "Not Found", request.method);
            return;
        }

        console.error(`Failed to serve ${filePath}:`, error);
        sendText(response, 500, "Internal Server Error", request.method);
    }
}

const server = http.createServer((request, response) => {
    handleRequest(request, response).catch((error) => {
        console.error("Unexpected request error:", error);
        if (!response.headersSent) sendText(response, 500, "Internal Server Error", request.method);
        else response.destroy(error);
    });
});

server.listen(port, host, () => {
    console.log(`NAGOMI is available at http://${host}:${port}`);
});
