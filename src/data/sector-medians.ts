/**
 * Prix médian des unifamiliales par secteur, région métropolitaine de Gatineau.
 * Source : APCIQ (QPAREB), baromètre résidentiel par le système Centris,
 * tableau « Prix médian des unifamiliales » par secteur, lu dans le PDF
 * https://com.apciq.ca/sam/pdf/bar/2026/202603-bar-gatineau.pdf
 * (version anglaise : 202603-bar-gatineau_an.pdf). Vérifié le 2 déc. 2026.
 *
 * `change` est la variation sur un an imprimée par l'APCIQ, en points de %.
 *
 * Chaque trimestre : remplacer les cinq lignes et SECTOR_MEDIANS_PERIOD.
 * Les mêmes chiffres sont repris dans la FAQ de NeighborhoodsOverviewPage
 * et de NeighborhoodsPageEn : les mettre à jour en même temps.
 */

export const SECTOR_MEDIANS_PERIOD = { quarter: 3, year: 2026 } as const;

export type SectorMedian = {
  id: "aylmer" | "peripherie" | "hull" | "gatineau" | "buckingham";
  median: number;
  change: number;
};

/** Du prix médian le plus élevé au plus bas. */
export const SECTOR_MEDIANS: SectorMedian[] = [
  { id: "aylmer", median: 530000, change: -5 },
  { id: "peripherie", median: 530000, change: -1 },
  { id: "hull", median: 475000, change: -5 },
  { id: "gatineau", median: 464900, change: -2 },
  { id: "buckingham", median: 395000, change: 0 },
];
