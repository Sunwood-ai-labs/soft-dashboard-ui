const fs = require("node:fs");
const path = require("node:path");

const base = path.resolve(__dirname, "..");
const repo = "https://github.com/Sunwood-ai-labs/soft-dashboard-ui";
const template = fs.readFileSync(path.join(base, "skills/soft-dashboard-ui/assets/dashboard.html"), "utf8");
const footer = `
<footer aria-label="スキルの配布先" style="display:flex;flex-wrap:wrap;justify-content:center;gap:16px;padding:0 16px 24px;color:#31564e;text-align:center">
  <a href="${repo}">GitHub · English</a>
  <a href="${repo}/blob/main/README.ja.md">日本語ガイド</a>
  <a href="${repo}/releases/latest/download/soft-dashboard-ui.zip">スキル ZIP</a>
</footer>`;
const output = path.join(base, "dist");
fs.mkdirSync(output, { recursive: true });
fs.writeFileSync(path.join(output, "index.html"), template.replace("</body>", footer + "\n</body>"));
