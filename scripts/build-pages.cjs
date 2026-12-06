const fs = require("node:fs");
const path = require("node:path");

const base = path.resolve(__dirname, "..");
const repo = "https://github.com/Sunwood-ai-labs/soft-dashboard-ui";
const template = fs.readFileSync(path.join(base, "skills/soft-dashboard-ui/assets/dashboard.html"), "utf8");
const footer = `
<footer aria-label="スキルの配布先" data-ja="スキルの配布先" data-en="Skill resources" style="display:flex;flex-wrap:wrap;justify-content:center;gap:16px;padding:0 16px 24px;color:#31564e;text-align:center">
  <a href="${repo}" data-ja="英語ガイド" data-en="English guide">英語ガイド</a>
  <a href="${repo}/blob/main/README.ja.md" data-ja="日本語ガイド" data-en="Japanese guide">日本語ガイド</a>
  <a href="${repo}/releases/latest/download/soft-dashboard-ui.zip" data-ja="スキル ZIP" data-en="Skill ZIP">スキル ZIP</a>
</footer>
<script>
{
  const footer = document.querySelector("footer[data-ja]");
  const locale = document.documentElement.lang === "en" ? "en" : "ja";
  footer.setAttribute("aria-label", footer.dataset[locale]);
  for (const link of footer.children) link.textContent = link.dataset[locale];
}
</script>`;

if (!template.includes('<html lang="ja">')) {
  throw new Error("The dashboard template must declare its default locale.");
}

for (const locale of ["ja", "en"]) {
  const output = path.join(base, "dist", locale === "en" ? "en" : "");
  const html = template
    .replace('<html lang="ja">', `<html lang="${locale}">`)
    .replace("</body>", footer + "\n</body>");
  fs.mkdirSync(output, { recursive: true });
  fs.writeFileSync(path.join(output, "index.html"), html);
}
