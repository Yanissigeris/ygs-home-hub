import { Fragment } from "react";
import { Link } from "react-router-dom";
import ContentBlock from "@/components/ContentBlock";
import SectionHeading from "@/components/SectionHeading";
import { SECTOR_MEDIANS, type SectorMedian } from "@/data/sector-medians";

type Lang = "fr" | "en";
type SectorLink = { label: string; href: string };
type SectorCopy = {
  name: string;
  href?: string;
  /** Texte avant les liens de la deuxième ligne. */
  notePrefix?: string;
  noteLinks?: SectorLink[];
  noteSuffix?: string;
};

const NBSP = " ";

const formatPrice = (n: number, lang: Lang) =>
  lang === "fr"
    ? `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP)}${NBSP}$`
    : `$${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;

const formatChange = (n: number, lang: Lang) => {
  const sign = n < 0 ? "−" : n > 0 ? "+" : "";
  const value = Math.abs(n);
  return lang === "fr" ? `${sign}${value}${NBSP}%` : `${sign}${value}%`;
};

const COPY: Record<
  Lang,
  {
    title: string;
    intro: string;
    caption: string;
    colSector: string;
    colMedian: string;
    colChange: string;
    source: string;
    closing: string;
    sectors: Record<SectorMedian["id"], SectorCopy>;
  }
> = {
  fr: {
    title: "Prix médian d'une maison à Gatineau, secteur par secteur",
    intro: `Au 3e trimestre 2026, le prix médian d'une unifamiliale allait de 395${NBSP}000${NBSP}$ dans le secteur Buckingham/Masson-Angers à 530${NBSP}000${NBSP}$ à Aylmer, selon l'APCIQ. L'écart est de 135${NBSP}000${NBSP}$.`,
    caption: "Prix médian des unifamiliales par secteur, 3e trimestre 2026",
    colSector: "Secteur",
    colMedian: "Prix médian",
    colChange: "Sur un an",
    source: `Source${NBSP}: APCIQ par le système Centris, baromètre du 3e trimestre 2026, maisons unifamiliales. La variation compare avec le 3e trimestre 2025. Le Plateau n'a pas de statistique distincte${NBSP}: il se partage entre les secteurs Hull et Aylmer.`,
    closing:
      "Une médiane donne un ordre de grandeur. Le prix d'une propriété se décide avec les ventes comparables de sa rue.",
    sectors: {
      aylmer: {
        name: "Aylmer",
        href: "/aylmer/",
        notePrefix: "Avec le côté ouest du ",
        noteLinks: [{ label: "Plateau", href: "/plateau/" }],
      },
      peripherie: {
        name: "Périphérie",
        noteLinks: [
          { label: "Chelsea", href: "/chelsea/" },
          { label: "Cantley", href: "/cantley/" },
          { label: "Val-des-Monts", href: "/val-des-monts/" },
          { label: "Pontiac", href: "/pontiac/" },
        ],
        noteSuffix: " et d'autres municipalités",
      },
      hull: {
        name: "Hull",
        href: "/hull/",
        notePrefix: "Comprend le côté est du ",
        noteLinks: [{ label: "Plateau", href: "/plateau/" }],
      },
      gatineau: {
        name: "Gatineau",
        href: "/gatineau/",
        notePrefix: "Dont ",
        noteLinks: [
          { label: "Limbour", href: "/limbour/" },
          { label: "Côte-d'Azur", href: "/cote-dazur-gatineau/" },
        ],
      },
      buckingham: {
        name: "Buckingham et Masson-Angers",
        href: "/buckingham-masson-angers/",
      },
    },
  },
  en: {
    title: "Median house price in Gatineau, sector by sector",
    intro:
      "In Q3 2026, the median single-family price ranged from $395,000 in the Buckingham/Masson-Angers sector to $530,000 in Aylmer, according to QPAREB. That is a $135,000 gap.",
    caption: "Median single-family price by sector, Q3 2026",
    colSector: "Sector",
    colMedian: "Median price",
    colChange: "Year over year",
    source:
      "Source: QPAREB by the Centris system, Q3 2026 barometer, single-family homes. Changes are measured against Q3 2025. The Plateau has no separate figure: it is split between the Hull and Aylmer sectors.",
    closing:
      "A median gives an order of magnitude. The price of a property is set by the comparable sales on its street.",
    sectors: {
      aylmer: {
        name: "Aylmer",
        href: "/en/aylmer/",
        notePrefix: "With the west side of the ",
        noteLinks: [{ label: "Plateau", href: "/en/plateau/" }],
      },
      peripherie: {
        name: "Outskirts",
        noteLinks: [
          { label: "Chelsea", href: "/en/chelsea/" },
          { label: "Cantley", href: "/en/cantley/" },
          { label: "Val-des-Monts", href: "/en/val-des-monts/" },
          { label: "Pontiac", href: "/en/pontiac/" },
        ],
        noteSuffix: " and other municipalities",
      },
      hull: {
        name: "Hull",
        href: "/en/hull/",
        notePrefix: "Includes the east side of the ",
        noteLinks: [{ label: "Plateau", href: "/en/plateau/" }],
      },
      gatineau: {
        name: "Gatineau",
        href: "/en/gatineau/",
        notePrefix: "Home to ",
        noteLinks: [
          { label: "Limbour", href: "/en/limbour/" },
          { label: "Côte-d'Azur", href: "/en/cote-dazur/" },
        ],
      },
      buckingham: {
        name: "Buckingham and Masson-Angers",
        href: "/en/buckingham/",
      },
    },
  },
};

