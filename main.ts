import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const OUTPUT_FILENAME = "entry.png";
const SHIPPED_IMAGE = "kitten.jpg";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const imagePath = join(scriptDir, SHIPPED_IMAGE);
const imageBytes = readFileSync(imagePath);

function resolveOutputPath(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir) {
    return join(envDir, OUTPUT_FILENAME);
  }
  const envPath = process.env.OUTPUT_PATH;
  if (envPath) {
    return envPath;
  }
  const arg = process.argv[2];
  if (arg) {
    if (existsSync(arg) && statSync(arg).isDirectory()) {
      return join(arg, OUTPUT_FILENAME);
    }
    return arg;
  }
  return join("/output", OUTPUT_FILENAME);
}

const outPath = resolveOutputPath();
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, imageBytes);
console.log(`Wrote ${outPath} (${imageBytes.length} bytes)`);
