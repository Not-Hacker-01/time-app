const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const page = fs.readFileSync(path.join(__dirname, "index.html"));

function timeResponse(message, now) {
  return { message: message || "No message set", time: now.toISOString() };
}

const server = http.createServer((req, res) => {
  if (req.url === "/api/time") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(timeResponse(process.env.APP_MESSAGE, new Date())));
  } else if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(page);
  } else {
    res.writeHead(404);
    res.end("Not found");
  }
});

if (require.main === module) {
  server.listen(3000, () => console.log("Running on port 3000"));
}

module.exports = { server, timeResponse };
