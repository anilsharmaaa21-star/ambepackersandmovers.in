#!/usr/bin/env node
/**
 * Builds the default social share image public/og/ambe-packers-and-movers.jpg (1200×630 JPG,
 * the size WhatsApp, Facebook, LinkedIn and X expect). Re-run after changing the photo, logo or text:
 *   node scripts/make-og-image.mjs
 */
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const W = 1200;
const H = 630;

const photo = await sharp(join(root, "public/images/hero-movers-loading.webp"))
  .resize(W, H, { fit: "cover", position: "right" })
  .toBuffer();

const logo = await sharp(join(root, "public/brand/ambe-packers-and-movers-logo.png")).resize({ width: 250 }).toBuffer();
const logoMeta = await sharp(logo).metadata();

const overlay = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#0a1726" stop-opacity="0.95"/>
      <stop offset="0.55" stop-color="#0a1726" stop-opacity="0.78"/>
      <stop offset="1" stop-color="#0a1726" stop-opacity="0.2"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect x="64" y="56" width="${(logoMeta.width ?? 250) + 32}" height="${(logoMeta.height ?? 125) + 24}" rx="20" fill="#ffffff"/>
  <text x="64" y="300" font-family="Poppins, 'Segoe UI', Arial, sans-serif" font-size="62" font-weight="700" fill="#ffffff">Packers &amp; Movers in</text>
  <text x="64" y="374" font-family="Poppins, 'Segoe UI', Arial, sans-serif" font-size="62" font-weight="700" fill="#fbc531">Delhi NCR</text>
  <text x="64" y="436" font-family="Inter, 'Segoe UI', Arial, sans-serif" font-size="28" fill="#ffffff" fill-opacity="0.88">11 branches · Delhi · Gurugram · Greater Noida</text>
  <rect x="64" y="482" width="400" height="66" rx="33" fill="#fbc531"/>
  <text x="264" y="525" text-anchor="middle" font-family="Poppins, 'Segoe UI', Arial, sans-serif" font-size="28" font-weight="700" fill="#0f2238">+91 87969 53888</text>
  <text x="488" y="525" font-family="Inter, 'Segoe UI', Arial, sans-serif" font-size="24" fill="#ffffff" fill-opacity="0.85">Free survey · Written quote</text>
</svg>`);

mkdirSync(join(root, "public/og"), { recursive: true });
await sharp(photo)
  .composite([
    { input: overlay, top: 0, left: 0 },
    { input: logo, top: 68, left: 80 },
  ])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(join(root, "public/og/ambe-packers-and-movers.jpg"));

console.log("Wrote public/og/ambe-packers-and-movers.jpg");
