// ---------------------------------------------------------------------------
// AboutSection.tsx — Premium editorial about section with Framer Motion
// Design System v1.0 compliant
// ---------------------------------------------------------------------------
import { motion } from "framer-motion";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface AboutSectionProps {
  label: string;
  heading: string;
  paragraphs: string[];
  ctaText: string;
  ctaHref: string;
  imageUrl: string;
}

// ---------------------------------------------------------------------------
// Animation variants
// ---------------------------------------------------------------------------
const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay },
  }),
};

// ---------------------------------------------------------------------------
// Editorial CTA link — uppercase gold text with sliding arrow
// ---------------------------------------------------------------------------
function EditorialCta({ text, href }: { text: string; href: string }) {
  return (
    <motion.a
      href={href}
      variants={fadeUpVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      custom={0.4}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.5rem",
        fontFamily: "var(--font-body)",
        fontSize: "0.8125rem",
        fontWeight: 500,
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        color: "var(--color-gold)",
        textDecoration: "none",
        marginTop: "1.5rem",
        cursor: "pointer",
      }}
      whileHover={{ gap: "1rem" }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <span>{text}</span>
      <motion.span
        style={{ display: "inline-block", fontSize: "1.1em", lineHeight: 1 }}
      >
        &rarr;
      </motion.span>
    </motion.a>
  );
}

// ---------------------------------------------------------------------------
// AboutSection — main export
// ---------------------------------------------------------------------------
export default function AboutSection({
  label,
  heading,
  paragraphs,
  ctaText,
  ctaHref,
  imageUrl,
}: AboutSectionProps) {
  return (
    <section
      id="about-section"
      style={{
        backgroundColor: "var(--color-bg-primary)",
        paddingTop: "var(--spacing-vertical-desktop)",
        paddingBottom: "3rem",
        overflow: "hidden",
      }}
    >
      <div className="container-wide">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "42% 58%",
            alignItems: "center",
            gap: "5rem",
          }}
          className="about-grid"
        >
          {/* ============================================================ */}
          {/* Left column — content                                        */}
          {/* ============================================================ */}
          <div>
            {/* Small label */}
            <motion.p
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              custom={0.05}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.8125rem",
                fontWeight: 500,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "var(--color-gold)",
                margin: 0,
                marginBottom: "5px",
              }}
            >
              {label}
            </motion.p>

            {/* Heading */}
            <motion.h2
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              custom={0.1}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.25rem, 5vw, 4rem)",
                fontWeight: 500,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                color: "var(--color-ink)",
                margin: 0,
                marginBottom: "2.5rem",
                maxWidth: "none",
              }}
            >
              {heading}
            </motion.h2>

            {/* Body paragraphs */}
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              custom={0.2}
              style={{
                maxWidth: "520px",
              }}
            >
              {paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "1rem",
                    fontWeight: 400,
                    lineHeight: 1.7,
                    color: "var(--color-ink-secondary)",
                    margin: 0,
                    marginBottom:
                      i < paragraphs.length - 1 ? "1.5rem" : 0,
                  }}
                >
                  {paragraph}
                </p>
              ))}
            </motion.div>

            {/* CTA */}
            <EditorialCta text={ctaText} href={ctaHref} />
          </div>

          {/* ============================================================ */}
          {/* Right column — portrait image                                */}
          {/* ============================================================ */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 1,
              ease: [0.16, 1, 0.3, 1],
              delay: 0.2,
            }}
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                maxWidth: "540px",
              }}
            >
              <img
                src={imageUrl}
                alt=""
                width="540"
                height="720"
                loading="lazy"
                style={{
                  display: "block",
                  width: "100%",
                  height: "auto",
                  objectFit: "cover",
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Responsive grid override */}
      <style>{`
        @media (max-width: 1024px) {
          .about-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 3rem !important;
          }
        }
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
        @media (max-width: 1024px) {
          section#about-section {
            padding-top: var(--spacing-vertical-tablet) !important;
            padding-bottom: var(--spacing-vertical-tablet) !important;
          }
        }
        @media (max-width: 768px) {
          section#about-section {
            padding-top: var(--spacing-vertical-mobile) !important;
            padding-bottom: var(--spacing-vertical-mobile) !important;
          }
        }
      `}</style>
    </section>
  );
}
