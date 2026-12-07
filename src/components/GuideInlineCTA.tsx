import { useState } from "react";
import { BookOpen, ArrowRight, Lock, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import GuideModal, { type GuideType } from "@/components/GuideModal";
import { trackCTAClick } from "@/lib/analytics";

interface GuideInlineCTAProps {
  guideType: GuideType;
  headline: string;
  text: string;
  ctaLabel?: string;
  lang?: "fr" | "en";
  /** "light" : carte blanche, à utiliser quand la bande de clôture bleu nuit suit directement. */
  tone?: "dark" | "light";
}

const defaults = { fr: { cta: "Recevoir le guide gratuit", overline: "Guide gratuit", free: "Gratuit", noCommitment: "Sans engagement" }, en: { cta: "Get the free guide", overline: "Free Guide", free: "Free", noCommitment: "No commitment" } };

const GuideInlineCTA = ({ guideType, headline, text, ctaLabel, lang = "fr", tone = "dark" }: GuideInlineCTAProps) => {
  const [open, setOpen] = useState(false);
  const d = defaults[lang];
  const label = ctaLabel ?? d.cta;
  const light = tone === "light";

  return (
    <>
      <section
        className="section-padding"
        style={light ? { backgroundColor: "var(--cream)" } : undefined}
      >
        <div className="section-container max-w-[52rem]">
          <div className={`relative overflow-hidden rounded-2xl border px-6 py-8 sm:px-10 sm:py-10 ${light ? "border-border bg-white" : "border-[rgba(247,244,238,0.12)] bg-gradient-to-br from-primary via-primary to-[hsl(226_80%_16%)]"}`}>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="flex-1">
                <p className={`flex items-center gap-2 text-[0.8125rem] font-medium mb-2 ${light ? "text-[var(--ink-soft)]" : "text-[rgba(247,244,238,0.8)]"}`}>
                  <BookOpen size={13} className={light ? "text-[var(--ink-soft)]" : "text-[rgba(247,244,238,0.75)]"} />
                  {d.overline}
                </p>
                <h3 className={`text-[1.15rem] sm:text-[1.3rem] font-semibold leading-tight ${light ? "text-[var(--ink)]" : "text-primary-foreground"}`} style={{ fontFamily: "var(--serif)" }}>
                  {headline}
                </h3>
                <p className={`mt-2 text-[0.9375rem] leading-relaxed max-w-md ${light ? "text-[var(--ink-soft)]" : "text-primary-foreground/70"}`}>{text}</p>
                <div className={`mt-2 flex gap-4 text-[0.75rem] ${light ? "text-[var(--ink-soft)]" : "text-[rgba(247,244,238,0.75)]"}`}>
                  <span className="flex items-center gap-1"><BadgeCheck size={11} /> {d.free}</span>
                  <span className="flex items-center gap-1"><Lock size={11} /> {d.noCommitment}</span>
                </div>
              </div>
              <div className="shrink-0">
                <Button variant="accent" size="lg" className="font-semibold w-full sm:w-auto bg-[var(--action)] border-[var(--action)] text-white hover:bg-[var(--action-hover)] hover:border-[var(--action-hover)] hover:text-white" onClick={() => { trackCTAClick(label, "guide-inline-cta"); setOpen(true); }}>
                  {label}<ArrowRight size={14} className="ml-1.5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <GuideModal open={open} onOpenChange={setOpen} guideType={guideType} lang={lang} />
    </>
  );
};

export default GuideInlineCTA;
