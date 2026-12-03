import PageMeta from "@/components/PageMeta";
import GuideInlineCTA from "@/components/GuideInlineCTA";
import StickyGuideBanner from "@/components/StickyGuideBanner";
import HeroSection from "@/components/HeroSection";
import CTASection from "@/components/CTASection";
import ContentBlock from "@/components/ContentBlock";
import SectionHeading from "@/components/SectionHeading";
import SectorLinks from "@/components/SectorLinks";
import LinkedCardGrid from "@/components/LinkedCardGrid";
import FAQSection from "@/components/FAQSection";
import SectorPriceTable from "@/components/SectorPriceTable";
import SectorAdvice from "@/components/SectorAdvice";
import { Clock, Award, Shield, Home, MapPin, Coffee } from "lucide-react";
import heroImg from "@/assets/hero-neighborhoods.webp";


const sectors = [
  { name: "Aylmer", href: "/aylmer/", detail: "Quartiers établis, qualité de vie" },
  { name: "Hull", href: "/hull/", detail: "Urbain, culture, proximité centre-ville Ottawa" },
  { name: "Plateau", href: "/plateau/", detail: "Familles, développements récents, parcs" },
  { name: "Gatineau (centre)", href: "/gatineau/", detail: "Résidentiel, services, banlieue accessible" },
  { name: "Chelsea", href: "/chelsea/", detail: "Village, parc de la Gatineau" },
  { name: "Cantley", href: "/cantley/", detail: "Collines, grands terrains, vie rurale" },
  { name: "Val-des-Monts", href: "/val-des-monts/", detail: "Lacs, chalets, nature sauvage" },
  { name: "Buckingham", href: "/buckingham-masson-angers/", detail: "Rivière, prix accessibles, nature" },
  { name: "Masson-Angers", href: "/masson-angers/", detail: "Constructions neuves, familles, en croissance" },
  { name: "Pontiac", href: "/pontiac/", detail: "Grands espaces, rivière, vie rurale" },
  { name: "Côte-d'Azur", href: "/cote-dazur-gatineau/", detail: "Résidentiel établi, bungalows, abordable" },
  { name: "Limbour", href: "/limbour/", detail: "Familial, parcs, banlieue moderne" },
];

const lifestyleGuides = [
  { icon: MapPin, title: "Vivre à Aylmer", text: "Lac, nature, communauté et accès à Ottawa.", cta: "Lire le guide", href: "/vivre-a-aylmer/" },
  { icon: Home, title: "Vivre à Hull", text: "Culture, restaurants et proximité Ottawa.", cta: "Lire le guide", href: "/vivre-a-hull/" },
  { icon: Coffee, title: "Vivre dans le Plateau", text: "Familles, développements récents et nature.", cta: "Lire le guide", href: "/vivre-dans-le-plateau/" },
];

const faq = [
  { q: "Quel est le meilleur quartier de Gatineau?", a: "Ça dépend de votre profil : familles avec enfants d'âge scolaire, investisseurs en plex, premiers acheteurs, retraités qui rationalisent. Aylmer et le Plateau sont familiaux. Hull convient aux professionnels urbains, tandis que Chelsea et Cantley plaisent aux amateurs de nature. Buckingham et Masson-Angers ont le prix médian unifamilial le plus bas des secteurs de la ville (APCIQ, 3e trimestre 2026). Contactez-moi pour une recommandation personnalisée." },
  { q: "Les prix varient-ils beaucoup d'un secteur à l'autre?", a: "Oui. Au 3e trimestre 2026, le prix médian d'une unifamiliale était de 395 000 $ dans le secteur Buckingham/Masson-Angers et de 464 900 $ dans le secteur Gatineau. Il atteignait 475 000 $ à Hull et 530 000 $ à Aylmer (APCIQ, données Centris). Dans la périphérie (Cantley, Chelsea, Pontiac, Val-des-Monts et d'autres municipalités), il était de 530 000 $. Le Plateau n'a pas de statistique distincte : il se partage entre les secteurs Hull et Aylmer. Cantley, Chelsea et Val-des-Monts échangent l'accès urbain contre l'espace et la nature." },
  { q: "Comment choisir entre Aylmer et le Plateau?", a: "Aylmer offre des quartiers plus établis, avec des écoles francophones et anglophones. Le Plateau offre des constructions plus récentes, des parcs et un accès au boulevard des Allumettières. Tout dépend de vos priorités." },
  { q: "Quels secteurs conviennent aux familles?", a: "Avec des enfants, je conseille un quartier familial et tranquille, près des écoles et des services. À Aylmer, je pense à Wychwood, Rivermead, Parc Champlain, Jardins Lavigne et Lakeview. Dans le secteur Gatineau, il y a Côte-d'Azur et Mont-Luc, et aussi Técumseh. Du côté de Hull, je regarde le Plateau et les Hautes-Plaines. L'admissibilité aux commissions scolaires (anglophone vs francophone) peut aussi influencer la décision." },
  { q: "Quels secteurs sont les meilleurs pour les acheteurs d'Ottawa?", a: "Hull, Aylmer, le Plateau et Côte-d'Azur sont souvent choisis par les acheteurs d'Ottawa, pour l'accès aux ponts et les services bilingues. Chacun a un point de prix et une ambiance très distincts." },
  { q: "Où chercher un plex ou un immeuble à revenus?", a: "Hull, Gatineau-centre et certaines portions d'Aylmer concentrent la plupart des plex. La demande locative a baissé depuis la COVID, alors chaque immeuble se juge sur ses baux en place, je fais les chiffres avant que vous ne déposiez une offre." },
  { q: "Combien de temps prend la vente d'une bonne inscription?", a: "Cela varie selon le secteur et le segment. Les maisons prêtes à habiter à Aylmer, au Plateau ou à Chelsea se vendent souvent vite lorsqu'elles sont bien positionnées. Une propriété plus ancienne ou plus chère peut prendre plus de temps. Avec des alertes acheteur, vous voyez les nouvelles inscriptions dès leur arrivée." },
];

