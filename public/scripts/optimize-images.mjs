
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const INPUT_DIR = "../imgs/ui";

const OUTPUTS = [
  {
    name: "ui-medium",
    width: 400,
    quality: 76,
  },
//   {
//     name: "pre-thumbnail",
//     width: 400,
//     quality: 76,
//   },
//   {
//     name: "pre-medium",
//     width: 1200,
//     quality: 80,
//   },
//   {
//     name: "pre-large",
//     width: 1920,
//     quality: 83,
//   },
];

const EXTENSIONS = [".jpg", ".jpeg", ".png"];

async function optimize() {
  const files = await fs.readdir(INPUT_DIR);

  for (const file of files) {
    const ext = path.extname(file).toLowerCase();

    if (!EXTENSIONS.includes(ext)) continue;

    const inputPath = path.join(INPUT_DIR, file);
    const name = path.parse(file).name;

    console.log(`Processing: ${file}`);

    for (const output of OUTPUTS) {
      const outputDir = `../imgs/ui/${output.name}`;

      await fs.mkdir(outputDir, { recursive: true });

      const outputPath = path.join(
        outputDir,
        `${name}.webp`
      );

      await sharp(inputPath)
        .rotate()
        .resize({
          width: output.width,
          withoutEnlargement: true,
        })
        .webp({
          quality: output.quality,
          effort: 5,
        })
        .toFile(outputPath);

      console.log(`  Generated: ${outputPath}`);
    }
  }

  console.log("Image optimization completed!");
}

optimize().catch(console.error);
