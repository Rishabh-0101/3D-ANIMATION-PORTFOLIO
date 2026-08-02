import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";

export default function Lightbox({ items, index, onClose, onIndexChange }) {
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragState = useRef(null);
  const open = index != null;

  const reset = useCallback(() => { setScale(1); setPan({ x: 0, y: 0 }); }, []);

  const go = useCallback((delta) => {
    if (index == null) return;
    reset();
    const next = (index + delta + items.length) % items.length;
    onIndexChange(next);
  }, [index, items.length, onIndexChange, reset]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, go]);

  useEffect(() => { reset(); }, [index, reset]);

  if (!open) return null;
  const current = items[index];

  const handleWheel = (e) => {
    e.preventDefault();
    setScale((s) => Math.min(4, Math.max(1, s - e.deltaY * 0.0015)));
  };

  const handleDoubleClick = () => setScale((s) => (s > 1 ? 1 : 2.2));

  const handlePointerDown = (e) => {
    if (scale <= 1) return;
    dragState.current = { startX: e.clientX, startY: e.clientY, panX: pan.x, panY: pan.y };
  };
  const handlePointerMove = (e) => {
    if (!dragState.current) return;
    const dx = e.clientX - dragState.current.startX;
    const dy = e.clientY - dragState.current.startY;
    setPan({ x: dragState.current.panX + dx, y: dragState.current.panY + dy });
  };
  const handlePointerUp = () => { dragState.current = null; };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: "fixed", inset: 0, zIndex: 500,
          background: "rgba(4,6,9,0.88)", backdropFilter: "blur(14px)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
      >
        <button
          onClick={onClose}
          style={{ position: "absolute", top: 18, right: 18, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 10, padding: 10, color: "#fff", cursor: "pointer", zIndex: 2 }}
        >
          <X size={20} />
        </button>

        <div style={{ position: "absolute", top: 18, left: 18, display: "flex", gap: 8, zIndex: 2 }}>
          <IconBtn onClick={(e) => { e.stopPropagation(); setScale((s) => Math.min(4, s + 0.4)); }}><ZoomIn size={16} /></IconBtn>
          <IconBtn onClick={(e) => { e.stopPropagation(); setScale((s) => Math.max(1, s - 0.4)); }}><ZoomOut size={16} /></IconBtn>
        </div>

        {items.length > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); go(-1); }}
              style={{ ...navBtnStyle, left: 14 }}
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); go(1); }}
              style={{ ...navBtnStyle, right: 14 }}
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}

        <motion.div
          key={current.id}
          onClick={(e) => e.stopPropagation()}
          onWheel={handleWheel}
          onDoubleClick={handleDoubleClick}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{
            maxWidth: "88vw", maxHeight: "82vh", display: "flex", flexDirection: "column",
            alignItems: "center", gap: 12, cursor: scale > 1 ? "grab" : "zoom-in",
          }}
        >
          {current.image ? (
            <img
              src={current.image}
              alt={current.title || current.caption || "preview"}
              draggable={false}
              style={{
                maxWidth: "88vw", maxHeight: "70vh", borderRadius: 10,
                transform: `scale(${scale}) translate(${pan.x / scale}px, ${pan.y / scale}px)`,
                transition: dragState.current ? "none" : "transform 0.15s ease-out",
                boxShadow: "0 40px 100px -30px rgba(0,0,0,0.8)",
                userSelect: "none",
              }}
            />
          ) : (
            <div style={{ width: 400, height: 300, borderRadius: 10, background: "var(--bg-panel-raised)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)" }}>
              no image
            </div>
          )}
          <div style={{ color: "rgba(255,255,255,0.8)", fontFamily: "var(--font-mono)", fontSize: "0.8rem", textAlign: "center" }}>
            {current.title || current.caption}
            {items.length > 1 && <span style={{ color: "rgba(255,255,255,0.4)", marginLeft: 10 }}>{index + 1} / {items.length}</span>}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

const navBtnStyle = {
  position: "absolute", top: "50%", transform: "translateY(-50%)",
  background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)",
  borderRadius: "50%", width: 44, height: 44, color: "#fff", cursor: "pointer",
  display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2,
};

function IconBtn({ children, onClick }) {
  return (
    <button onClick={onClick} style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8, padding: 9, color: "#fff", cursor: "pointer" }}>
      {children}
    </button>
  );
}
