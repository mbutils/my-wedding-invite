
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const INPUT_DIR = "../imgs/prewedding";
const OUTPUT_DIR = "../imgs/prewedding";

async function optimize() {
  const files = await fs.readdir(INPUT_DIR);

  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  for (const file of files) {
    if (!/\.(jpg|jpeg|png)$/i.test(file)) continue;

    const input = path.join(INPUT_DIR, file);
    const output = path.join(
      OUTPUT_DIR,
      `${path.parse(file).name}.webp`
    );

    await sharp(input)
      .rotate()
      .resize({
        width: 2400,
        withoutEnlargement: true,
      })
      .webp({
        quality: 82,
        effort: 5,
      })
      .toFile(output);

    console.log(`Optimized: ${output}`);
  }
}

optimize().catch(console.error);
