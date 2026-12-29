import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function GlowPhoto({ src, size = 180, alt = "Profile photo" }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 14 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 14 });

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleLeave = () => { mx.set(0); my.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: 900, width: size, height: size }}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "50%",
          rotateX,
          rotateY,
          position: "relative",
          cursor: "pointer",
        }}
        transition={{ type: "spring", stiffness: 220, damping: 16 }}
      >
        {/* glow halo behind photo */}
        <div
          style={{
            position: "absolute", inset: -14, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(79,217,232,0.55), rgba(79,217,232,0) 70%)",
            filter: "blur(6px)",
            animation: "glowPulse 3.2s ease-in-out infinite",
            pointerEvents: "none",
          }}
        />
        {/* outer border ring without blur overlay */}
        <div
          style={{
            position: "absolute", inset: -4, borderRadius: "50%",
            border: "1.5px solid rgba(79,217,232,0.55)",
            boxShadow: "0 0 40px -6px rgba(79,217,232,0.65), 0 20px 45px -15px rgba(0,0,0,0.7)",
            pointerEvents: "none",
          }}
        />
        {/* crisp image container */}
        <div
          style={{
            width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden",
            border: "2px solid rgba(10,14,20,0.6)",
            background: "linear-gradient(135deg, var(--bg-elevated), var(--bg-panel-raised))",
            position: "relative",
          }}
        >
          {src && (
            <img
              src={src}
              alt={alt}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center top",
                display: "block",
              }}
            />
          )}
        </div>
      </motion.div>

      <style>{`
        @keyframes glowPulse {
          0%, 100% { opacity: 0.55; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(1.06); }
        }
      `}</style>
    </motion.div>
  );
}
