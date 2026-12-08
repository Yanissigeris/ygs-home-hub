import PageMeta from "@/components/PageMeta";
import HeroSection from "@/components/HeroSection";
import CTASection from "@/components/CTASection";
import ContentBlock from "@/components/ContentBlock";
import SectionHeading from "@/components/SectionHeading";
import CardGrid from "@/components/CardGrid";
import FAQSection from "@/components/FAQSection";
import RelatedPages from "@/components/RelatedPages";
import InlineCTA from "@/components/InlineCTA";
import GuideInlineCTA from "@/components/GuideInlineCTA";
import StickyGuideBanner from "@/components/StickyGuideBanner";
import { Home, Users, MapPin, Coffee } from "lucide-react";
import heroImg from "@/assets/plateau-aylmer-lifestyle.webp";

const highlights = [
  { icon: MapPin, title: "Gatineau Park", text: "Trails close by, for hiking in summer and cross-country skiing in winter." },
  { icon: Home, title: "Established neighbourhoods", text: "Tree-lined streets, character homes and a tight-knit community." },
  { icon: Coffee, title: "Village life", text: "Restaurants, cafés, boutiques and a local market, all within walking distance." },
  { icon: Users, title: "Bilingual community", text: "French and English schools, community activities and local services." },
];

const faq = [
  { q: "Is Aylmer bilingual?", a: "Yes, French and English schools, bilingual services and a mixed community." },
  { q: "What is there to do in Aylmer?", a: "Gatineau Park is close by. Aylmer also has a farmers market, and Old Aylmer offers local restaurants." },
  { q: "Is Aylmer well-served by transit?", a: "Access via the Champlain Bridge, public transit and cycling paths to Ottawa." },
];

const related = [
  { title: "Buy in Aylmer", text: "Neighbourhood guide: prices, buyer profiles and why Aylmer.", href: "/en/aylmer/" },
  { title: "All neighbourhoods", text: "Compare Gatineau neighbourhoods.", href: "/en/neighborhoods/" },
  { title: "Relocation Guide", text: "Moving to Gatineau from Ottawa or Montréal.", href: "/en/relocation-guide/" },
  { title: "Buyer Consultation", text: "Clarify your criteria and options.", href: "/en/buyer-consultation/" },
];

const LivingAylmerPageEn = () => (
  <>
    <PageMeta title="Living in Aylmer | Lifestyle Guide" description="Everything about life in Aylmer: restaurants, schools, parks, community and quality of life. Your guide to settling in Aylmer." ogImage="https://yanisgauthier.com/og/og-aylmer.jpg" />
    <HeroSection overline="Living in Aylmer · Gatineau" title="Living in Aylmer: the guide" subtitle="The Aylmer lifestyle: nature, village life, community and Ottawa access. Everything you need to know before settling in." primaryCta={{ label: "Book a consultation", href: "/en/buyer-consultation/" }} secondaryCta={{ label: "See the neighbourhood", href: "/en/aylmer/" }} heroBgImage={heroImg} />
    <CardGrid overline="Lifestyle" title="What sets Aylmer apart" items={highlights} />
    <ContentBlock narrow>
      <SectionHeading title="Day-to-day life in Aylmer" />
      <p className="prose-body mt-5">Aylmer keeps a small-town feel while being part of a large metropolitan region. Gatineau Park is close by, and there are both French and English schools. From Old Aylmer, downtown Ottawa is about 14 km away via the Champlain Bridge.</p>
    </ContentBlock>
    <InlineCTA text="Thinking about settling in Aylmer? Book a free consultation." buttonLabel="Book a consultation →" href="/en/buyer-consultation/" />
    <FAQSection title="Questions about living in Aylmer" items={faq} />
    <RelatedPages overline="Also worth reading" title="Also read" pages={related} background="alt" />
    <GuideInlineCTA tone="light" lang="en" guideType="buyer_guide" headline="Free Buyer Guide: settling in Aylmer" text="Everything to buy in Aylmer, process, budget and tips sent to your email." ctaLabel="Get the Buyer Guide" />
    <CTASection dark title="Ready to discover Aylmer?" text="Let's talk about your criteria. I'll show you the options in the area that fit your needs." buttons={[{ label: "Book a consultation", href: "/en/buyer-consultation/" }, { label: "See the neighbourhood", href: "/en/aylmer/", variant: "outline" }]} trustLine="I give you the options, you decide with full clarity." />
    <StickyGuideBanner lang="en" guideType="buyer_guide" label="Free Buyer Guide, get it by email" />
  </>
);

export default LivingAylmerPageEn;
