import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function MagneticButton({
  as: Tag = "button",
  children,
  primary = false,
  style = {},
  ...rest
}) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [ripples, setRipples] = useState([]);

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * 0.28, y: y * 0.35 });
  };
  const handleLeave = () => setPos({ x: 0, y: 0 });

  const handleClick = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const id = Date.now();
    setRipples((r) => [...r, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
    setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 650);
    rest.onClick?.(e);
  };

  // `Tag` can be a plain DOM tag name ("button", "a") or a component
  // reference (e.g. react-router's <Link>). motion[Tag] only works for
  // string tags — for a component we have to wrap it with motion.create
  // (or the legacy motion() call for older framer-motion versions).
  const MotionTag = useMemo(() => {
    if (typeof Tag === "string") return motion[Tag] || motion.button;
    return typeof motion.create === "function" ? motion.create(Tag) : motion(Tag);
  }, [Tag]);

  return (
    <MotionTag
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...rest}
      onClick={handleClick}
      animate={{ x: pos.x, y: pos.y }}
      whileHover={{ y: pos.y - 3 }}
      transition={{ type: "spring", stiffness: 200, damping: 14 }}
      style={{
        position: "relative",
        overflow: "hidden",
        display: "inline-flex",
        alignItems: "center",
        gap: "0.5rem",
        padding: "0.75rem 1.5rem",
        borderRadius: 12,
        fontFamily: "var(--font-mono)",
        fontSize: "0.85rem",
        letterSpacing: "0.02em",
        cursor: "pointer",
        textDecoration: "none",
        border: primary ? "1px solid rgba(79,217,232,0.7)" : "1px solid rgba(255,255,255,0.14)",
        background: primary
          ? "linear-gradient(135deg, rgba(79,217,232,0.28), rgba(79,217,232,0.08))"
          : "rgba(255,255,255,0.05)",
        backdropFilter: "blur(14px)",
        color: primary ? "#eafcff" : "var(--text-primary)",
        boxShadow: primary
          ? "0 8px 30px -10px rgba(79,217,232,0.55), inset 0 0 0 1px rgba(255,255,255,0.05)"
          : "0 8px 24px -14px rgba(0,0,0,0.6)",
        ...style,
      }}
    >
      {children}
      {ripples.map((r) => (
        <span
          key={r.id}
          style={{
            position: "absolute", left: r.x, top: r.y, width: 10, height: 10,
            marginLeft: -5, marginTop: -5, borderRadius: "50%",
            background: "rgba(255,255,255,0.5)", pointerEvents: "none",
            animation: "btnRipple 0.65s ease-out forwards",
          }}
        />
      ))}
      <style>{`
        @keyframes btnRipple {
          from { transform: scale(0); opacity: 0.6; }
          to { transform: scale(22); opacity: 0; }
        }
      `}</style>
    </MotionTag>
  );
}
