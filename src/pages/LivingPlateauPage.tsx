import PageMeta from "@/components/PageMeta";
import GuideInlineCTA from "@/components/GuideInlineCTA";
import StickyGuideBanner from "@/components/StickyGuideBanner";
import HeroSection from "@/components/HeroSection";
import CTASection from "@/components/CTASection";
import ContentBlock from "@/components/ContentBlock";
import SectionHeading from "@/components/SectionHeading";
import CardGrid from "@/components/CardGrid";
import FAQSection from "@/components/FAQSection";
import RelatedPages from "@/components/RelatedPages";
import InlineCTA from "@/components/InlineCTA";
import { Home, Users, MapPin, TreePine } from "lucide-react";
import heroImg from "@/assets/hero-living-plateau.webp";

const highlights = [
  { icon: MapPin, title: "Un quartier récent", text: "Développé surtout depuis la fin des années 1990, avec des parcs dans les rues résidentielles." },
  { icon: Home, title: "Maisons, maisons de ville et condos", text: "Surtout des maisons unifamiliales récentes, avec aussi des maisons de ville et des condos." },
  { icon: TreePine, title: "Nature et plein air", text: "Proximité du parc de la Gatineau, sentiers et espaces verts." },
  { icon: Users, title: "Pour les familles", text: "Trois écoles primaires dans le quartier et une école secondaire sur le boulevard du Plateau." },
];

const faq = [
  { q: "Le Plateau est-il loin d'Ottawa?", a: "Le Plateau est à l'ouest du centre-ville de Hull. On rejoint Ottawa par le boulevard des Allumettières et les ponts, et le temps de trajet varie selon l'heure et la destination." },
  { q: "Quelles écoles trouve-t-on dans le Plateau?", a: "Le quartier compte trois écoles primaires du CSSPO (École du Plateau, École des Deux-Ruisseaux et École du Grand-Héron) et l'École secondaire de la Cité, sur le boulevard du Plateau. L'école attribuée dépend de l'adresse : vérifiez auprès du CSSPO." },
  { q: "Le Plateau est-il un quartier récent?", a: "Oui. Le quartier s'est développé surtout depuis la fin des années 1990 : le boulevard du Plateau a été officialisé en 1997. On y trouve donc surtout des constructions récentes." },
];

const related = [
  { title: "Acheter ou vendre dans le Plateau", text: "Mon travail de courtier dans le quartier.", href: "/plateau/" },
  { title: "Aylmer, Hull ou Plateau?", text: "Comparatif des trois secteurs.", href: "/blogue/aylmer-hull-plateau-quel-quartier-choisir/" },
  { title: "Tous les quartiers", text: "Comparez les secteurs de Gatineau.", href: "/quartiers-a-considerer-a-gatineau/" },
  { title: "Premier achat", text: "Budget, processus et conseils pour premiers acheteurs.", href: "/premier-achat-gatineau/" },
  { title: "Consultation acheteur", text: "Clarifiez vos critères et vos options.", href: "/consultation-acheteur/" },
];

const LivingPlateauPage = () => (
   <>
    <PageMeta title="Vivre dans le Plateau · Gatineau · Mode de vie" description="Tout sur la vie dans le Plateau à Gatineau: familles, parcs, maisons récentes, écoles et qualité de vie. Guide pour s'installer au Plateau." ogImage="https://yanisgauthier.com/og/og-neighborhoods.jpg" />
    <HeroSection
      overline="Vivre dans le Plateau · Gatineau"
      title="Vivre dans le Plateau : le guide"
      subtitle="Le quotidien dans le Plateau, à Gatineau : maisons récentes, écoles, parcs et le parc de la Gatineau à proximité."
      primaryCta={{ label: "Réserver une consultation", href: "/consultation-acheteur/" }}
      secondaryCta={{ label: "Voir le quartier", href: "/plateau/" }}
      heroBgImage={heroImg}
    />

    <CardGrid
      overline="Mode de vie"
      title="Ce qui distingue le Plateau"
      items={highlights}
    />

    <ContentBlock narrow>
      <SectionHeading title="Vivre dans le Plateau avec des enfants" />
      <p className="prose-body mt-5">
        Le quartier compte trois écoles primaires du CSSPO et touche au parc de la Gatineau. Comme le quartier s'est développé surtout depuis la fin des années 1990, une famille y trouve surtout des propriétés récentes, avec moins de rénovations majeures à prévoir qu'ailleurs.
      </p>
    </ContentBlock>

    <InlineCTA
      text="Vous êtes propriétaire dans le Plateau? Découvrez combien vaut votre propriété."
      buttonLabel="Évaluation gratuite →"
      href="/evaluation-gratuite-gatineau/"
    />

    <FAQSection title="Questions sur la vie dans le Plateau" items={faq} />

    <RelatedPages
      title="À lire aussi"
      pages={related}
      background="alt"
    />

    <GuideInlineCTA tone="light"
      guideType="buyer_guide"
      headline="Guide acheteur gratuit : s'installer dans le Plateau"
      text="Tout pour acheter dans le Plateau, processus, budget et conseils envoyés par courriel."
      ctaLabel="Recevoir le guide acheteur"
    />

    <CTASection
      dark
      title="Prêt à découvrir le Plateau?"
      text="Parlons de vos critères. Je vous montre les options du secteur qui vous conviennent."
      buttons={[
        { label: "Réserver une consultation", href: "/consultation-acheteur/" },
        { label: "Voir le quartier", href: "/plateau/", variant: "outline" },
      ]}
      trustLine="Je vous donne les options, vous décidez."
    />
  
    <StickyGuideBanner guideType="buyer_guide" label="Guide acheteur gratuit, recevez-le par courriel" />
  </>
);

export default LivingPlateauPage;
