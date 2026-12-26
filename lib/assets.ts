import "server-only";
import fs from "node:fs";
import path from "node:path";
import { siteConfig } from "./config";

const publicFile = (src: string) => path.join(process.cwd(), "public", src);

/** The hero photo, or null while the file has not been added yet. */
export function getHeroImage() {
  const src = siteConfig.images.hero;
  return fs.existsSync(publicFile(src)) ? { src, alt: siteConfig.images.heroAlt } : null;
}

/** The logo with its true pixel size (read from the PNG header), so it is never distorted. */
export function getLogo() {
  const src = siteConfig.images.logo;
  const file = publicFile(src);
  if (!fs.existsSync(file)) return null;
  const header = fs.readFileSync(file).subarray(0, 24);
  if (header.toString("latin1", 1, 4) !== "PNG") return null;
  return { src, width: header.readUInt32BE(16), height: header.readUInt32BE(20) };
}
