/**
 * Generate brand imagery for Shaktipathlabs using Google Gemini Image API
 * (Nano Banana — gemini-2.5-flash-image).
 *
 * Run:  node scripts/generate-images.mjs
 *
 * Saves PNGs to public/generated/
 */

import fs from "node:fs/promises";
import path from "node:path";

const API_KEY = process.env.GEMINI_API_KEY || "AIzaSyB5qEMoGsh4rSei8QFp-djnoUvNTgANrc0";
const MODEL = "gemini-2.5-flash-image";
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;

const OUT_DIR = path.join(process.cwd(), "public", "generated");

// Brand language baked into every prompt for consistency
const BRAND_STYLE = `
Editorial pathology / healthcare brand photography.
Color palette: warm ivory background (#fdfaf6), deep crimson red (#c81c24, #820c12),
golden yellow accents (#eaa810). Professional, trustworthy, modern Indian healthcare aesthetic.
Soft natural light, shallow depth of field, premium magazine quality, no text or watermarks.
Diverse Indian patients and medical professionals. Authentic, not staged.
`.replace(/\s+/g, " ").trim();

const PROMPTS = [
  {
    name: "hero-doctor.png",
    prompt: `Photorealistic portrait of a kind, smiling Indian female pathologist in her 30s wearing a clean white lab coat with subtle red trim, holding a tablet with a confident posture, in a modern bright lab. ${BRAND_STYLE}`,
  },
  {
    name: "home-collection.png",
    prompt: `Photorealistic warm scene: a uniformed Indian male phlebotomist (early 30s, white coat with red Shaktipathlabs badge) gently collecting a blood sample from a smiling middle-aged Indian woman in her own bright living room. Dignified, calm, doorstep healthcare. ${BRAND_STYLE}`,
  },
  {
    name: "family-checkup.png",
    prompt: `Photorealistic warm portrait of an Indian three-generation family (grandmother, father, mother, teenage daughter) sitting on a sofa, looking at health reports together on a tablet, smiling warmly. Soft natural window light. ${BRAND_STYLE}`,
  },
  {
    name: "lab-tech.png",
    prompt: `Photorealistic detail shot of an Indian female lab technician's hands in nitrile gloves placing a blood sample tube into a high-tech automated analyzer. Crisp focus on the equipment, slight bokeh background, scientific precision. ${BRAND_STYLE}`,
  },
  {
    name: "senior-care.png",
    prompt: `Photorealistic warm portrait of a kind young Indian phlebotomist in white coat helping an elderly Indian woman (70s, in traditional sari) with a health checkup at her home. Tender, dignified, respectful. ${BRAND_STYLE}`,
  },
  {
    name: "report-app.png",
    prompt: `Photorealistic over-the-shoulder shot of an Indian young professional (woman, 28) in a cafe looking at her smartphone showing a clean health report dashboard with charts. Warm afternoon sunlight, modern lifestyle. ${BRAND_STYLE}`,
  },
  {
    name: "pattern-medical.png",
    prompt: `Seamless tileable subtle background pattern: tiny minimalist line-art icons of medical droplets, microscopes, hearts, and DNA helixes scattered evenly. Single color: muted crimson red (#c81c24) at 8% opacity on warm ivory background (#fdfaf6). Very light, suitable as a subtle wallpaper behind text. No outlines on edges, must tile perfectly.`,
  },
  {
    name: "varanasi-ghats.png",
    prompt: `Photorealistic atmospheric early-morning photograph of the ghats of Varanasi, India. Soft golden sunrise light, river Ganga, distant ancient buildings, peaceful spiritual atmosphere. Warm tones, editorial travel magazine quality. No people in foreground. ${BRAND_STYLE}`,
  },
];

async function generate({ name, prompt }) {
  const outPath = path.join(OUT_DIR, name);
  try {
    await fs.access(outPath);
    console.log(`✓ Skipping ${name} (already exists)`);
    return;
  } catch {}

  console.log(`→ Generating ${name}...`);
  const body = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { responseModalities: ["IMAGE"] },
  };

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.text();
    console.error(`✗ ${name} failed: ${res.status}`, err.slice(0, 400));
    return;
  }

  const data = await res.json();
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const imgPart = parts.find((p) => p.inlineData?.data);
  if (!imgPart) {
    console.error(`✗ ${name}: no image in response`, JSON.stringify(data).slice(0, 400));
    return;
  }

  const buffer = Buffer.from(imgPart.inlineData.data, "base64");
  await fs.mkdir(OUT_DIR, { recursive: true });
  await fs.writeFile(outPath, buffer);
  console.log(`✓ Saved ${name} (${(buffer.length / 1024).toFixed(0)} KB)`);
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  for (const p of PROMPTS) {
    try {
      await generate(p);
      // Gentle rate limit
      await new Promise((r) => setTimeout(r, 1500));
    } catch (e) {
      console.error(`✗ ${p.name} threw:`, e.message);
    }
  }
  console.log("Done.");
}

main();
