import { type ReactNode } from "react";
import { Link } from "react-router-dom";
import ContentBlock from "@/components/ContentBlock";
import yanisPortrait from "@/assets/yanis-portrait-nobg-sm.webp";

type Lang = "fr" | "en";

const linkClass =
  "underline decoration-border underline-offset-4 transition-colors hover:text-primary hover:decoration-primary";

const A = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className={linkClass}>
    {children}
  </Link>
);

type Item = { q: string; a: ReactNode };

/**
 * Avis de Yanis sur le choix d'un quartier, par profil d'acheteur.
 * Texte tiré de ses réponses du 2 déc. 2026 : ne pas ajouter de quartier,
 * d'adjectif ou de conclusion qu'il n'a pas donnés.
 */
const CONTENT: Record<
  Lang,
  { title: string; credentials: string; portraitAlt: string; dated: string; items: Item[] }
> = {
  fr: {
    title: "Quel quartier choisir à Gatineau? Mon avis de courtier",
    credentials: "Courtier immobilier · Hall of Fame RE/MAX · 300+ transactions",
    portraitAlt: "Yanis Gauthier-Sigeris, courtier immobilier",
    dated: "Avis de décembre 2026",
    items: [
      {
        q: "Quel quartier de Gatineau pour une famille?",
        a: (
          <>
            Avec des enfants, je conseille toujours un quartier familial et tranquille, sans gros commerces. Je regarde s'il est près des écoles et des services, et si on peut y trouver une garderie. À <A to="/aylmer/">Aylmer</A>, je pense à Wychwood, Rivermead, Parc Champlain, Jardins Lavigne et Lakeview. Dans le secteur Gatineau, <A to="/cote-dazur-gatineau/">Côte-d'Azur</A> et Mont-Luc sont super, et Técumseh est très bien. Du côté de Hull, il y a le <A to="/plateau/">Plateau</A> et les Hautes-Plaines.
          </>
        ),
      },
      {
        q: "Où trouver un quartier tranquille à Gatineau?",
        a: (
          <>
            Pour du calme sans laisser les services de côté, je conseillerais le nord de l'autoroute 50 et Aylmer Nord. Les terrains y sont grands et on se sent un peu à la campagne. Et vous restez à quelques minutes du centre-ville de Gatineau ou d'Aylmer.
          </>
        ),
      },
      {
        q: "Quel quartier choisir dans l'est de Gatineau?",
        a: (
          <>
            Dans l'est, je suggère de comparer Cheval-Blanc avec <A to="/buckingham-masson-angers/">Buckingham</A> et <A to="/masson-angers/">Masson-Angers</A>. Cheval-Blanc, c'est la proximité du centre-ville de Gatineau. Buckingham est une petite communauté tranquille, avec de belles maisons de campagne et un certain charme. À Masson-Angers, les propriétés sont un peu plus récentes, et on est plus près du centre-ville de Gatineau qu'à Buckingham.
          </>
        ),
      },
      {
        q: "Quels sont les meilleurs quartiers de Gatineau?",
        a: (
          <>
            Ceux que je trouve les meilleurs{" "}: Côte-d'Azur, Mont-Luc, Rivermead, Parc Champlain, Jardins Lavigne et le Plateau.
          </>
        ),
      },
    ],
  },
  en: {
    title: "Which Gatineau neighbourhood should you choose? My view as a broker",
    credentials: "Real Estate Broker · RE/MAX Hall of Fame · 300+ transactions",
    portraitAlt: "Yanis Gauthier-Sigeris, Real Estate Broker",
    dated: "View as of December 2026",
    items: [
      {
        q: "Which Gatineau neighbourhood is best for a family?",
        a: (
          <>
            With children, I always recommend a quiet, family neighbourhood with no big commercial strips. I check that it is close to schools and services, and that you can find a daycare there. In <A to="/en/aylmer/">Aylmer</A>, I think of Wychwood, Rivermead, Parc Champlain, Jardins Lavigne and Lakeview. <A to="/en/cote-dazur/">Côte-d'Azur</A> and Mont-Luc are great in the Gatineau sector, and Técumseh is very good. On the Hull side, there is the <A to="/en/plateau/">Plateau</A> and Hautes-Plaines.
          </>
        ),
      },
      {
        q: "Where can you find a quiet neighbourhood in Gatineau?",
        a: (
          <>
            For quiet without giving up services, I would suggest north of Highway 50 and Aylmer North. The lots are large and it feels a bit like the country. And you stay a few minutes from downtown Gatineau or Aylmer.
          </>
        ),
      },
      {
        q: "Which neighbourhood should you choose in the east end of Gatineau?",
        a: (
          <>
            In the east, I suggest comparing Cheval-Blanc with <A to="/en/buckingham/">Buckingham</A> and <A to="/en/masson-angers/">Masson-Angers</A>. Cheval-Blanc is about being close to downtown Gatineau. Buckingham is a small, quiet community, with lovely country homes and a certain charm. Masson-Angers has slightly newer properties, and you are closer to downtown Gatineau than in Buckingham.
          </>
        ),
      },
      {
        q: "What are the best neighbourhoods in Gatineau?",
        a: (
          <>
            The ones I find the best: Côte-d'Azur, Mont-Luc, Rivermead, Parc Champlain, Jardins Lavigne and the Plateau.
          </>
        ),
      },
    ],
  },
};

const SectorAdvice = ({ lang = "fr" }: { lang?: Lang }) => {
  const t = CONTENT[lang];
  return (
    <ContentBlock split>
      <div>
        <h2>{t.title}</h2>
        <div className="mt-6 flex items-center gap-4">
          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-[var(--cream)]">
            <img
              src={yanisPortrait}
              alt={t.portraitAlt}
              width={56}
              height={56}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <div className="text-base font-medium text-foreground">Yanis Gauthier-Sigeris</div>
            <div className="text-sm text-muted-foreground">{t.credentials}</div>
            <div className="text-sm text-muted-foreground">{t.dated}</div>
          </div>
        </div>
      </div>
      {t.items.map((item, i) => (
        <div key={item.q} className={i > 0 ? "border-t border-border pt-7" : undefined}>
          <h3 className="text-[1.25rem] font-semibold leading-snug text-foreground">{item.q}</h3>
          <p className="prose-body mt-3">{item.a}</p>
        </div>
      ))}
    </ContentBlock>
  );
};

export default SectorAdvice;
