import { useState, useEffect, useRef } from "react";
import { Phone } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { trackCTAClick, trackContactTap } from "@/lib/analytics";
import { getAvatarIntent, type AvatarIntent } from "@/lib/avatar";

const HIDDEN_PATHS = [
  "/contact-yanis/", "/en/contact/",
  "/merci/", "/en/thank-you/",
  "/merci-evaluation/", "/en/thank-you-valuation/",
  "/evaluation-gratuite-gatineau/", "/en/home-valuation/",
  "/evaluation-aylmer/", "/en/home-valuation-aylmer/",
  "/evaluation-hull/", "/en/home-valuation-hull/",
];

type CtaConfig = { label: string; href: string };

const CTA_BY_INTENT: Record<"fr" | "en", Record<AvatarIntent | "default", CtaConfig>> = {
  fr: {
    investir: { label: "Analyser mon projet →", href: "/investir-plex-gatineau/" },
    vendre: { label: "Évaluation gratuite →", href: "/evaluation-gratuite-gatineau/" },
    acheter: { label: "Voir les propriétés →", href: "/proprietes/" },
    default: { label: "Évaluation gratuite →", href: "/evaluation-gratuite-gatineau/" },
  },
  en: {
    investir: { label: "Analyze my project →", href: "/en/plex/" },
    vendre: { label: "Free Home Valuation →", href: "/en/home-valuation/" },
    acheter: { label: "View properties →", href: "/en/properties/" },
    default: { label: "Free Home Valuation →", href: "/en/home-valuation/" },
  },
};

/** forceIntent : sur une page dont l'intention est connue (ex. page vendeur), ignore le témoin d'intention. */
const StickyMobileCTA = ({ forceIntent }: { forceIntent?: AvatarIntent } = {}) => {
  const lang = useLanguage();
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);
  const [intent, setIntent] = useState<AvatarIntent | null>(null);
  const [hasGuideBanner, setHasGuideBanner] = useState(false);
  const ticking = useRef(false);

  // Re-read on every route change so language switches (FR↔EN) and
  // post-click navigations always reflect the latest cookie value.
  useEffect(() => {
    setIntent(getAvatarIntent());
  }, [pathname]);

  // Detect presence of StickyGuideBanner on the current page so the two
  // sticky bars never overlap. Wait one tick for DOM mount on route change.
  useEffect(() => {
    const t = setTimeout(() => {
      setHasGuideBanner(
        typeof document !== "undefined" &&
          !!document.querySelector("[data-sticky-guide-banner]"),
      );
    }, 150);
    return () => clearTimeout(t);
  }, [pathname]);

  const hidden = HIDDEN_PATHS.some((p) => pathname === p || pathname === p + "/");

  const cta = CTA_BY_INTENT[lang][forceIntent ?? intent ?? "default"];
  const ctaLabel = cta.label;
  const ctaHref = cta.href;
  const callLabel = lang === "en" ? "Call" : "Appeler";
  const callAriaLabel = lang === "en"
    ? "Call Yanis Gauthier-Sigeris at 819-210-3044"
    : "Appeler Yanis Gauthier-Sigeris au 819-210-3044";

  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        const heroThreshold = window.innerHeight * 0.55;
        const footer = document.querySelector("footer");
        let footerVisible = false;
        if (footer) {
          const rect = footer.getBoundingClientRect();
          footerVisible = rect.top < window.innerHeight;
        }
        setVisible(window.scrollY > heroThreshold && !footerVisible);
        ticking.current = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (hidden) return null;
  if (hasGuideBanner) return null;

  return (
    <div
      role="region"
      data-sticky-mobile-cta
      aria-label={lang === "en" ? "Quick actions" : "Actions rapides"}
      className="fixed bottom-0 inset-x-0 z-[500] md:hidden"
      style={{
        bottom: "var(--cookie-bar-h, 0px)",
        transform: visible ? "translateY(0)" : "translateY(100%)",
        transition: "transform .35s cubic-bezier(.22,.61,.36,1), bottom .35s cubic-bezier(.22,.61,.36,1)",
        background: "var(--ink)",
        borderTop: "1px solid rgba(255,255,255,.12)",
        boxShadow: "0 -1px 0 rgba(0,14,53,.14)",
        padding: "0.85rem 1.25rem",
        paddingBottom: "calc(0.85rem + var(--cookie-bar-safe, env(safe-area-inset-bottom)))",
      }}
      aria-hidden={!visible}
    >
      <div className="flex gap-2">
        <Link
          to={ctaHref}
          onClick={() => trackCTAClick(ctaLabel, "sticky-mobile-cta")}
          className="flex-[1.5] inline-flex items-center justify-center text-[var(--on-action)] motion-press"
          style={{
            background: "var(--action)",
            borderRadius: 999,
            padding: ".85rem 1rem",
            fontSize: "0.875rem",
            fontWeight: 600,
            minHeight: "48px",
          }}
        >
          {ctaLabel}
        </Link>
        <a
          href="tel:+18192103044"
          aria-label={callAriaLabel}
          onClick={() => {
            trackCTAClick("call", "sticky-mobile-cta");
            trackContactTap({ channel: "phone", location: "sticky_cta", destination: "+18192103044" });
          }}
          className="flex-1 inline-flex items-center justify-center motion-press"
          style={{
            background: "transparent",
            border: "1px solid rgba(255,255,255,.25)",
            color: "rgba(255,255,255,.85)",
            borderRadius: 999,
            padding: ".85rem .75rem",
            fontSize: "0.8125rem",
            minHeight: "48px",
            fontWeight: 500,
          }}
        >
          <span aria-hidden="true" className="inline-flex items-center gap-1.5"><Phone size={15} strokeWidth={1.75} />{callLabel}</span>
        </a>
      </div>
    </div>
  );
};

export default StickyMobileCTA;
