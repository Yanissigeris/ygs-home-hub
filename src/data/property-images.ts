// Responsive image sources for property cards.
// vite-imagetools generates 400 / 640 / 900-wide AVIF + WebP variants at build,
// returning a <picture>-shaped object with srcsets for each format.

import p26501194 from "@/assets/property-26501194.webp?w=400;440;560;640;760;900&format=avif;webp&as=picture";
import p28743871 from "@/assets/property-28743871.webp?w=400;440;560;640;760;900&format=avif;webp&as=picture";
import p15163372 from "@/assets/property-15163372.webp?w=400;440;560;640;760;900&format=avif;webp&as=picture";
import p17113358 from "@/assets/property-17113358.webp?w=400;440;560;640;760;900&format=avif;webp&as=picture";
// 11366995 : ajout du palier 500 pour que mobile (~452 CSS px @2×) pioche ~500w au lieu de 900w
import p11366995 from "@/assets/property-11366995.webp?w=400;440;500;560;640;760;900&format=avif;webp&as=picture";
// Fiches précédemment servies en .webp brut hors pipeline — passage <picture>
// AVIF + WebP avec mêmes paliers que les autres cartes.
import p21600052 from "@/assets/property-21600052.webp?w=400;440;560;640;760;900&format=avif;webp&as=picture";
import p19326119 from "@/assets/property-19326119.webp?w=400;440;560;640;760;900&format=avif;webp&as=picture";
import p16828271 from "@/assets/property-16828271.webp?w=400;440;560;640;760;900&format=avif;webp&as=picture";
import p22872864 from "@/assets/property-22872864.webp?w=400;440;560;640;760;900&format=avif;webp&as=picture";
import p18249217 from "@/assets/property-18249217.webp?w=400;440;560;640;760;900&format=avif;webp&as=picture";
// Photo source 640×480 (terrain) — paliers limités à la résolution native.
import p15159365 from "@/assets/property-15159365.webp?w=400;440;560;640&format=avif;webp&as=picture";
import p22864394 from "@/assets/property-22864394.webp?w=400;440;560;640;760;900&format=avif;webp&as=picture";
import p14821222 from "@/assets/property-14821222.webp?w=400;440;560;640;760;900&format=avif;webp&as=picture";
import p18600312 from "@/assets/property-18600312.webp?w=400;440;560;640;760;900&format=avif;webp&as=picture";
import p12304022 from "@/assets/property-12304022.webp?w=400;440;560;640;760;900&format=avif;webp&as=picture";
import p23538045 from "@/assets/property-23538045.webp?w=400;440;560;640;760;900&format=avif;webp&as=picture";
import p27781728 from "@/assets/property-27781728.webp?w=400;440;560;640;760;900&format=avif;webp&as=picture";
import p26634717 from "@/assets/property-26634717.webp?w=400;440;560;640;760;900&format=avif;webp&as=picture";
import p18774256 from "@/assets/property-18774256.webp?w=400;440;560;640;760;900&format=avif;webp&as=picture";

interface PictureImport {
  sources: { avif?: string; webp?: string };
  img: { src: string; w: number; h: number };
}

export interface PropertyImageSet {
  avifSrcSet: string;
  webpSrcSet: string;
  fallback: string;
}

const toSet = (p: PictureImport): PropertyImageSet => ({
  avifSrcSet: p.sources.avif ?? "",
  webpSrcSet: p.sources.webp ?? "",
  fallback: p.img.src,
});

export const propertyImages: Record<string, PropertyImageSet> = {
  "18774256": toSet(p18774256 as PictureImport),
  "26634717": toSet(p26634717 as PictureImport),
  "27781728": toSet(p27781728 as PictureImport),
  "23538045": toSet(p23538045 as PictureImport),
  "26501194": toSet(p26501194 as PictureImport),
  "28743871": toSet(p28743871 as PictureImport),
  "15163372": toSet(p15163372 as PictureImport),
  "17113358": toSet(p17113358 as PictureImport),
  "11366995": toSet(p11366995 as PictureImport),
  "21600052": toSet(p21600052 as PictureImport),
  "19326119": toSet(p19326119 as PictureImport),
  "16828271": toSet(p16828271 as PictureImport),
  "21358006": toSet(p22872864 as PictureImport),
  "18249217": toSet(p18249217 as PictureImport),
  "15191323": toSet(p22864394 as PictureImport),
  "14821222": toSet(p14821222 as PictureImport),
  "18600312": toSet(p18600312 as PictureImport),
  "12304022": toSet(p12304022 as PictureImport),
  "15159365": toSet(p15159365 as PictureImport),
};
