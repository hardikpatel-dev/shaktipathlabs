/**
 * Curated Unsplash photo URLs for Shaktipathlabs.
 * All images are free to use under the Unsplash license.
 *
 * Photos picked for: warm tones, real humans, healthcare context,
 * Indian and global representation, editorial quality.
 *
 * Sizing: w=1600 q=80 fmt=auto
 */

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

export const IMAGERY = {
  // Hero — confident female doctor / pathologist
  heroDoctor: u("1612531386530-97286d97c2d2", 1400),

  // Phlebotomist drawing blood — home collection
  homeCollection: u("1576091160399-112ba8d25d1d", 1400),

  // Female lab tech with microscope
  labTech: u("1582719471384-894fbb16e074", 1200),

  // Family — multi-generation, healthcare context
  family: u("1576765608535-5f04d1e3f289", 1200),

  // Senior care — gentle, dignified
  seniorCare: u("1573497019940-1c28c88b4f3e", 1200),

  // Mobile app / report on phone
  reportApp: u("1551836022-d5d88e9218df", 1000),

  // Varanasi ghats — for city page
  varanasi: u("1561361513-2d000a50f0dc", 1600),

  // Lab equipment / centrifuge — texture / detail
  labDetail: u("1532187863486-abf9dbad1b69", 1200),

  // Indian woman doctor in white coat
  indianDoctor: u("1594824476967-48c8b964273f", 1000),

  // Friendly receptionist / counter
  reception: u("1666214280557-f1b5022eb634", 1200),

  // Special programs — one photo per program
  programDiabetes: u("1559757175-5700dde675bc", 800),     // doctor with glucometer
  programAllergy: u("1607619056574-7b8d3ee536b2", 800),   // pollen / allergens
  programPregnancy: u("1518569656558-1f25e69d93d7", 800), // pregnant woman ultrasound
  programCancer: u("1532938911079-1b06ac7ceec7", 800),    // pink ribbon awareness
  programWellness: u("1545205597-3d9d02c29597", 800),     // yoga / wellness
};

export type ImageKey = keyof typeof IMAGERY;
