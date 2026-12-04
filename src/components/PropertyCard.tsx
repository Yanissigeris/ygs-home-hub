import { useState, useRef, useEffect } from "react";
import type { Property } from "@/data/properties";
import { useLanguage } from "@/contexts/LanguageContext";
import { formatSector } from "@/lib/format-sector";
import { shiftLine } from "@/lib/shift-line";
import { Link } from "react-router-dom";
import { propertyPath } from "@/data/property-pages";

interface PropertyCardProps {
  property: Property;
}

const i18n = {
  fr: {
    active: "À vendre",
    pending: "Offre acceptée",
    sold: "Vendue · prix demandé",
    rent: "À louer",
    rented: "Loué",
    bed: "ch.",
    bath: "sdb",
    powder: "s.e.",
    viewListing: "Voir la propriété",
  },
  en: {
    active: "For sale",
    pending: "Offer accepted",
    sold: "Sold · asking price",
    rent: "For rent",
    rented: "Rented",
    bed: "bed",
    bath: "bath",
    powder: "pw",
    viewListing: "View property",
  },
};

const PropertyCard = ({ property }: PropertyCardProps) => {
  const lang = useLanguage();
  const t = i18n[lang];

  const imgRef = useRef<HTMLImageElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete) {
      setImageLoaded(true);
    }
  }, []);

  const statusLabel =
    property.status === "active"
      ? t.active
      : property.status === "pending"
        ? t.pending
        : property.status === "rent"
          ? t.rent
          : property.status === "rented"
            ? t.rented
            : t.sold;
  const isRent = property.status === "rent" || property.status === "rented";

  return (
    <Link
      to={propertyPath(property, lang)}
      className="shift-card group flex flex-col h-full hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,14,53,0.08)]"
      style={{ background: "var(--white)", borderRadius: 20, overflow: "hidden" }}
    >
      {/* Image */}
      <div className="shift-card__media relative overflow-hidden bg-[var(--cream-deep)]" style={{ aspectRatio: "4/3" }}>
        <img
          ref={imgRef}
          src={property.image}
          alt={`${property.type}, ${property.address}, ${property.city} · YGS Yanis Gauthier-Sigeris`}
          className={`shift-card__img h-full w-full object-cover ${imageLoaded ? "opacity-100" : "opacity-0"}`}
          style={{ transition: "transform .7s cubic-bezier(.16,1,.3,1), opacity .5s ease-out" }}
          loading="lazy"
          decoding="async"
          width={648}
          height={486}
          onLoad={() => setImageLoaded(true)}
          onError={(e) => {
            const el = e.target as HTMLImageElement;
            el.style.display = "none";
            el.parentElement!.style.background = "var(--ink)";
          }}
        />
        {/* Accent line, visible on hover; sits on the edge of the photo's hover crop */}
        <div className="shift-card__accent h-px transition-colors duration-300 ease-out bg-transparent group-hover:bg-[#3366FF]" />
      </div>

      {/* Card body */}
      <div className="shift-card__body flex flex-1 flex-col" style={{ padding: "1.25rem 1.25rem 1.5rem" }}>
        <div className="shift-card__head">
        {/* Status label */}
        <p
          className={isRent ? "block w-fit bg-[var(--ink)] text-[#F7F4EE] px-2 py-0.5 rounded-sm" : "block py-0.5"}
          style={{
            fontFamily: "var(--sans)",
            fontSize: "12.5px",
            fontWeight: 600,
            color: isRent ? "#F7F4EE" : "#4A5475",
            marginBottom: ".5rem",
          }}
        >
          {statusLabel}
        </p>

        {/* Price */}
        <p
          style={{
            fontFamily: "var(--serif)",
            fontSize: "22px",
            fontWeight: 700,
            color: "#000E35",
            lineHeight: 1.15,
            marginBottom: ".5rem",
          }}
        >
          {property.price}
        </p>
        </div>

        {/* Shift Card: revealed on hover (always shown on touch screens) */}
        <p className="shift-card__line">{shiftLine(property.type, property.yearBuilt, lang)}</p>

        {/* Address */}
        <p
          style={{
            fontFamily: "var(--sans)",
            fontSize: "13px",
            fontWeight: 400,
            color: "var(--muted)",
            marginBottom: ".75rem",
          }}
        >
          {property.address}, {formatSector(property.city)}
        </p>

        {/* Stats */}
        <p
          style={{
            fontFamily: "var(--sans)",
            fontSize: "12px",
            fontWeight: 400,
            color: "var(--muted)",
            marginBottom: "1.25rem",
          }}
        >
          {property.bedrooms === "—" ? (
            <>{t.bed === "ch." ? "Terrain" : "Land"}</>
          ) : (
            <>
              {property.bedrooms} {t.bed}
              <span style={{ margin: "0 .5em", opacity: 0.4 }}>|</span>
              {property.bathrooms} {t.bath}
            </>
          )}
          {property.powderRooms && (
            <>
              <span style={{ margin: "0 .5em", opacity: 0.4 }}>|</span>
              {property.powderRooms} {t.powder}
            </>
          )}
          {property.area && property.area.trim() !== "—" && (
            <>
              <span style={{ margin: "0 .5em", opacity: 0.4 }}>|</span>
              {property.area}
            </>
          )}
        </p>

        {/* View link */}
        <span
          className="mt-auto inline-flex items-center gap-1.5"
          style={{
            fontFamily: "var(--sans)",
            fontSize: "13px",
            fontWeight: 500,
            color: "var(--gold-text)",
          }}
        >
          {t.viewListing}{" "}
          <span
            className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1"
            aria-hidden
          >
            →
          </span>
        </span>
      </div>
    </Link>
  );
};

export default PropertyCard;
