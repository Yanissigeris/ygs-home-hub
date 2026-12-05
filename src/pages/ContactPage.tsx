import PageMeta from "@/components/PageMeta";
import ServiceJsonLd from "@/components/ServiceJsonLd";
import heroImg from "@/assets/hero-contact.webp";
import { useState, FormEvent } from "react";
import { useFormSubmit } from "@/hooks/useFormSubmit";
import { trackContactTap, type ContactChannel } from "@/lib/analytics";
import ReviewSection from "@/components/ReviewSection";
import { getReviewsById } from "@/data/reviews";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MapPin, Phone, Mail, Award, Clock, Heart, Home, TrendingUp, Users } from "lucide-react";
import yanisPhoto from "@/assets/yanis-photo.webp";
import logoYgsVertical from "@/assets/logo-ygs-vertical-blue.webp";

const services = [
  { icon: Home, title: "Vente résidentielle", text: "Stratégie, positionnement prix et mise en marché", href: "/vendre-ma-maison-gatineau/" },
  { icon: Users, title: "Achat résidentiel", text: "Recherche ciblée et négociation", href: "/acheter-a-gatineau/" },
  { icon: TrendingUp, title: "Plex et investissement", text: "Analyse, rendement et stratégie d'acquisition", href: "/investir-plex-gatineau/" },
  { icon: MapPin, title: "Relocalisation", text: "Guide local pour acheteurs d'Ottawa et Montréal", href: "/relocalisation-ottawa-gatineau/" },
];


const contactItems = [
  { icon: Phone, label: "Bur.", value: "819-684-0000", href: "tel:+18196840000" },
  { icon: Phone, label: "Cell.", value: "819-210-3044", href: "tel:+18192103044" },
  { icon: Mail, label: "Email", value: "yanis@martywaite.com", href: "mailto:yanis@martywaite.com" },
  { icon: MapPin, label: "Région", value: "Gatineau, Aylmer, Hull, Plateau" },
];

