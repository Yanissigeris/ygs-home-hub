import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Leaf, School, ShoppingBag } from "lucide-react";
import PageMeta from "@/components/PageMeta";
import NeighborhoodJsonLd from "@/components/NeighborhoodJsonLd";
import HeroSection from "@/components/HeroSection";
import CTASection from "@/components/CTASection";
import FAQSection from "@/components/FAQSection";
import RelatedPages from "@/components/RelatedPages";
import StickyGuideBanner from "@/components/StickyGuideBanner";
import GuideInlineCTA from "@/components/GuideInlineCTA";
import heroImg from "@/assets/hero-aylmer-photo.webp";

/* ── FAQ data ── */
const faq = [
  {
    q: "How much is a home worth in Aylmer?",
    a: "In Q3 2026, the median single-family price in Aylmer was $530,000, and the median condo price $305,000 (QPAREB, Centris data). Prices then vary by sub-sector, property type and condition. Contact me for a free comparative analysis based on recent sales on your street.",
  },
  {
    q: "Is Aylmer bilingual? Can my child attend an English school?",
    a: "Aylmer is one of the most bilingual areas in Gatineau. You'll find French schools (Centre de services scolaire des Portages-de-l'Outaouais) and English schools (Western Québec School Board). Access to English public school requires a certificate of eligibility. It's a major draw for Ottawa families or federal employees who want an English-friendly environment while living in Québec.",
  },
  {
    q: "How long does it take to sell a home in Aylmer?",
    a: "The Aylmer market remains active, a well-positioned and properly priced property attracts serious buyers quickly. The timeline depends on pricing, sub-sector and presentation. Contact me for a realistic reading of your situation.",
  },
  {
    q: "Is it better to buy in Aylmer or Ottawa?",
    a: "For the same budget, Aylmer typically offers more space and a newer home. Families who want nature close by get a comparable quality of life. Property taxes differ (Québec vs Ontario), and mortgage rules are the same. The main deciding factors are usually school language and access to your workplace. I can help you compare both options based on your situation.",
  },
  {
    q: "Is Aylmer one of your main areas?",
    a: "Aylmer has been one of my primary areas for over 9 years. I know the streets, recent comparables, micro-trends by sub-sector, and what target buyers expect for each property type. That local knowledge works on both the selling and the buying side.",
  },
];

/* ── Sub-sectors ── */
const subSectors = [
  {
    title: "Old Aylmer",
    text: "The historic heart of Aylmer. Character properties, a lively Rue Principale, cafés and restaurants. A more urban, walkable lifestyle.",
    tag: "Character · Walkable",
  },
  {
    title: "North Aylmer",
    text: "A quieter area with recent developments, large yards, and access to Boulevard des Allumettières. Attracts young families seeking more space at accessible prices.",
    tag: "Space · Recent · Affordable",
  },
  {
    title: "Waterfront",
    text: "Riverfront properties on the Ottawa River, with boat access and larger lots. Niche market, with few properties for sale at any one time.",
    tag: "Prestige · Waterfront",
  },
];

/* ── Buyer checklist columns ── */
const buyerCols = [
  {
    title: "Before visiting",
    items: [
      "Get your mortgage pre-approval",
      "Define your priority area (Old Aylmer, north Aylmer, waterfront)",
      "Check proximity to your preferred schools",
      "Look at recent sales in your sub-sector before making an offer",
      "Budget for a home inspection",
    ],
  },
  {
    title: "On the market",
    items: [
      "A single-family home sold in 25 days on average in Aylmer in Q3 2026, compared with 34 for the region (QPAREB)",
      "A quick visit can make the difference",
      "Pre-offer inspection is an option to consider",
      "Get pre-approved before you visit",
    ],
  },
  {
    title: "Québec specifics",
    items: [
      "Promise to purchase (not an offer like in Ontario)",
      "Notary required for the transaction",
      "Welcome tax to plan for (transfer duties)",
      "Home inspection strongly recommended",
      "Legal warranty of quality included by default",
    ],
  },
];

