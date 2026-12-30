// Renders cv-source/cv.html to public/Uzoge-Charles-CV.pdf with headless Chrome.
// Usage: node cv-source/build-cv.mjs   (set CHROME_PATH if Chrome is installed elsewhere)
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const chrome = process.env.CHROME_PATH ?? "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const out = join(here, "..", "public", "Uzoge-Charles-CV.pdf");
execFileSync(chrome, [
  "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
  "--virtual-time-budget=15000", "--run-all-compositor-stages-before-draw",
  `--print-to-pdf=${out}`, pathToFileURL(join(here, "cv.html")).href,
], { stdio: "inherit" });
console.log("Wrote", out);
