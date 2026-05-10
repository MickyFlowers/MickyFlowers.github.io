import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const photoDir = "assets/cats";
const outputPath = "data/cat-photos.json";
const supportedExtensions = new Set([".avif", ".gif", ".jpeg", ".jpg", ".png", ".webp"]);

function titleFromFilename(filename) {
  return path
    .basename(filename, path.extname(filename))
    .replace(/^\d+[-_ ]*/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const entries = await readdir(photoDir, { withFileTypes: true }).catch(() => []);

const photos = entries
  .filter((entry) => entry.isFile())
  .map((entry) => entry.name)
  .filter((filename) => supportedExtensions.has(path.extname(filename).toLowerCase()))
  .sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  .map((filename, index) => {
    const title = titleFromFilename(filename);
    return {
      image: `${photoDir}/${filename}`,
      alt: title ? `Wawa photo: ${title}` : `Wawa photo ${index + 1}`
    };
  });

await writeFile(
  outputPath,
  `${JSON.stringify(
    {
      generatedFrom: photoDir,
      pageSize: 6,
      photos
    },
    null,
    2
  )}\n`
);

console.log(`Generated ${outputPath} with ${photos.length} photo(s).`);
