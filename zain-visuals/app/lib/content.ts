import fs from "fs";
import path from "path";

export type PortfolioItem = {
  id: string;
  type: "photo";
  src: string;
  alt: string;
};

export async function getPortfolioItems(): Promise<PortfolioItem[]> {
  const dir = path.join(process.cwd(), "public/assets/photo");

  const files = fs
    .readdirSync(dir)
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f));

  return files.map((file, i) => ({
    id: String(i + 1).padStart(4, "0"),
    type: "photo" as const,
    src: `/assets/photo/${file}`,
    alt: file
      .replace(/\.(jpe?g|png|webp)$/i, "")
      .replace(/-/g, " "),
  }));
}