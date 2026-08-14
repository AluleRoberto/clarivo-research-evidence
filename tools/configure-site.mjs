import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [baseUrlRaw, email] = process.argv.slice(2);

if (!baseUrlRaw || !email) {
  console.error("Usage: node tools/configure-site.mjs https://your-domain.example contact@your-domain.example");
  process.exit(1);
}

let baseUrl;
try {
  baseUrl = new URL(baseUrlRaw).toString().replace(/\/$/, "");
} catch {
  console.error("The first value must be a complete HTTPS URL.");
  process.exit(1);
}

if (!baseUrl.startsWith("https://") || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
  console.error("Use an HTTPS base URL and a valid email address.");
  process.exit(1);
}

const editableExtensions = new Set([".html", ".js", ".xml", ".txt", ".md"]);
const ignored = new Set([".git", "tools"]);

async function filesWithin(directory) {
  const entries = await readdir(directory);
  const result = [];
  for (const entry of entries) {
    if (ignored.has(entry)) continue;
    const fullPath = path.join(directory, entry);
    const info = await stat(fullPath);
    if (info.isDirectory()) result.push(...await filesWithin(fullPath));
    else if (editableExtensions.has(path.extname(entry))) result.push(fullPath);
  }
  return result;
}

for (const file of await filesWithin(root)) {
  const original = await readFile(file, "utf8");
  const updated = original
    .replaceAll("https://clarivoresearch.org", baseUrl)
    .replaceAll("contact@clarivoresearch.org", email);
  if (updated !== original) await writeFile(file, updated, "utf8");
}

console.log(`Configured public URL ${baseUrl} and contact address ${email}.`);
