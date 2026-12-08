import { useRef } from "react";
import { motion, useInView } from "framer-motion";

/* ── Tag / Badge ── */
export function Tag({ children, color = "ink" }) {
  const styles = {
    ink: { background: "#0A0A0A", color: "#F5F2EC" },
    rust: { background: "#C44B2B", color: "#fff" },
    sage: { background: "#4A6741", color: "#fff" },
    sand: { background: "#C8B89A", color: "#0A0A0A" },
  };
  return (
    <span
      style={{
        display: "inline-block",
        padding: "3px 10px",
        borderRadius: 2,
        fontSize: 11,
        fontWeight: 500,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        ...styles[color],
      }}
    >
      {children}
    </span>
  );
}

/* ── Divider ── */
export function Divider() {
  return <div style={{ height: 1, background: "#C8B89A", width: "100%" }} />;
}

/* ── Animated Fade-In ── */
export function FadeIn({ children, delay = 0, y = 20, className = "", style = {} }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/* ── Button ── */
export function Btn({ children, onClick, variant = "filled", small = false, fullWidth = false, type = "button" }) {
  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    cursor: "pointer",
    border: "none",
    fontFamily: "inherit",
    fontWeight: 500,
    letterSpacing: "0.02em",
    transition: "all 0.2s",
    borderRadius: 3,
    width: fullWidth ? "100%" : undefined,
    justifyContent: fullWidth ? "center" : undefined,
  };
  const sz = small ? { fontSize: 12, padding: "7px 16px" } : { fontSize: 14, padding: "11px 24px" };
  const variants = {
    filled: { background: "#0A0A0A", color: "#F5F2EC" },
    rust: { background: "#C44B2B", color: "#fff" },
    outline: { background: "transparent", color: "#0A0A0A", border: "1.5px solid #0A0A0A" },
    ghost: { background: "transparent", color: "#9B9186", border: "1px solid #C8B89A" },
    sage: { background: "#4A6741", color: "#fff" },
  };
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.02, opacity: 0.9 }}
      whileTap={{ scale: 0.97 }}
      style={{ ...base, ...sz, ...variants[variant] }}
    >
      {children}
    </motion.button>
  );
}

/* ── Input Field ── */
export function Field({ label, type = "text", name, value, onChange, placeholder, options, required }) {
  const inputStyle = {
    width: "100%",
    background: "#FDFAF5",
    border: "1px solid #C8B89A",
    borderRadius: 3,
    padding: "10px 14px",
    fontSize: 13,
    color: "#0A0A0A",
    fontFamily: "inherit",
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      {label && (
        <label style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "#9B9186" }}>
          {label}
          {required && <span style={{ color: "#C44B2B", marginLeft: 2 }}>*</span>}
        </label>
      )}
      {type === "select" ? (
        <select name={name} value={value} onChange={onChange} style={inputStyle}>
          {options?.map((o) => (
            <option key={o.value || o} value={o.value || o}>
              {o.label || o}
            </option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea name={name} value={value} onChange={onChange} placeholder={placeholder} rows={4} style={{ ...inputStyle, resize: "vertical" }} />
      ) : (
        <input type={type} name={name} value={value} onChange={onChange} placeholder={placeholder} required={required} style={inputStyle} />
      )}
    </div>
  );
}

/* ── Section Header ── */
export function SectionHeader({ tag, title, subtitle, tagColor = "ink" }) {
  return (
    <div style={{ marginBottom: "3rem" }}>
      <FadeIn>
        <Tag color={tagColor}>{tag}</Tag>
      </FadeIn>
      <FadeIn delay={0.1}>
        <h2
          style={{
            fontFamily: "Syne, sans-serif",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: "#0A0A0A",
            margin: "1rem 0 0.5rem",
            lineHeight: 1.1,
          }}
        >
          {title}
        </h2>
      </FadeIn>
      {subtitle && (
        <FadeIn delay={0.15}>
          <p style={{ fontSize: 16, color: "#9B9186", lineHeight: 1.7, maxWidth: 520 }}>{subtitle}</p>
        </FadeIn>
      )}
    </div>
  );
}
