import { LucideIcon } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

interface ProfileItem {
  image: string;
  imageAlt: string;
  name: string;
  /** Visible heading beside the photo. Defaults to the name. */
  heading?: string;
  role: string;
  subtitle?: string;
  logo?: string;
  logoAlt?: string;
  affiliationSlot?: React.ReactNode;
  children: React.ReactNode;
}

interface ProfileSectionProps extends ProfileItem {
  background?: "default" | "alt";
  imagePosition?: "left" | "right";
}

const ProfileSection = ({
  image,
  imageAlt,
  name,
  heading,
  role,
  subtitle,
  logo,
  logoAlt,
  affiliationSlot,
  children,
  background = "default",
  imagePosition = "left",
}: ProfileSectionProps) => (
  <section className={background === "alt" ? "section-padding bg-[var(--cream)]" : "section-padding bg-background"}>
    <div className={`section-container grid gap-12 lg:gap-16 ${imagePosition === "left" ? "lg:grid-cols-[minmax(0,38fr)_minmax(0,62fr)]" : "lg:grid-cols-[minmax(0,62fr)_minmax(0,38fr)]"} lg:items-start`}>
      <div
        className={imagePosition === "right" ? "order-2" : ""}
      >
        <img
          src={image}
          alt={imageAlt}
          className="w-full rounded-[1.75rem] object-cover aspect-[3/4]"
          width={480}
          height={640}
          loading="lazy"
          decoding="async"
        />
        {logo && (
          <div className="text-center mt-6">
            <img
              src={logo}
              alt={logoAlt || ""}
              className="mx-auto h-auto"
              style={{ width: "clamp(80px, 11vw, 100px)" }}
              width={100}
              height={34}
              loading="lazy"
              decoding="async"
            />
          </div>
        )}
        {affiliationSlot && <div className="mt-8">{affiliationSlot}</div>}
      </div>
      <div
        className={imagePosition === "right" ? "order-1" : ""}
      >
        {/* overline retiré (cohérence accueil) */}
        <h2>{heading ?? name}</h2>
        <p className="mt-2 text-[1.0625rem] font-medium text-[var(--ink-soft)]">{role}</p>
        {subtitle && <p className="mt-1.5 text-[0.875rem] text-muted-foreground/80">{subtitle}</p>}
        {children}
      </div>
    </div>
  </section>
);

export default ProfileSection;
