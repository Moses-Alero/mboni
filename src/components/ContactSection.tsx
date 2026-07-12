// ---------------------------------------------------------------------------
// ContactSection.tsx — Premium editorial contact section
// Design System v1.0 compliant
// ---------------------------------------------------------------------------
import { useState } from "react";
import { motion } from "framer-motion";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface ContactSectionProps {
  label: string;
  heading: string;
  description: string;
  location: string;
  email: string;
  ctaText: string;
}

// ---------------------------------------------------------------------------
// Animation variants
// ---------------------------------------------------------------------------
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay },
  }),
};

// ---------------------------------------------------------------------------
// Animated underline input
// ---------------------------------------------------------------------------
function UnderlineInput({
  label: inputLabel,
  type = "text",
  multiline = false,
  delay = 0,
}: {
  label: string;
  type?: string;
  multiline?: boolean;
  delay?: number;
}) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");

  const Tag = multiline ? "textarea" : "input";

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      custom={delay}
      style={{ position: "relative", marginBottom: "2.5rem" }}
    >
      {/* Label */}
      <label
        style={{
          display: "block",
          fontFamily: "var(--font-body)",
          fontSize: "0.8125rem",
          fontWeight: 500,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: focused || value ? "var(--color-gold)" : "var(--color-ink-muted)",
          marginBottom: "0.75rem",
          transition: "color 0.3s ease",
        }}
      >
        {inputLabel}
      </label>

      {/* Input */}
      <Tag
        type={multiline ? undefined : type}
        rows={multiline ? 4 : undefined}
        value={value}
        onChange={(e: any) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          display: "block",
          width: "100%",
          fontFamily: "var(--font-body)",
          fontSize: "1rem",
          fontWeight: 400,
          color: "var(--color-ink)",
          background: "transparent",
          border: "none",
          borderBottom: "1px solid var(--color-divider)",
          padding: "0 0 0.75rem 0",
          outline: "none",
          resize: multiline ? "vertical" : "none",
          lineHeight: 1.6,
          transition: "border-color 0.3s ease",
        }}
      />

      {/* Animated gold underline */}
      <motion.div
        animate={{
          scaleX: focused || value ? 1 : 0,
          backgroundColor: "var(--color-gold)",
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "1px",
          background: "var(--color-gold)",
          transformOrigin: "left center",
          transform: "scaleX(0)",
        }}
      />
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Info block — label + value + divider
// ---------------------------------------------------------------------------
function InfoBlock({
  label,
  value,
  delay,
  last = false,
}: {
  label: string;
  value: string;
  delay: number;
  last?: boolean;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      custom={delay}
      style={{
        paddingBottom: last ? 0 : "2rem",
        marginBottom: last ? 0 : "2rem",
        borderBottom: last ? "none" : "1px solid var(--color-divider)",
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "0.6875rem",
          fontWeight: 500,
          letterSpacing: "0.25em",
          textTransform: "uppercase",
          color: "var(--color-gold)",
          margin: 0,
          marginBottom: "0.75rem",
        }}
      >
        {label}
      </p>
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "1rem",
          fontWeight: 400,
          lineHeight: 1.6,
          color: "var(--color-ink-secondary)",
          margin: 0,
        }}
      >
        {value}
      </p>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// ContactSection — main export
// ---------------------------------------------------------------------------
export default function ContactSection({
  label,
  heading,
  description,
  location,
  email,
  ctaText,
}: ContactSectionProps) {
  return (
    <section
      style={{
        position: "relative",
        backgroundColor: "var(--color-bg-primary)",
        paddingTop: "3rem",
        paddingBottom: "var(--spacing-vertical-desktop)",
        overflow: "hidden",
      }}
    >
      {/* Faint grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.02) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Soft radial gradient */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          right: 0,
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(circle at bottom right, rgba(201,165,106,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div className="container-wide" style={{ position: "relative", zIndex: 1 }}>
        {/* ============================================================ */}
        {/* Header                                                       */}
        {/* ============================================================ */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          custom={0}
          style={{ marginBottom: "5rem", maxWidth: "600px" }}
        >
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.8125rem",
              fontWeight: 500,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "var(--color-gold)",
              margin: 0,
              marginBottom: "1rem",
            }}
          >
            {label}
          </p>

          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.25rem, 5vw, 4rem)",
              fontWeight: 500,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "var(--color-ink)",
              margin: 0,
              marginBottom: "1.5rem",
            }}
          >
            {heading}
          </h2>

          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "1.125rem",
              fontWeight: 400,
              lineHeight: 1.7,
              color: "var(--color-ink-secondary)",
              margin: 0,
              maxWidth: "520px",
            }}
          >
            {description}
          </p>
        </motion.div>

        {/* ============================================================ */}
        {/* Two-column layout                                            */}
        {/* ============================================================ */}
        <div
          className="contact-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "30% 70%",
            gap: "5rem",
          }}
        >
          {/* ======================================================== */}
          {/* Left — contact info                                       */}
          {/* ======================================================== */}
          <div>
            <InfoBlock label="LOCATION" value={location} delay={0.1} />
            <InfoBlock label="EMAIL" value={email} delay={0.2} last />
          </div>

          {/* ======================================================== */}
          {/* Right — form                                              */}
          {/* ======================================================== */}
          <div>
            <UnderlineInput label="Name" delay={0.15} />
            <UnderlineInput label="Email" type="email" delay={0.25} />
            <UnderlineInput label="Message" multiline delay={0.35} />

            {/* Button */}
            <motion.button
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              custom={0.5}
              type="submit"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                fontFamily: "var(--font-body)",
                fontSize: "0.8125rem",
                fontWeight: 500,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "var(--color-ink)",
                background: "transparent",
                border: "1px solid var(--color-gold)",
                borderRadius: "var(--radius-button)",
                padding: "0.85rem 2rem",
                cursor: "pointer",
                transition: "all 300ms ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--color-gold)";
                e.currentTarget.style.color = "var(--color-white)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--color-ink)";
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                {ctaText}
                <motion.span
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  style={{ fontSize: "1.1em", lineHeight: 1 }}
                >
                  &rarr;
                </motion.span>
              </span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 1024px) {
          section {
            padding-bottom: var(--spacing-vertical-tablet) !important;
          }
          .contact-grid {
            gap: 3rem !important;
          }
        }
        @media (max-width: 768px) {
          section {
            padding-bottom: var(--spacing-vertical-mobile) !important;
          }
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
      `}</style>
    </section>
  );
}
