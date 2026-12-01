const fs = require("fs");
const path = require("path");

const baseUrl = "https://zenoel.com";

const routes = [
  "/",
  "/about",
  "/termsandconditions",
  "/privacy-policy",
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `  <url>
    <loc>${baseUrl}${route}</loc>
  </url>`
  )
  .join("\n")}
</urlset>`;

const outputPath = path.join(process.cwd(), "public", "sitemap.xml");

fs.writeFileSync(outputPath, sitemap);

console.log(`Sitemap generated: ${outputPath}`);