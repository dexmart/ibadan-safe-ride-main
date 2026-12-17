// Car pictures in src/assets/fleet. Illustrative pictures based on the fleet, number plates covered.
import pradoFront from "@/assets/fleet/prado-front.webp";
import pradoSide from "@/assets/fleet/prado-side.webp";
import camry from "@/assets/fleet/camry-gold.webp";
import camryBlack from "@/assets/fleet/camry-black.webp";
import bus from "@/assets/fleet/hummer-bus.webp";

// Images that landing pages and blog posts can pick by key.
export const PAGE_IMAGES = {
  "prado-black": pradoFront,
  "prado-blue": pradoFront,
  "prado-side": pradoSide,
  camry,
  "camry-black": camryBlack,
  bus,
  interior: pradoFront,
} as const;

export type PageImageKey = keyof typeof PAGE_IMAGES;
