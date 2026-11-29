// One-off icon generator: draws the Zabandan logo at required PWA sizes.
// Run: bun scripts/gen-icons.mjs
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect x="0" y="0" width="64" height="64" rx="14" fill="#2F4B6E"/>
  <path d="M32 17c-5-4-11-5-16-4v26c5-1 11 0 16 4V17Z" fill="#F6F1E3"/>
  <path d="M32 17c5-4 11-5 16-4v26c-5-1-11 0-16 4V17Z" fill="#DDEAE0"/>
  <path d="M32 17v26" stroke="#2F4B6E" stroke-width="2"/>
  <path d="M21 25h7M21 30h7M36 25h7M36 30h7" stroke="#2F4B6E" stroke-width="1.6" stroke-linecap="round"/>
  <circle cx="45" cy="44" r="9.5" fill="#7FA08C"/>
  <circle cx="45" cy="44" r="3.4" fill="#F6F1E3" opacity="0.92"/>
</svg>`;

mkdirSync("public/icons", { recursive: true });

const sizes = [
  ["public/icons/icon-192.png", 192],
  ["public/icons/icon-512.png", 512],
  ["public/icons/icon-512-maskable.png", 512],
];

for (const [out, size] of sizes) {
  await sharp(Buffer.from(svg)).resize(size, size).png().toFile(out);
  console.log("wrote", out);
}
