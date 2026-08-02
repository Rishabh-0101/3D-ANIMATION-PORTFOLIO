import { motion } from "framer-motion";

/* A small, attractive top-center banner image used to open a page —
   glass ring, glow, gentle float + hover lift. Purely decorative. */
export default function PageBanner({ src, alt = "" }) {
  if (!src) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: -16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{ display: "flex", justifyContent: "center", marginBottom: "1.75rem" }}
    >
      <motion.div
        whileHover={{ y: -4, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
        style={{
          position: "relative",
          width: "min(260px, 70vw)",
          borderRadius: 20,
          overflow: "hidden",
          border: "1px solid rgba(79,217,232,0.4)",
          boxShadow: "0 0 40px -8px rgba(79,217,232,0.55), 0 24px 50px -20px rgba(0,0,0,0.75)",
          background: "rgba(255,255,255,0.03)",
          backdropFilter: "blur(6px)",
        }}
      >
        <img
          src={src}
          alt={alt}
          style={{ width: "100%", height: 180, objectFit: "cover", display: "block" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(10,14,20,0) 55%, rgba(10,14,20,0.55) 100%)",
            pointerEvents: "none",
          }}
        />
      </motion.div>
    </motion.div>
  );
}
