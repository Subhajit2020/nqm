const express = require("express");
const path = require("path");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(
  express.static(__dirname, {
    etag: false,
    lastModified: false,
    setHeaders: (res, filePath) => {
      if (/\.(html|js|css)$/i.test(filePath)) {
        res.setHeader("Cache-Control", "no-store");
      }
    },
  })
);

app.get("/number-quest-masterclass", (_req, res) => {
  res.sendFile(path.join(__dirname, "index.html"), {
    etag: false,
    lastModified: false,
    headers: { "Cache-Control": "no-store" },
  });
});

app.get("/thank-you", (_req, res) => {
  res.sendFile(path.join(__dirname, "thank-you.html"), {
    etag: false,
    lastModified: false,
    headers: { "Cache-Control": "no-store" },
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});