/* ── Seller steps ── */
const sellerSteps = [
  { title: "Comparative market analysis", text: "Recent comparables by area, by street, by property type." },
  { title: "Fair and documented estimate", text: "No inflated numbers to win your trust, the market truth." },
  { title: "Preparation and pro photos", text: "Professional photographer included. Home staging advised when useful." },
  { title: "Targeted marketing", text: "Centris, websites, social media, broker network." },
  { title: "Offer management", text: "Response strategy, counter-offers, conditions, I guide you." },
  { title: "All the way to the notary", text: "Full support until keys are handed over." },
];

/* ── Lifestyle cards ── */
const lifestyleCards = [
  { icon: Leaf, title: "Nature at your doorstep", text: "Gatineau Park and the Ottawa River are close by, and cycling paths lead to Ottawa via the Champlain Bridge. Nature is within reach without leaving the residential streets." },
  { icon: ShoppingBag, title: "Full services", text: "Local shops, big stores (IGA, Maxi), restaurants, medical clinics, library. Old Aylmer offers local boutiques and lively terraces in summer. Everything without leaving the area." },
  { icon: School, title: "French and English schools", text: "Particularly well-served for bilingual families. French schools (Centre de services scolaire des Portages-de-l'Outaouais), English schools (Western Québec). A major asset for Ottawa families relocating." },
];


/* ── Related pages ── */
const related = [
  { title: "Hull", text: "Urban, culture, condos and plex.", href: "/en/hull/" },
  { title: "Gatineau centre", text: "Residential, services, affordable.", href: "/en/gatineau/" },
  { title: "Chelsea", text: "Artist village, Gatineau Park.", href: "/en/chelsea/" },
  { title: "Cantley", text: "Nature, countryside, families.", href: "/en/cantley/" },
];


