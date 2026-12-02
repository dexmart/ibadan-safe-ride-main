// Real Safety Plus cars, background removed and cleaned up (src/assets/clean).
import pradoBlack from "@/assets/clean/car-prado-black.jpg";
import pradoFront from "@/assets/clean/car-prado-front.jpg";
import pradoSide from "@/assets/clean/car-prado-side.jpg";
import camry from "@/assets/clean/car-camry.jpg";
import corolla from "@/assets/clean/car-corolla.jpg";
import bus from "@/assets/clean/car-bus.jpg";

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