const linkClass =
  "underline decoration-border underline-offset-4 transition-colors hover:text-primary hover:decoration-primary";

/**
 * Tableau comparatif des prix médians par secteur (APCIQ).
 * Les chiffres viennent de src/data/sector-medians.ts.
 */
const SectorPriceTable = ({ lang = "fr" }: { lang?: Lang }) => {
  const t = COPY[lang];
  const joiner = lang === "fr" ? " et " : " and ";
  return (
    <ContentBlock background="alt">
      <div className="max-w-[44rem]">
        <SectionHeading title={t.title} />
        <p className="prose-body mt-5">{t.intro}</p>
      </div>
      <div className="mt-8 max-w-[52rem] overflow-hidden rounded-2xl border border-border bg-white">
        <table className="w-full text-left">
          <caption className="sr-only">{t.caption}</caption>
          <thead className="text-sm text-muted-foreground">
            <tr className="border-b border-border">
              <th scope="col" className="px-4 py-3 font-medium sm:px-6">{t.colSector}</th>
              <th scope="col" className="px-4 py-3 text-right font-medium sm:px-6">{t.colMedian}</th>
              <th scope="col" className="py-3 pl-1 pr-4 text-right font-medium sm:px-6">{t.colChange}</th>
            </tr>
          </thead>
          <tbody>
            {SECTOR_MEDIANS.map((row) => {
              const s = t.sectors[row.id];
              const links = s.noteLinks ?? [];
              return (
                <tr key={row.id} className="border-b border-border align-top last:border-0">
                  <th scope="row" className="px-4 py-4 font-normal sm:px-6">
                    {s.href ? (
                      <Link to={s.href} className={`font-semibold text-foreground ${linkClass}`}>
                        {s.name}
                      </Link>
                    ) : (
                      <span className="font-semibold text-foreground">{s.name}</span>
                    )}
                    {(s.notePrefix || links.length > 0) && (
                      <span className="mt-1 block text-sm text-muted-foreground">
                        {s.notePrefix}
                        {links.map((l, i) => (
                          <Fragment key={l.href}>
                            {i > 0 && (links.length === 2 ? joiner : ", ")}
                            <Link to={l.href} className={linkClass}>{l.label}</Link>
                          </Fragment>
                        ))}
                        {s.noteSuffix}
                      </span>
                    )}
                  </th>
                  <td className="whitespace-nowrap px-4 py-4 text-right text-[1.0625rem] font-semibold tabular-nums text-foreground sm:px-6">
                    {formatPrice(row.median, lang)}
                  </td>
                  <td className="whitespace-nowrap py-4 pl-1 pr-4 text-right tabular-nums text-muted-foreground sm:px-6">
                    {formatChange(row.change, lang)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-4 max-w-[52rem] text-sm text-muted-foreground">{t.source}</p>
      <p className="prose-body mt-5 max-w-[44rem]">{t.closing}</p>
    </ContentBlock>
  );
};

export default SectorPriceTable;
