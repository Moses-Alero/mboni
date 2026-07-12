// ---------------------------------------------------------------------------
// ContactPage.tsx — Dedicated contact page with premium editorial form
// Design System v1.0 compliant
// ---------------------------------------------------------------------------
import { useState } from "react";
import { motion } from "framer-motion";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface ContactPageProps {
  label: string;
  heading: string;
  description: string;
  formIntro: string;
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
// Info block — gold label + value + thin divider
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
// Styled input field — cream bg, rounded, gold focus
// ---------------------------------------------------------------------------
function FormInput({
  label: inputLabel,
  type = "text",
  multiline = false,
  placeholder = "",
  delay = 0,
}: {
  label: string;
  type?: string;
  multiline?: boolean;
  placeholder?: string;
  delay?: number;
}) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");
  const active = focused || value.length > 0;

  const Tag = multiline ? "textarea" : "input";

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      custom={delay}
      style={{ marginBottom: "1.75rem" }}
    >
      <label
        style={{
          display: "block",
          fontFamily: "var(--font-body)",
          fontSize: "0.8125rem",
          fontWeight: 500,
          letterSpacing: "0.04em",
          color: active ? "var(--color-gold)" : "var(--color-ink-muted)",
          marginBottom: "0.5rem",
          transition: "color 0.3s ease",
        }}
      >
        {inputLabel}
      </label>

      <Tag
        type={multiline ? undefined : type}
        rows={multiline ? 6 : undefined}
        placeholder={placeholder}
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
          backgroundColor: "var(--color-bg-secondary)",
          border: active
            ? "1px solid var(--color-gold)"
            : "1px solid var(--color-border)",
          borderRadius: "8px",
          padding: "0.9rem 1rem",
          outline: "none",
          resize: multiline ? "vertical" : "none",
          lineHeight: 1.6,
          transition: "border-color 0.3s ease, box-shadow 0.3s ease",
          boxShadow: active ? "0 0 0 3px rgba(201,165,106,0.08)" : "none",
        }}
      />
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// ContactPage — main export
// ---------------------------------------------------------------------------
export default function ContactPage({
  label,
  heading,
  description,
  formIntro,
  location,
  email,
  ctaText,
}: ContactPageProps) {
  return (
    <section
      style={{
        position: "relative",
        backgroundColor: "var(--color-bg-primary)",
        paddingTop: "8rem",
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
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle at bottom right, rgba(201,165,106,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div className="container-wide" style={{ position: "relative", zIndex: 1 }}>
        {/* ============================================================ */}
        {/* Two-column layout                                            */}
        {/* ============================================================ */}
        <div
          className="contact-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "40% 60%",
            gap: "5rem",
          }}
        >
          {/* ======================================================== */}
          {/* Left column                                              */}
          {/* ======================================================== */}
          <div>
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.1}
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
            </motion.h2>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.15}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "1.125rem",
                fontWeight: 400,
                lineHeight: 1.7,
                color: "var(--color-ink-secondary)",
                margin: 0,
                marginBottom: "3rem",
                maxWidth: "420px",
              }}
            >
              {description}
            </motion.p>

            <InfoBlock label="LOCATION" value={location} delay={0.2} />
            <InfoBlock label="EMAIL" value={email} delay={0.3} last />
          </div>

          {/* ======================================================== */}
          {/* Right column                                             */}
          {/* ======================================================== */}
          <div
            style={{
              paddingLeft: "3rem",
              borderLeft: "1px solid var(--color-divider)",
              display: "flex",
              flexDirection: "column",
            }}
            className="contact-right"
          >
            {/* Form wrapper — constrained width with whitespace on right */}
            <div
              style={{
                width: "100%",
                maxWidth: "600px",
              }}
            >
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.2}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "1.0625rem",
                fontWeight: 400,
                lineHeight: 1.7,
                color: "var(--color-ink-secondary)",
                margin: 0,
                marginBottom: "2.5rem",
              }}
            >
              {formIntro}
            </motion.p>

            <FormInput label="Name" placeholder="Your name" delay={0.3} />
            <FormInput
              label="Email"
              type="email"
              placeholder="your@email.com"
              delay={0.4}
            />
            <FormInput
              label="Message"
              multiline
              placeholder="Write your message..."
              delay={0.5}
            />

            {/* Submit button */}
            <motion.button
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.65}
              type="submit"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                fontFamily: "var(--font-body)",
                fontSize: "0.875rem",
                fontWeight: 500,
                letterSpacing: "0.08em",
                color: "var(--color-white)",
                backgroundColor: "var(--color-gold)",
                border: "none",
                borderRadius: "8px",
                padding: "0.95rem 2.25rem",
                cursor: "pointer",
                marginTop: "0.5rem",
                width: "auto",
                transition: "transform 0.3s ease, background-color 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.backgroundColor = "var(--color-gold-hover)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.backgroundColor = "var(--color-gold)";
              }}
            >
              {ctaText}
            </motion.button>
            </div>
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
          .contact-right {
            padding-left: 2rem !important;
          }
        }
        @media (max-width: 768px) {
          section {
            padding-top: 6rem !important;
            padding-bottom: var(--spacing-vertical-mobile) !important;
          }
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .contact-right {
            padding-left: 0 !important;
            border-left: none !important;
          }
        }
      `}</style>
    </section>
  );
}
