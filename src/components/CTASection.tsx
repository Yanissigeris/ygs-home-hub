import * as React from "react";
import { Phone } from "lucide-react";
import { canonicalPath } from "@/lib/url-utils";
import { Link } from "react-router-dom";
import { trackCTAClick, trackContactTap } from "@/lib/analytics";
import { useLanguage } from "@/contexts/LanguageContext";

const TrustQuote = ({ text }: { text: string }) => {
  const lang = useLanguage();
  const clean = text.replace(/^[\s"“« ]+|[\s"”» ]+$/g, "");
  if (clean.includes(" · ")) return <>{clean}</>;
  return lang === "en" ? <>“{clean}”</> : <>{"« "}{clean}{" »"}</>;
};

interface CTASectionProps {
  overline?: string;
  title: string;
  text?: string;
  buttons: { label: string; href: string; variant?: "default" | "outline" | "accent" }[];
  trustLine?: string;
  dark?: boolean;
}

const CTASection = React.forwardRef<HTMLElement, CTASectionProps>(
  ({ overline, title, text, buttons, trustLine, dark }, ref) => (
    <section
      ref={ref}
      data-page-cta=""
      className="relative overflow-hidden section-rhythm"
      style={{
        background: dark ? "var(--ink)" : "var(--cream)",
        textAlign: "center",
      }}
    >
      {/* Decorative radial gradient — desktop only */}
      {dark && (
        <div
          className="pointer-events-none absolute inset-0 hidden md:block"
          style={{ background: "radial-gradient(circle 700px at center, rgba(90,128,255,.1), transparent)" }}
          aria-hidden="true"
        />
      )}

      <div className="section-container relative px-[1.25rem] sm:px-6 md:px-8">
        {/* overline retiré (cohérence accueil) */}
        <h2 className="mx-auto max-w-lg" style={{ color: dark ? "var(--white)" : "var(--ink)", fontSize: "clamp(1.625rem, 6.6vw, 2.9rem)" }}>{title}</h2>
        {text && (
          <p className="mx-auto mt-4 max-w-md" style={{ fontSize: ".9375rem", lineHeight: 1.6, color: dark ? "rgba(255,255,255,.65)" : "hsl(var(--muted-foreground))" }}>
            {text}
          </p>
        )}

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap justify-center gap-3">
          {buttons.map((btn) => {
            const isOutline = btn.variant === "outline";
            return (
              <Link
                key={btn.label}
                to={canonicalPath(btn.href)}
                className="inline-flex items-center justify-center transition-[color,background-color,border-color] duration-200 w-full sm:w-auto text-center"
                style={
                  dark
                    ? isOutline
                      ? { border: "1.5px solid rgba(255,255,255,.25)", color: "rgba(255,255,255,.85)", borderRadius: 999, padding: ".9rem 1.5rem", fontSize: ".84rem", fontWeight: 600, letterSpacing: ".025em", minHeight: 44, background: "transparent", transition: "all .2s ease" }
                      : { border: "1.5px solid var(--gold2)", color: "var(--gold2)", borderRadius: 999, padding: ".9rem 1.5rem", fontSize: ".84rem", fontWeight: 600, letterSpacing: ".025em", minHeight: 44, background: "transparent", transition: "all .2s ease" }
                    : isOutline
                      ? { border: "1.5px solid var(--border)", color: "var(--ink)", borderRadius: 999, padding: ".9rem 1.5rem", fontSize: ".84rem", fontWeight: 600, letterSpacing: ".025em", minHeight: 44, background: "transparent", transition: "all .2s ease" }
                      : { border: "1.5px solid var(--gold-dark)", color: "var(--gold-dark)", borderRadius: 999, padding: ".9rem 1.5rem", fontSize: ".84rem", fontWeight: 600, letterSpacing: ".025em", minHeight: 44, background: "transparent", transition: "all .2s ease" }
                }
                onMouseEnter={(e) => {
                  if (!isOutline) { e.currentTarget.style.background = dark ? "var(--gold2)" : "var(--gold-dark)"; e.currentTarget.style.color = dark ? "var(--ink)" : "var(--white)"; }
                  if (isOutline && dark) { e.currentTarget.style.borderColor = "rgba(255,255,255,.55)"; e.currentTarget.style.color = "var(--white)"; }
                }}
                onMouseLeave={(e) => {
                  if (!isOutline) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = dark ? "var(--gold2)" : "var(--gold-dark)"; }
                  if (isOutline && dark) { e.currentTarget.style.borderColor = "rgba(255,255,255,.25)"; e.currentTarget.style.color = "rgba(255,255,255,.85)"; }
                }}
                onClick={() => trackCTAClick(btn.label, "cta-section")}
                aria-label={btn.label}
              >
                {isOutline ? btn.label : btn.label.replace(/\s*→$/, "")}
                {!isOutline && " →"}
              </Link>
            );
          })}
        </div>

        {/* Mobile phone link */}
        {dark && (
          <div className="mt-4 md:hidden">
            <a
              href="tel:+18192103044"
              className="inline-flex min-h-[44px] items-center gap-1.5 px-3"
              style={{ color: "rgba(255,255,255,.75)", fontSize: ".84rem" }}
              onClick={() => trackContactTap({ channel: "phone", location: "inline", destination: "+18192103044" })}
            >
              <Phone size={14} strokeWidth={1.75} aria-hidden="true" />
              819-210-3044
            </a>
          </div>
        )}

        {trustLine && (
          <div className="mt-8 sm:mt-12 pt-8 sm:pt-10" style={{ borderTop: dark ? "1px solid rgba(255,255,255,.07)" : "1px solid var(--border)" }}>
            <p style={{ fontFamily: "var(--serif)", fontSize: "clamp(1rem, 3vw, 1.15rem)", fontWeight: 500, color: dark ? "rgba(255,255,255,.55)" : "hsl(var(--muted-foreground))" }}>
              <TrustQuote text={trustLine} />
            </p>
          </div>
        )}
      </div>
    </section>
  ),
);

CTASection.displayName = "CTASection";
export default CTASection;
