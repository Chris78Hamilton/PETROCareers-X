const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");

// ─── PASTE YOUR ANTHROPIC API KEY HERE ───────────────────────────────────────
const ANTHROPIC_API_KEY = "YOUR_API_KEY_HERE";
// ─────────────────────────────────────────────────────────────────────────────

const PORT = 3000;

const MIME = {
  ".html": "text/html", ".js": "application/javascript",
  ".css": "text/css", ".json": "application/json",
  ".png": "image/png", ".ico": "image/x-icon",
};

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") { res.writeHead(204); res.end(); return; }

  // API PROXY
  if (req.method === "POST" && req.url === "/api/claude") {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      const options = {
        hostname: "api.anthropic.com",
        path: "/v1/messages",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": ANTHROPIC_API_KEY,
          "anthropic-version": "2023-06-01",
        },
      };
      const apiReq = https.request(options, (apiRes) => {
        let data = "";
        apiRes.on("data", chunk => data += chunk);
        apiRes.on("end", () => {
          res.writeHead(apiRes.statusCode, { "Content-Type": "application/json" });
          res.end(data);
        });
      });
      apiReq.on("error", (err) => {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: { message: err.message } }));
      });
      apiReq.write(body);
      apiReq.end();
    });
    return;
  }

  // STATIC FILES
  let filePath = req.url === "/" ? "/index.html" : req.url;
  filePath = path.join(__dirname, "public", filePath);
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); res.end("Not found"); return; }
    const ext = path.extname(filePath);
    res.writeHead(200, { "Content-Type": MIME[ext] || "text/plain" });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log("\n╔════════════════════════════════════════╗");
  console.log("║   🛢  PetroCareers is running!          ║");
  console.log("╠════════════════════════════════════════╣");
  console.log("║   Open Edge and go to:                  ║");
  console.log("║   http://localhost:3000                 ║");
  console.log("╚════════════════════════════════════════╝\n");
  if (ANTHROPIC_API_KEY === "YOUR_API_KEY_HERE") {
    console.log("⚠️  Add your Anthropic API key to server.js first!\n");
  }
});
