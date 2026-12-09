import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import LanguageSwitch from "@/components/LanguageSwitch";
import type { NavItem, NavChild } from "@/data/navigation";
import { useState } from "react";
import { Phone } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { trackContactTap } from "@/lib/analytics";

// Les fiches propriété (/proprietes/<adresse>/) gardent « Propriétés » actif dans le menu.
const SECTION_PREFIXES = ["/proprietes/", "/en/properties/"];
const isNavActive = (pathname: string, href?: string) =>
  !!href && (pathname === href || (SECTION_PREFIXES.includes(href) && pathname.startsWith(href)));


const ChevronDownIcon = ({ size = 11, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
);

const MobileNavGroup = ({ item, pathname, onNavigate }: { item: NavItem; pathname: string; onNavigate: () => void }) => {
  const [expanded, setExpanded] = useState(false);

  if (!item.children && !item.columns) {
    return (
      <Link to={item.href!} onClick={onNavigate} aria-current={isNavActive(pathname, item.href) ? "page" : undefined} className="block px-6 py-3.5 text-[0.875rem] font-medium transition-colors" style={{ color: isNavActive(pathname, item.href) ? "var(--ink)" : "var(--muted)", borderBottom: "1px solid var(--border)", minHeight: 44 }}>
        {item.label}
      </Link>
    );
  }

  const sections: { title?: string; links: NavChild[] }[] = item.columns
    ? item.columns.map((c) => ({ title: c.title, links: c.links }))
    : [{ links: item.children! }];

  return (
    <div style={{ borderBottom: "1px solid var(--border)" }}>
      <button onClick={() => setExpanded((p) => !p)} className="flex w-full items-center justify-between px-6 py-3.5 text-[0.875rem] font-medium transition-colors" style={{ color: "var(--muted)", minHeight: 44 }} aria-expanded={expanded}>
        {item.label}
        <ChevronDownIcon size={14} className={`opacity-35 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`} />
      </button>
      <div className={`overflow-hidden transition-[max-height,opacity] duration-250 ease-out ${expanded ? "max-h-[1200px] opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="pb-2 pl-3">
          {sections.map((sec, idx) => (
            <div key={sec.title ?? idx} className={idx > 0 ? "mt-3 pt-3" : ""} style={idx > 0 ? { borderTop: "1px solid var(--border)" } : undefined}>
              {sec.title && (
                <div className="px-6 pt-1 pb-1.5" style={{ fontSize: 12.5, fontWeight: 600, color: "var(--ink-soft)" }}>
                  {sec.title}
                </div>
              )}
              {sec.links.map((child) => (
                <Link key={child.href} to={child.href} onClick={onNavigate} className="block px-6 py-2.5 text-[0.875rem] transition-colors" style={{ color: pathname === child.href ? "var(--ink)" : "var(--ink)", fontWeight: pathname === child.href ? 700 : 500, opacity: pathname === child.href ? 1 : 0.85, minHeight: 44 }}>
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

interface Props {
  open: boolean;
  nav: NavItem[];
  pathname: string;
  ariaLabel: string;
  ctaHref: string;
  ctaLabel: string;
  closeMenu: () => void;
}

const MobileNavDrawer = ({ open, nav, pathname, ariaLabel, ctaHref, ctaLabel, closeMenu }: Props) => {
  const isEn = useLanguage() === "en";
  return (
  <AnimatePresence>
    {open && (
      <motion.div
        key="mobile-nav-backdrop"
        aria-hidden="true"
        onClick={closeMenu}
        className="lg:hidden fixed inset-0"
        style={{ zIndex: -1, background: "rgba(0, 14, 53, 0.45)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      />
    )}
    {open && (
      <motion.div
        key="mobile-nav-panel"
        id="mobile-navigation"
        role="navigation"
        aria-label={ariaLabel}
        className="lg:hidden overflow-y-auto"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
        style={{
          maxHeight: "calc(100dvh - 80px)",
          borderTop: "1px solid var(--border)",
          background: "var(--cream)",
          borderBottom: "1px solid var(--border)",
          textShadow: "none",
        }}
      >
        <div>
          {nav.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <MobileNavGroup item={item} pathname={pathname} onNavigate={closeMenu} />
            </motion.div>
          ))}
          <motion.div
            className="px-6 py-4"
            style={{ borderTop: "1px solid var(--border)" }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: nav.length * 0.05 }}
          >
            <Link
              to={ctaHref}
              onClick={closeMenu}
              className="flex w-full items-center justify-center transition-[color,background-color] duration-200"
              style={{ height: 48, background: "var(--action)", color: "var(--on-action)", fontSize: "0.9375rem", fontWeight: 600, borderRadius: 999, border: "1.5px solid var(--action)" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "var(--action-hover)"; e.currentTarget.style.borderColor = "var(--action-hover)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "var(--action)"; e.currentTarget.style.borderColor = "var(--action)"; }}
            >
              {ctaLabel}
            </Link>
            <a
              href="tel:+18192103044"
              onClick={() => {
                trackContactTap({ channel: "phone", location: "mobile_menu", destination: "+18192103044" });
                closeMenu();
              }}
              className="mt-2 flex w-full items-center justify-center gap-2 text-[0.875rem] font-medium"
              style={{ minHeight: 44, color: "var(--ink)" }}
            >
              <Phone size={16} strokeWidth={1.75} aria-hidden="true" />
              {isEn ? "Call 819-210-3044" : "Appeler au 819-210-3044"}
            </a>
          </motion.div>
          <motion.div
            className="flex justify-center pb-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: (nav.length + 1) * 0.05 }}
          >
            <LanguageSwitch />
          </motion.div>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
  );
};

export default MobileNavDrawer;
