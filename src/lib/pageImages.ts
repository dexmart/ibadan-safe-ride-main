// Real Safety Plus car photos, retouched (light, colour, sharpness) in src/assets/tush.
import pradoBlack from "@/assets/tush/prado-black.jpg";
import pradoFront from "@/assets/tush/prado-front.jpg";
import pradoSide from "@/assets/tush/prado-side.jpg";
import camry from "@/assets/tush/camry.jpg";
import corolla from "@/assets/tush/corolla.jpg";
import bus from "@/assets/tush/bus.jpg";

// Images that landing pages and blog posts can pick by key.
export const PAGE_IMAGES = {
  "prado-black": pradoBlack,
  "prado-blue": pradoFront,
  "prado-side": pradoSide,
  camry,
  corolla,
  bus,
  interior: pradoFront,
} as const;

export type PageImageKey = keyof typeof PAGE_IMAGES;
