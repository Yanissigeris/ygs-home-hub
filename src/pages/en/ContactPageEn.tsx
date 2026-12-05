import PageMeta from "@/components/PageMeta";
import ServiceJsonLd from "@/components/ServiceJsonLd";
import { useState, FormEvent } from "react";
import { useFormSubmit } from "@/hooks/useFormSubmit";
import { trackContactTap, type ContactChannel } from "@/lib/analytics";
import ReviewSection from "@/components/ReviewSection";
import { getReviewsByIdEn as getReviewsById } from "@/data/reviews-en";
import HeroSection from "@/components/HeroSection";
import CTASection from "@/components/CTASection";
import CardGrid from "@/components/CardGrid";
import ProfileSection from "@/components/ProfileSection";
import ContactCard from "@/components/ContactCard";
import RemaxAgencyBlock from "@/components/RemaxAgencyBlock";
import FormSection from "@/components/FormSection";
import SuccessMessage from "@/components/SuccessMessage";
import ContentBlock from "@/components/ContentBlock";
import SectionHeading from "@/components/SectionHeading";
import FAQSection from "@/components/FAQSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, Mail, Award, Clock, Heart, Home, TrendingUp, Users } from "lucide-react";
import heroImg from "@/assets/hero-contact.webp";
import yanisPhoto from "@/assets/yanis-photo.webp";
import logoYgsVertical from "@/assets/logo-ygs-vertical-blue.webp";

const services = [
  { icon: Home, title: "Residential sales", text: "Strategy, price positioning and marketing", href: "/en/sell/" },
  { icon: Users, title: "Residential buying", text: "Targeted search, negotiation and support", href: "/en/buy/" },
  { icon: TrendingUp, title: "Plex & investment", text: "Analysis, returns and acquisition strategy", href: "/en/plex/" },
  { icon: MapPin, title: "Relocation", text: "Local guide for buyers from Ottawa and Montréal", href: "/en/relocation/" },
];
const contactItems = [
  { icon: Phone, label: "Office", value: "819-684-0000", href: "tel:+18196840000" },
  { icon: Phone, label: "Mobile", value: "819-210-3044", href: "tel:+18192103044" },
  { icon: Mail, label: "Email", value: "yanis@martywaite.com", href: "mailto:yanis@martywaite.com" },
  { icon: MapPin, label: "Area", value: "Gatineau, Aylmer, Hull, Plateau" },
];

const objectiveToAvatarOffer = (objective: string | undefined) => {
  switch (objective) {
    case "sell":    return { avatar: "vendeur" as const,       offer: "consultation_vendeur" as const };
    case "buy":     return { avatar: "acheteur" as const,      offer: "consultation_acheteur" as const };
    case "invest":  return { avatar: "investisseur" as const,  offer: "plex_analyse" as const };
    default:        return { avatar: "mixed" as const,         offer: "contact_general" as const };
  }
};

