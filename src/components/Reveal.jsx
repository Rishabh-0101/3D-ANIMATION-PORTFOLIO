import { useMemo } from "react";
import { motion } from "framer-motion";

export default function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
  as = "div",
  ...rest
}) {
  const MotionTag = useMemo(() => {
    if (typeof as === "string") return motion[as] || motion.div;
    return typeof motion.create === "function" ? motion.create(as) : motion(as);
  }, [as]);
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
