// ---------------------------------------------------------------------------
// Navigation.tsx — Reusable navigation bar, consistent across all pages
// Design System v1.0 compliant
// ---------------------------------------------------------------------------
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface NavigationProps {
  transparent?: boolean;
}

// ---------------------------------------------------------------------------
// Fade-down animation
// ---------------------------------------------------------------------------
const fadeDown = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 },
  },
};

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------
export default function Navigation({ transparent = false }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!transparent) return;
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [transparent]);

  const isDark = transparent && !scrolled;
  const textColor = isDark ? "var(--color-white)" : "var(--color-ink)";
  const bgStyle = transparent
    ? scrolled
      ? { background: "rgba(237, 234, 229, 0.85)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)" }
      : {}
    : { background: "rgba(237, 234, 229, 0.85)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)" };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/experience/", label: "Portfolio" },
    { href: "/about/", label: "About" },
  ];

  return (
    <>
      <motion.header
        initial="hidden"
        animate="visible"
        variants={fadeDown}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          paddingTop: "1.75rem",
          paddingBottom: "1.75rem",
          transition: "background 0.5s ease, backdrop-filter 0.5s ease",
          ...bgStyle,
        }}
      >
        <div className="container-wide" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Desktop nav links */}
          <nav aria-label="Main navigation" className="desktop-nav-links">
            <ul style={{ display: "flex", alignItems: "center", gap: "2.5rem", listStyle: "none", margin: 0, marginLeft: "3rem", padding: 0 }}>
              {navLinks.map(link => (
                <li key={link.href}>
                  <a href={link.href} className="nav-link" style={{ color: textColor, transition: "color 0.5s ease" }}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop Contact button */}
          <a
            href="/contact/"
            className="btn-premium desktop-nav-links"
            style={{
              fontSize: "0.8125rem",
              padding: "0.65rem 1.75rem",
              color: isDark ? "rgba(255,255,255,0.9)" : "var(--color-ink)",
              borderColor: isDark ? "rgba(255,255,255,0.4)" : "var(--color-gold)",
              borderRadius: 0,
              transition: "all 0.5s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--color-gold)";
              e.currentTarget.style.color = "var(--color-white)";
              e.currentTarget.style.borderColor = "var(--color-gold)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              if (isDark) {
                e.currentTarget.style.color = "rgba(255,255,255,0.9)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)";
              } else {
                e.currentTarget.style.color = "var(--color-ink)";
                e.currentTarget.style.borderColor = "var(--color-gold)";
              }
            }}
          >
            Contact Me
          </a>

          {/* Mobile hamburger */}
          <button
            className="mobile-nav-toggle"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              padding: "0.5rem",
              display: "none",
              flexDirection: "column",
              gap: "5px",
              color: textColor,
              transition: "color 0.5s ease",
            }}
          >
            <span style={{ display: "block", width: "1.5rem", height: "1px", background: "currentColor" }} />
            <span style={{ display: "block", width: "1.5rem", height: "1px", background: "currentColor" }} />
          </button>
        </div>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 60,
              background: "var(--color-bg-primary)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "2rem",
            }}
          >
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              style={{ position: "absolute", top: "1.5rem", right: "1.5rem", background: "transparent", border: "none", cursor: "pointer", padding: "0.5rem", color: "var(--color-ink)" }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 6L6 18M6 6l12 12" /></svg>
            </button>
            {navLinks.map(link => (
              <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)} style={{ fontSize: "2rem", fontFamily: "var(--font-display)", color: "var(--color-ink)", textDecoration: "none" }}>{link.label}</a>
            ))}
            <a href="/contact/" onClick={() => setMobileOpen(false)} className="btn-premium" style={{ marginTop: "1rem", borderRadius: 0 }}>Contact Me</a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile responsive CSS */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav-links { display: none !important; }
          .mobile-nav-toggle { display: flex !important; }
        }
      `}</style>
    </>
  );
}