const objectiveToAvatarOffer = (objectif: string | undefined) => {
  switch (objectif) {
    case "vendre":  return { avatar: "vendeur" as const,       offer: "consultation_vendeur" as const };
    case "acheter": return { avatar: "acheteur" as const,      offer: "consultation_acheteur" as const };
    case "investir":return { avatar: "investisseur" as const,  offer: "plex_analyse" as const };
    default:        return { avatar: "mixed" as const,         offer: "contact_general" as const };
  }
};

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const { submit, submitting } = useFormSubmit();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const objectif = formData.get("objectif") as string || undefined;
    const { avatar, offer } = objectiveToAvatarOffer(objectif);
    const success = await submit({
      formType: "contact",
      lang: "fr",
      name: formData.get("nom") as string || "",
      email: formData.get("courriel") as string || "",
      phone: formData.get("tel") as string || undefined,
      message: formData.get("message") as string || undefined,
      objective: objectif,
      avatar,
      offer,
    });
    if (success) setSubmitted(true);
  };

  return (
   <>
    <PageMeta title="Contacter Yanis Gauthier-Sigeris" description="Contactez Yanis Gauthier-Sigeris, courtier immobilier à Gatineau et en Outaouais. Consultation gratuite : parlons de votre projet immobilier." ogImage="https://yanisgauthier.com/og/og-ygs.jpg" />
    <ServiceJsonLd name="Consultation immobilière gratuite à Gatineau" description="Consultation gratuite avec Yanis Gauthier-Sigeris, courtier immobilier à Gatineau. Parlons de votre projet de vente, achat ou investissement." url="/contact-yanis" serviceType="Real Estate Consultation Service" />
    <HeroSection
        compact
        overline="Yanis Gauthier-Sigeris"
        title="Yanis Gauthier-Sigeris"
        subtitle="Courtier immobilier à Gatineau et en Outaouais depuis 2017. En réflexion ou prêt à bouger, je peux vous aider à voir plus clair."
        primaryCta={{ label: "Envoyer un texto", href: "sms:+18192103044?body=Bonjour%20Yanis%2C%20j%27aimerais%20discuter%20de%20mon%20projet%20immobilier%20en%20Outaouais." }}
        primaryCtaDesktop={{ label: "Parler à Yanis", href: "#contact-form" }}
        secondaryCta={{ label: "Évaluation gratuite", href: "/evaluation-gratuite-gatineau" }}
        heroBgImage={heroImg}
      />
<ProfileSection
        image={yanisPhoto}
        imageAlt="Yanis Gauthier-Sigeris, courtier immobilier à Gatineau"
        name="Yanis Gauthier-Sigeris"
        heading="Mon parcours"
        role="Courtier immobilier · Gatineau et Outaouais"
        subtitle="Affilié RE/MAX · Équipe Marty Waite"
        logo={logoYgsVertical}
        logoAlt="YGS - Yanis Gauthier-Sigeris Inc."
        affiliationSlot={<RemaxAgencyBlock lang="fr" />}
      >
        <p className="prose-body mt-6">
          Je suis courtier immobilier résidentiel depuis 2017, avec plus de 300 transactions en Outaouais, surtout à Aylmer et à Hull. Mes clients sont autant des vendeurs et des acheteurs que des investisseurs.
        </p>
        <p className="prose-body mt-4">
          Avant de parler de prix, je vous montre les ventes comparables de votre secteur. Vous voyez les mêmes chiffres que moi, puis c'est vous qui choisissez.
        </p>
        <p className="prose-body mt-4">
          Comme investisseur, j'ai rénové et revendu des propriétés, et j'ai une AEC en gestion de projet. Quand vous regardez un plex ou une maison à rénover, je sais lire les loyers et estimer les travaux.
        </p>
        <p className="prose-body mt-4">
          Je fais partie de l'Équipe Marty Waite chez RE/MAX Direct depuis mes débuts. RE/MAX m'a reconnu au Club 100 %, au Club Platine et au Hall of Fame (2024).
        </p>
        <p className="prose-body mt-4">
          Je détiens un permis de courtier immobilier résidentiel de l'OACIQ (n° 112201). Je travaille en français et en anglais, surtout à Aylmer, Hull, au Plateau, à Gatineau-centre, à Chelsea et à Cantley.
        </p>
        <p className="prose-body mt-4">
          Mes profils officiels :{" "}
          <a href="https://www.oaciq.com/fr/trouver-un-courtier" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">Registre de l'OACIQ</a>
          {" · "}
          <a href="https://www.centris.ca/fr/courtier-immobilier~yanis-gauthier-sigeris~re-max-direct-inc./g8867" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">Centris</a>
          {" · "}
          <a href="https://www.realtor.ca/agent/2043379/yanis-gauthier-sigeris-216-ch-daylmer-gatineau-quebec-j9h1a4" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">REALTOR.ca</a>
          {" · "}
          <a href="https://avecuncourtier.com/fr/courtiers/nos-courtiers/112201-yanis-gauthier-sigeris" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">Chambre immobilière de l'Outaouais</a>
          {" · "}
          <a href="https://www.remax-quebec.com/fr/courtiers-immobiliers/yanis.gauthier-sigeris" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">RE/MAX Québec</a>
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

      <CardGrid
        overline="Services"
        title="Comment je peux vous aider"
        items={services}
        background="alt"
      />

      <FormSection id="contact-form" title="Dites-moi où vous en êtes">
        {submitted ? (
          <SuccessMessage />
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 space-y-5">
            <div>
              <Label htmlFor="objectif">Je veux…</Label>
              <Select name="objectif">
                <SelectTrigger id="objectif" className="mt-1.5"><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="vendre">Vendre</SelectItem>
                  <SelectItem value="acheter">Acheter</SelectItem>
                  <SelectItem value="investir">Investir</SelectItem>
                  <SelectItem value="info">Avoir de l'information</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="nom">Nom</Label>
                <Input id="nom" name="nom" className="mt-1.5" required />
              </div>
              <div>
                <Label htmlFor="courriel">Courriel</Label>
                <Input id="courriel" name="courriel" type="email" className="mt-1.5" required aria-describedby="courriel-help" />
                <p id="courriel-help" className="mt-1 text-[0.75rem] text-muted-foreground/80">Format : vous@exemple.com</p>
              </div>
            </div>
            <div>
              <Label htmlFor="tel">Téléphone</Label>
              <Input id="tel" name="tel" type="tel" className="mt-1.5" aria-describedby="tel-help" />
              <p id="tel-help" className="mt-1 text-[0.75rem] text-muted-foreground/80">Optionnel, format : 819-000-0000</p>
            </div>
            <div>
              <Label htmlFor="message">Message (optionnel)</Label>
              <Textarea id="message" name="message" rows={4} className="mt-1.5" placeholder="Décrivez brièvement votre projet…" aria-describedby="message-help" />
              <p id="message-help" className="mt-1 text-[0.75rem] text-muted-foreground/80">Quelques phrases suffisent pour que je vous oriente.</p>
            </div>
            <Button type="submit" size="xl" className="w-full" disabled={submitting}>
              {submitting ? "Envoi en cours…" : "Envoyer ma demande"}
            </Button>
            <p className="text-center text-[0.8125rem] text-muted-foreground/80">
              Je vous donne les chiffres et les options, vous décidez.
            </p>
          </form>
        )}
      </FormSection>

      <ReviewSection
        quote
        overline="Témoignages"
        title="Ce que disent mes clients"
        reviews={getReviewsById(["s1", "b2", "r1"])}
        columns={3}
        background="alt"
      />

      <ContentBlock narrow>
        <SectionHeading overline="À quoi vous attendre" title="Ce qui se passe après votre message" />
        <p className="prose-body mt-5" style={{ lineHeight: 1.85 }}>
          Chaque message reçoit une réponse personnalisée. Le premier échange est simplement une conversation, votre situation, votre échéancier, vos questions. Je ne pousse pas pour une rencontre, un contrat ou un engagement avant que vous ayez eu le temps d'y réfléchir. Plusieurs de mes meilleures relations clients ont commencé par un texto rapide six ou douze mois avant que la personne ne soit prête à acheter ou vendre.
        </p>
        <p className="prose-body mt-4" style={{ lineHeight: 1.85 }}>
          Si votre projet est bien défini, on peut déterminer la prochaine étape adaptée, qu'il s'agisse d'une évaluation gratuite, d'une consultation acheteur ou d'une analyse de plex après réception des chiffres. Si vous êtes plus tôt dans le processus, je vous oriente vers le bon guide ou calculateur et je reste en arrière-plan jusqu'à ce que vous soyez prêt.
        </p>
        <p className="prose-body mt-4" style={{ lineHeight: 1.85 }}>
          Les communications se font en français ou en anglais, et je travaille principalement à Aylmer, Hull, le Plateau, Gatineau-centre, Chelsea, Cantley, Val-des-Monts, Buckingham, Masson-Angers et Pontiac.
        </p>
      </ContentBlock>

      <FAQSection
        title="Questions fréquentes avant de me contacter"
        items={[
          { q: "À quelle vitesse répondez-vous?", a: "Chaque demande reçoit une réponse personnalisée. Le texto et le courriel sont les canaux les plus directs." },
          { q: "Dois-je m'engager à quelque chose pour vous parler?", a: "Non. Le premier appel, l'évaluation ou la consultation est gratuit et sans engagement. Vous ne signez quelque chose que si et quand vous choisissez de vous engager formellement." },
          { q: "Travaillez-vous en anglais?", a: "Oui, je travaille pleinement en français et en anglais, incluant tous les documents, négociations et coordination notariale. C'est essentiel dans une région bilingue comme l'Outaouais." },
          { q: "Quels secteurs couvrez-vous?", a: "Tout l'Outaouais : Aylmer, Hull, le Plateau, Gatineau-centre, Chelsea, Cantley, Val-des-Monts, Buckingham, Masson-Angers et Pontiac." },
          { q: "Peut-on se rencontrer en personne?", a: "Absolument, au bureau RE/MAX, à votre propriété, ou à un endroit pratique dans la région. Plusieurs clients préfèrent un premier appel téléphonique ou vidéo avant la rencontre." },
          { q: "Et si je ne fais qu'explorer sans être prêt à agir?", a: "C'est un bon moment pour en parler. Une conversation d'avance évite les erreurs courantes et aide à choisir le moment d'agir. Aucune pression pour faire quoi que ce soit avant que vous ne soyez prêt." },
        ]}
      />

      <CTASection
        dark
        overline="Première étape"
        title="Commencez par la bonne première étape"
        text="Évaluation, consultation achat ou analyse plex, on commence là où vous êtes rendu."
        buttons={[
          { label: "Évaluation gratuite", href: "/evaluation-gratuite-gatineau" },
          { label: "Voir les services", href: "/vendre-ma-maison-gatineau", variant: "outline" },
        ]}
        trustLine="Je vous donne les chiffres et les options, vous décidez."
      />
    </>
  );
};

export default ContactPage;