const NeighborhoodsOverviewPage = () => (
   <>
    <PageMeta title="Quartiers de Gatineau | Comparatif des secteurs" description="Comparez les quartiers de Gatineau et de l'Outaouais : Aylmer, Hull, Plateau, Buckingham et Gatineau-centre. Prix, ambiance, écoles et profil de chaque secteur." ogImage="https://yanisgauthier.com/og/og-neighborhoods.jpg" />
    <HeroSection
      overline="Quartiers · Gatineau et Outaouais"
      title="Les quartiers à considérer en Outaouais/Gatineau"
      subtitle="Chaque secteur de l'Outaouais a sa personnalité : familial, urbain, nature ou investissement. Comparez les quartiers pour trouver celui qui vous correspond."
      primaryCta={{ label: "Réserver une consultation", href: "/consultation-acheteur/" }}
      secondaryCta={{ label: "Évaluation gratuite", href: "/evaluation-gratuite-gatineau/" }}
      trustLine="Expertise locale."
      heroBgImage={heroImg}
    />
<SectorLinks
      overline="Explorer les secteurs"
      title="Les quartiers en Outaouais"
      sectors={sectors}
    />

    <SectorPriceTable lang="fr" />

    <SectorAdvice lang="fr" />

    <ContentBlock narrow>
      <SectionHeading overline="Choisir un secteur" title="Chaque quartier a son caractère" />
      <p className="prose-body mt-5" style={{ lineHeight: 1.85 }}>
        Le bon secteur dépend de votre budget, de votre trajet, de votre style de vie et de vos priorités familiales. L'Outaouais compte une douzaine de micromarchés, chacun avec son plafond de prix, son bassin scolaire, ses options de transport et son rythme de revente. Une maison qui a l'air d'être au même prix à Buckingham qu'à Aylmer se comporte rarement de la même manière cinq ans plus tard.
      </p>
      <p className="prose-body mt-4" style={{ lineHeight: 1.85 }}>
        Je suis courtier en Outaouais depuis 2017, et j'ai représenté des acheteurs et des vendeurs dans presque chacun des secteurs ci-dessous. Avant que vous choisissiez, je vous montre les ventes récentes de chaque secteur qui vous intéresse et ce qu'elles veulent dire pour votre budget.
      </p>
      <p className="prose-body mt-4" style={{ lineHeight: 1.85 }}>
        Parcourez les fiches ci-dessus, quartier par quartier, puis réservez une consultation. On choisira ensemble les deux ou trois secteurs adaptés à vos critères de vie plutôt que les plus connus.
      </p>
    </ContentBlock>

    <LinkedCardGrid
      overline="Mode de vie"
      title="Guides de vie par quartier"
      items={lifestyleGuides}
      columns={3}
      background="alt"
    />

    <GuideInlineCTA
      guideType="buyer_guide"
      headline="Guide acheteur gratuit : trouvez le bon secteur"
      text="Tout ce qu'il faut savoir pour acheter à Gatineau, processus, budget et quartiers."
      ctaLabel="Recevoir le guide acheteur"
    />

    <FAQSection title="Questions sur les quartiers" items={faq} />

    <CTASection
      dark
      title="Besoin d'aide pour choisir?"
      text="Parlons de vos critères, je vous recommande les secteurs qui correspondent à votre situation."
      buttons={[
        { label: "Réserver une consultation", href: "/consultation-acheteur/" },
        { label: "Évaluation gratuite", href: "/evaluation-gratuite-gatineau/", variant: "outline" },
      ]}
      trustLine="Je vous donne les options, vous décidez."
    />
  
    <StickyGuideBanner guideType="buyer_guide" label="Guide acheteur gratuit, recevez-le par courriel" />
  </>
);

export default NeighborhoodsOverviewPage;