const AylmerPageEn = () => (
  <>
    <PageMeta
      title="Real Estate Broker Aylmer Gatineau | Yanis Gauthier-Sigeris (YGS)"
      description="Yanis Gauthier-Sigeris, real estate broker specializing in Aylmer, Gatineau. Single-family homes, condos, local expertise. Free home valuation, deep local knowledge." ogImage="https://yanisgauthier.com/og/og-aylmer.jpg" />
    <NeighborhoodJsonLd
      name="Aylmer"
      description="Real estate broker in Aylmer, Gatineau. Family neighbourhoods, schools, parks and community life."
      lat={45.3945}
      lng={-75.8486}
      url="/en/aylmer/"
    />
    

    {/* ═══ HERO ═══ */}
    <HeroSection
      overline="AYLMER · GATINEAU (QUÉBEC)"
      title="Your real estate broker in Aylmer"
      subtitle="Aylmer is a bilingual sector, with parks and many newer homes. In Q3 2026, a single-family home sold there in 25 days on average (QPAREB)."
      primaryCta={{ label: "Free Home Valuation →", href: "/en/home-valuation-aylmer/" }}
      secondaryCta={{ label: "See Aylmer properties →", href: "/en/properties?area=aylmer" }}
      heroBgImage={heroImg}
      photoCredit={{ text: "Photo: Veillg1, CC BY-SA 4.0, Wikimedia Commons (cropped)", href: "https://commons.wikimedia.org/wiki/File:Gatineau_(Qu%C3%A9bec)-Marina_d%27Aylmer-Vue_du_bout_des_jet%C3%A9es_et_de_la_rivi%C3%A8re_des_Outaouais-2023-05-26.jpg" }}
    />

    {/* ═══ SECTION 1 — AREA PORTRAIT ═══ */}
    <section className="section-padding bg-[var(--cream)]">
      <div className="section-container grid gap-12 lg:grid-cols-5 lg:items-start">
        <div className="lg:col-span-3 space-y-4">
          <h2>What sets Aylmer apart in Outaouais</h2>
          <p className="prose-body mt-5">
            Aylmer is the western sector of Gatineau, bordered by the Ottawa River. It offers suburban living without moving far from Ottawa. Homes here tend to be newer than in Hull or central Gatineau, with larger yards and quiet streets.
          </p>
          <p className="prose-body">
            You'll find both French and English schools, and many mature streets close to parks. Old Aylmer has a heritage feel, with character properties and local shops in a village atmosphere.
          </p>
          <p className="prose-body">
            For buyers coming from Ottawa, Aylmer often means an immediate gain in space and quality of life for the same budget, or less. For sellers, it's a market where presentation and fair pricing make the difference between a quick sale and a property that sits.
          </p>
        </div>

        <div className="lg:col-span-2">
          <div className="rounded-lg border border-border bg-background p-6 space-y-5">
            <h3 className="font-serif text-lg font-semibold text-foreground">What is a property worth here?</h3>
            <p className="text-[0.88rem] text-muted-foreground leading-relaxed">
              Prices vary based on the exact location, property type, condition, and recent sales on your street. The only way to get a reliable number is a comparative analysis based on current real comparables.
            </p>
            <Button className="w-full" size="lg" asChild>
              <Link to="/en/home-valuation-aylmer/">Free Home Valuation →</Link>
            </Button>
            <p className="text-[0.72rem] text-muted-foreground italic text-center">
              Free · No obligation · Personalized response
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* ═══ REGARD TERRAIN : mots de Yanis, entrevue du 6 nov. 2026 ═══ */}
    <section className="section-padding bg-white">
      <div className="section-container">
        <div className="content-split">
        <h2>Aylmer's market, from the ground</h2>
          <p className="prose-body mt-5">
            On the ground, I'm seeing a more balanced market in Aylmer. There are more homes for sale, and buyers are taking their time. That leaves a bit more room to negotiate than before.
          </p>
          <p className="prose-body">
            For sellers, it means accepting the market as it is now and adjusting from the day the home is listed.
          </p>
          <p className="prose-body">
            The question I get most right now is when the market will pick up again. I can't give you a date. Too many things are at play, like interest rates, the wider economy, home prices and job uncertainty. On the Gatineau side, right next to Ottawa, a lot of people work for the federal government, and there have been several job cuts.
          </p>
          <p className="prose-body">
            People also often tell me Aylmer is mostly English-speaking. In my view, it's closer to a solid 50-50.
          </p>
          <p className="text-[0.8125rem] text-muted-foreground pt-2">
            <Link to="/en/contact/" className="underline underline-offset-2 hover:text-foreground">Yanis Gauthier-Sigeris</Link>, real estate broker · November 2026
          </p>
      </div>
      </div>
    </section>

    {/* ═══ SECTION 2 — SUB-SECTORS ═══ */}
    <section className="section-padding bg-[var(--cream)]">
      <div className="section-container">
        <h2 className="mt-3">Choosing the right neighbourhood in Aylmer</h2>
        <p className="prose-body mt-4 max-w-2xl">
          Aylmer isn't homogeneous. Each sub-sector has its own personality, buyer profile, and pricing. Here's what you need to know before looking.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {subSectors.map((s) => (
            <div key={s.title} className="rounded-lg border border-border bg-background p-6 space-y-3 hover:-translate-y-0.5 transition-transform">
              <h3 className="font-semibold text-foreground">{s.title}</h3>
              <p className="text-[0.9375rem] text-muted-foreground leading-relaxed">{s.text}</p>
              <span className="inline-block text-xs font-medium text-[var(--ink-soft)]">{s.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ═══ SECTION 3 — BUYING IN AYLMER ═══ */}
    <section className="section-padding bg-white">
      <div className="section-container">
        <h2 className="mt-3">What you need to know before buying in Aylmer</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {buyerCols.map((col) => (
            <div key={col.title} className="space-y-4">
              <h3 className="font-semibold text-foreground">{col.title}</h3>
              <ul className="space-y-3">
                {col.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 size={15} className="shrink-0 mt-0.5 text-[var(--ink-soft)]" />
                    <span className="text-[0.9375rem] text-muted-foreground leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <p className="prose-body mb-4">First time visiting Aylmer? I'll guide you neighbourhood by neighbourhood.</p>
          <Button size="lg" asChild>
            <Link to="/en/buyer-consultation/">Book a consultation →</Link>
          </Button>
        </div>
      </div>
    </section>

    {/* ═══ SECTION 4 — SELLING IN AYLMER ═══ */}
    <section className="section-padding bg-[var(--cream)]">
      <div className="section-container grid gap-12 lg:grid-cols-2 lg:items-start">
        <div className="space-y-4">
          <h2>Sell your Aylmer property at the right price</h2>
          <p className="prose-body mt-5">
            In Q3 2026, the median single-family price in Aylmer was $530,000, down 5%, and single-family sales fell 23% (QPAREB). A well-positioned property still sells. Well-positioned means the right price and careful presentation, not always the highest asking price.
          </p>
          <p className="prose-body">
            Buyers in Aylmer are demanding. They actively compare properties, make quick offers on the ones they love, and move on from overpriced or poorly presented homes. A broker who knows recent comparables by street, not just by area, makes a real difference in your final price.
          </p>
          <p className="prose-body">
            What I bring: a valuation based on real recent sales in your micro-sector, professional photos, a pricing strategy defined with you, and targeted marketing to reach serious buyers, including Ottawa relocators actively looking in Aylmer.
          </p>
          <Button className="mt-4" size="lg" asChild>
            <Link to="/en/home-valuation-aylmer/">Free property valuation →</Link>
          </Button>
          <p className="prose-body pt-2">
            Every step, from valuation to the notary, is on my <Link to="/en/sell-house-aylmer/" className="text-[var(--gold-text)] underline underline-offset-2">Selling a house in Aylmer</Link> page.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="font-serif text-lg font-semibold text-foreground mb-6">My seller plan, Aylmer</h3>
          {sellerSteps.map((s, i) => (
            <div key={s.title} className="flex gap-4 items-start py-4 border-b border-border last:border-0">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-muted text-[var(--ink)] font-semibold text-sm shrink-0">
                {i + 1}
              </span>
              <div>
                <p className="font-semibold text-foreground text-[0.9375rem]">{s.title}</p>
                <p className="text-sm text-muted-foreground mt-0.5">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ═══ SECTION 5 — LIFE IN AYLMER ═══ */}
    <section className="section-padding bg-white">
      <div className="section-container">
        <h2 className="mt-3">Daily life in Aylmer</h2>
        <p className="prose-body mt-4 max-w-2xl">
          What the numbers don't tell you about Aylmer, the real quality of life, day to day.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {lifestyleCards.map((c) => (
            <div key={c.title} className="rounded-lg border border-border bg-background p-6 space-y-3">
              <c.icon size={26} strokeWidth={1.5} aria-hidden="true" style={{ color: "var(--ink)" }} />
              <h3 className="font-semibold text-foreground">{c.title}</h3>
              <p className="text-[0.9375rem] text-muted-foreground leading-relaxed">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ═══ SECTION 6 — FAQ ═══ */}
    <FAQSection title="Frequently asked questions about Aylmer" items={faq} updated={{ date: "2026-11-04", source: "Market figures: QPAREB, Q3 2026" }} />

    {/* ═══ SECTION 7 — FINAL CTA ═══ */}
    <CTASection
      dark
      title="Ready to take the next step?"
      text="To sell your home in Aylmer or buy in the area, I'm your local broker."
      buttons={[
        { label: "Free Home Valuation →", href: "/en/home-valuation-aylmer/" },
        { label: "Talk to Yanis", href: "/en/contact/", variant: "outline" },
      ]}
      trustLine={'"I give you the numbers and the options, you decide."'}
    />

    {/* ═══ RELATED ═══ */}
    <RelatedPages
      overline="Explore other areas"
      title="Discover"
      pages={[
        ...related,
        { title: "Living in Aylmer: the guide", text: "Daily life, schools, parks and neighbourhood feel.", href: "/en/living-aylmer/" },
        { title: "Aylmer properties", text: "See current listings.", href: "/en/properties/" },
        { title: "Ottawa → Gatineau relocation", text: "Complete guide for crossing the river.", href: "/en/relocation/" },
      ]}
      background="alt"
    />

    <GuideInlineCTA
      lang="en"
      guideType="buyer_guide"
      headline="Free Buyer Guide: buying in Aylmer"
      text="Process, budget and tips for buying in the area, in a guide sent to your email."
      ctaLabel="Get the Buyer Guide"
    />

    <StickyGuideBanner lang="en" guideType="buyer_guide" label="Free Buyer Guide, get it by email" />
  </>
);

export default AylmerPageEn;