const ContactPageEn = () => {
  const [submitted, setSubmitted] = useState(false);
  const { submit, submitting } = useFormSubmit();
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const fd = new FormData(form);
    const objective = fd.get("objective") as string || undefined;
    const { avatar, offer } = objectiveToAvatarOffer(objective);
    const success = await submit({
      formType: "contact", lang: "en",
      name: fd.get("name") as string || "",
      email: fd.get("email") as string || "",
      phone: fd.get("phone") as string || undefined,
      message: fd.get("message") as string || undefined,
      objective,
      avatar,
      offer,
    });
    if (success) setSubmitted(true);
  };
  return (
    <>
      <PageMeta title="Contact | Real Estate Broker Gatineau" description="Get in touch with Yanis Gauthier-Sigeris, real estate broker in Gatineau. Free consultation: let's talk about your project." ogImage="https://yanisgauthier.com/og/og-ygs.jpg" />
    <ServiceJsonLd name="Free Real Estate Consultation, Gatineau" description="Free consultation with Yanis Gauthier-Sigeris, real estate broker in Gatineau. Let's discuss your buying, selling or investment project." url="/en/contact" serviceType="Real Estate Consultation Service" />
      <HeroSection compact overline="Yanis Gauthier-Sigeris" title="Yanis Gauthier-Sigeris" subtitle="Real estate broker in Gatineau and the Outaouais since 2017. Thinking it over or ready to move, I can help you see more clearly." primaryCta={{ label: "Send a text message", href: "sms:+18192103044?body=Hello%20Yanis%2C%20I%27d%20like%20to%20discuss%20my%20real%20estate%20project%20in%20Outaouais." }} primaryCtaDesktop={{ label: "Talk to Yanis", href: "#contact-form" }} secondaryCta={{ label: "Free Home Valuation", href: "/en/home-valuation" }} heroBgImage={heroImg} />
<ProfileSection image={yanisPhoto} imageAlt="Yanis Gauthier-Sigeris, real estate broker in Gatineau" name="Yanis Gauthier-Sigeris" heading="My background" role="Real Estate Broker · Gatineau and Outaouais" subtitle="Affiliated with RE/MAX · Marty Waite Team" logo={logoYgsVertical} logoAlt="YGS" affiliationSlot={<RemaxAgencyBlock lang="en" />}>
        <p className="prose-body mt-6">I've been a residential real estate broker since 2017, with more than 300 transactions in the Outaouais, mostly in Aylmer and Hull. I work with sellers and buyers as much as with investors, and I've worked with military families since 2017.</p>
        <p className="prose-body mt-4">Before we talk price, I show you the comparable sales in your area. You see the same numbers I do, then you choose.</p>
        <p className="prose-body mt-4">As an investor, I've renovated and resold properties, and I have a college diploma (AEC) in project management. If you're looking at a plex or a house that needs work, I can read the rents and estimate the renovation costs.</p>
        <p className="prose-body mt-4">I've been with the Marty Waite Team at RE/MAX Direct since day one. RE/MAX has recognized me with the 100% Club, the Platinum Club and the Hall of Fame (2024).</p>
        <p className="prose-body mt-4">I hold a residential real estate broker licence from the OACIQ (no. 112201). I work in French and English, mainly in Aylmer, Hull, the Plateau, Gatineau Centre, Chelsea and Cantley.</p>
        <p className="prose-body mt-4">
          My official profiles:{" "}
          <a href="https://www.oaciq.com/fr/trouver-un-courtier" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">OACIQ register</a>
          {" · "}
          <a href="https://www.centris.ca/en/real-estate-broker~yanis-gauthier-sigeris~re-max-direct-inc./g8867" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">Centris</a>
          {" · "}
          <a href="https://www.realtor.ca/agent/2043379/yanis-gauthier-sigeris-216-ch-daylmer-gatineau-quebec-j9h1a4" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">REALTOR.ca</a>
          {" · "}
          <a href="https://avecuncourtier.com/en/brokers/our-brokers/112201-yanis-gauthier-sigeris" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">Chambre immobilière de l'Outaouais</a>
          {" · "}
          <a href="https://www.remax-quebec.com/en/real-estate-brokers/yanis.gauthier-sigeris" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">RE/MAX Québec</a>
        </p>
        <ContactCard
          items={contactItems}
          onTap={(item) => {
            if (!item.href) return;
            const channel: ContactChannel | null = item.href.startsWith("tel:")
              ? "phone"
              : item.href.startsWith("mailto:")
                ? "email"
                : item.href.startsWith("sms:")
                  ? "sms"
                  : null;
            if (!channel) return;
            trackContactTap({
              channel,
              location: "contact_page",
              destination: item.href.replace(/^(tel:|mailto:|sms:)/, ""),
            });
          }}
        />
      </ProfileSection>
      <CardGrid overline="Services" title="How I can help" items={services} background="alt" />
      <FormSection id="contact-form" title="Tell me where you are">
        {submitted ? <SuccessMessage title="Thank you, message sent." text="I'll get back to you shortly." /> : (
          <form onSubmit={handleSubmit} className="mt-10 space-y-5">
            <div><Label htmlFor="objective">I want to…</Label><Select name="objective"><SelectTrigger id="objective" className="mt-1.5"><SelectValue placeholder="Select" /></SelectTrigger><SelectContent><SelectItem value="sell">Sell</SelectItem><SelectItem value="buy">Buy</SelectItem><SelectItem value="invest">Invest</SelectItem><SelectItem value="info">Get information</SelectItem></SelectContent></Select></div>
            <div className="grid gap-5 sm:grid-cols-2"><div><Label htmlFor="name">Name</Label><Input id="name" name="name" className="mt-1.5" required /></div><div><Label htmlFor="email">Email</Label><Input id="email" name="email" type="email" className="mt-1.5" required aria-describedby="email-help" /><p id="email-help" className="mt-1 text-[0.75rem] text-muted-foreground/80">Format: you@example.com</p></div></div>
            <div><Label htmlFor="phone">Phone</Label><Input id="phone" name="phone" type="tel" className="mt-1.5" aria-describedby="phone-help" /><p id="phone-help" className="mt-1 text-[0.75rem] text-muted-foreground/80">Optional, format: 819-000-0000</p></div>
            <div><Label htmlFor="message">Message (optional)</Label><Textarea id="message" name="message" rows={4} className="mt-1.5" placeholder="Briefly describe your project…" aria-describedby="message-help" /><p id="message-help" className="mt-1 text-[0.75rem] text-muted-foreground/80">A few sentences are enough to point you in the right direction.</p></div>
            <Button type="submit" size="xl" className="w-full" disabled={submitting}>{submitting ? "Sending…" : "Send my request"}</Button>
            <p className="text-center text-[0.8125rem] text-muted-foreground/80">I give you the numbers and the options, you decide with full clarity.</p>
          </form>
        )}
      </FormSection>
      <ReviewSection quote overline="Testimonials" title="What our clients say" reviews={getReviewsById(["s1", "b2", "r1"])} columns={3} background="alt" />

      <ContentBlock narrow>
        <SectionHeading overline="What to expect" title="What happens after you reach out" />
        <p className="prose-body mt-5" style={{ lineHeight: 1.85 }}>
          Every message receives a personalized response. The first exchange is just a conversation, your situation, your timing, your questions. I don't push for a meeting, a contract, or a commitment until you've had the time to think it through. Many of my best client relationships started with a quick text six or twelve months before anyone was ready to buy or sell.
        </p>
        <p className="prose-body mt-4" style={{ lineHeight: 1.85 }}>
          If your project is well-defined, we can identify the right next step, whether that is a free property valuation, a buyer consultation or a plex analysis after receiving the financials. If you're earlier in the process, I'll point you to the right guide or calculator and stay in the background until you signal that you're ready.
        </p>
        <p className="prose-body mt-4" style={{ lineHeight: 1.85 }}>
          Communication is bilingual (French or English), and I work mainly across Aylmer, Hull, the Plateau, Gatineau Centre, Chelsea, Cantley, Val-des-Monts, Buckingham, Masson-Angers and Pontiac.
        </p>
      </ContentBlock>

      <FAQSection
        title="Common questions before reaching out"
        items={[
          { q: "How quickly do you reply?", a: "Every request receives a personalized response. Text and email are the most direct channels." },
          { q: "Do I have to commit to anything to talk with you?", a: "No. The first call, valuation or consultation is free and no-obligation. You only sign something if and when you choose to engage formally." },
          { q: "Do you work in English?", a: "Yes, I work fully in both French and English, including all paperwork, negotiations and notary coordination. This matters in a bilingual region like Outaouais." },
          { q: "What areas do you cover?", a: "All of Outaouais: Aylmer, Hull, the Plateau, Gatineau Centre, Chelsea, Cantley, Val-des-Monts, Buckingham, Masson-Angers and Pontiac." },
          { q: "Can we meet in person?", a: "Absolutely, at my RE/MAX office, at your property, or anywhere convenient in the region. Many clients prefer a first call by phone or video before meeting." },
          { q: "What if I'm just exploring and not ready to act?", a: "That's actually a great time to reach out. Early conversations help you avoid common mistakes and time the market intelligently. No pressure to do anything before you're ready." },
        ]}
      />

      <CTASection dark overline="First step" title="Start with the right first step" text="Valuation, buyer consultation or plex analysis, we start where you are." buttons={[{ label: "Free Home Valuation", href: "/en/home-valuation" }, { label: "See services", href: "/en/sell", variant: "outline" }]} trustLine="I give you the numbers and the options, you decide with full clarity." />
    </>
  );
};
export default ContactPageEn;
