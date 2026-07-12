// ---------------------------------------------------------------------------
// Navigation.tsx — Reusable navigation bar, consistent across all pages
// Design System v1.0 compliant
// ---------------------------------------------------------------------------
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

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

  useEffect(() => {
    if (!transparent) return;
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [transparent]);

  // Determine colors based on state
  const isDark = transparent && !scrolled;
  const textColor = isDark ? "var(--color-white)" : "var(--color-ink)";
  const bgStyle = transparent
    ? scrolled
      ? { background: "rgba(237, 234, 229, 0.85)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)" }
      : {}
    : { background: "rgba(237, 234, 229, 0.85)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)" };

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
          {/* Logo */}
          <a
            href="/"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.5rem",
              fontWeight: 500,
              letterSpacing: "0.04em",
              color: textColor,
              textDecoration: "none",
              transition: "color 0.5s ease",
            }}
            aria-label="Bonnici — Home"
          >
            Bonnic
          </a>

          {/* Desktop nav links */}
          <nav aria-label="Main navigation" className="desktop-nav-links">
            <ul
              style={{
                display: "flex",
                alignItems: "center",
                gap: "2.5rem",
                listStyle: "none",
                margin: 0,
                marginLeft: "3rem",
                padding: 0,
              }}
            >
              <li>
                <a
                  href="/experience/"
                  className="nav-link"
                  style={{
                    color: textColor,
                    transition: "color 0.5s ease",
                  }}
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="/about/"
                  className="nav-link"
                  style={{
                    color: textColor,
                    transition: "color 0.5s ease",
                  }}
                >
                  About
                </a>
              </li>
            </ul>
          </nav>

          {/* Contact button */}
          <a
            href="/contact/"
            className="btn-premium"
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
        </div>
      </motion.header>
    </>
  );
}
