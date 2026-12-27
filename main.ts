// Boost X edition 5 entry.
// Copies POSTS.json from the repository root to the output location.
// Node 22, standard library only, no network access.
// Output bytes are an exact copy of the input, so repeated runs are identical.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(repoRoot, "POSTS.json");

function isDirectory(path) {
  try {
    return statSync(path).isDirectory();
  } catch {
    return false;
  }
}

function resolveOutputDirectory() {
  if (isDirectory("/output")) {
    return "/output";
  }
  const localOut = join(repoRoot, "out");
  mkdirSync(localOut, { recursive: true });
  return localOut;
}

function main() {
  if (!existsSync(sourcePath)) {
    console.error("POSTS.json not found next to main.ts");
    process.exitCode = 1;
    return;
  }
  const outputDirectory = resolveOutputDirectory();
  const destinationPath = join(outputDirectory, "POSTS.json");
  copyFileSync(sourcePath, destinationPath);
  console.log(`Copied POSTS.json to ${destinationPath}`);
}

main();
