import pradoBlack from "@/assets/fleet-prado-black.png";
import pradoBlue from "@/assets/fleet-prado-blue.png";
import pradoSide from "@/assets/fleet-prado-side.png";
import camry from "@/assets/fleet-camry.png";
import corolla from "@/assets/fleet-corolla.png";
import bus from "@/assets/fleet-bus.png";
import interior from "@/assets/fleet-interior.png";

// Images that landing pages and blog posts can pick by key.
export const PAGE_IMAGES = {
  "prado-black": pradoBlack,
  "prado-blue": pradoBlue,
  "prado-side": pradoSide,
  camry,
  corolla,
  bus,
  interior,
} as const;

export type PageImageKey = keyof typeof PAGE_IMAGES;
