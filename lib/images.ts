import fs from "node:fs";
import path from "node:path";

const IMAGE = /\.(avif|jpe?g|png|svg|webp)$/i;

/** Every image in public/images/<folder>, sorted by file name. Server only. */
export function listImages(folder: string): string[] {
  const dir = path.join(process.cwd(), "public", "images", folder);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => IMAGE.test(file))
    .sort()
    .map((file) => `/images/${folder}/${file}`);
}

/** The image named `name` in a folder. Without a name: "cover", else the first image. */
export function findImage(folder: string, name?: string): string | undefined {
  const images = listImages(folder);
  const named = images.find((src) => path.parse(src).name === (name ?? "cover"));
  return named ?? (name ? undefined : images[0]);
}
