import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2, ImageOff } from "lucide-react";
import Reveal from "./Reveal";
import Modal from "./Modal";
import Lightbox from "./Lightbox";
import { Field, TextInput, ImageInput } from "./FormField";
import { usePortfolio } from "../context/PortfolioContext";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import PageBanner from "./PageBanner";

export default function Gallery() {
  const { data, addItem, removeItem } = usePortfolio();
  const { t } = useLanguage();
  const { isAdmin } = useAuth();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ caption: "", image: "" });
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    addItem("gallery", form);
    setForm({ caption: "", image: "" });
    setOpen(false);
  };

  return (
    <div className="page-fade-in section-page">
      <div className="container">
        <PageBanner src="/images/banner-gallery.jpg" alt="" />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
          <Reveal>
            <span className="eyebrow">{t("gallery.eyebrow")}</span>
            <h2 className="section-title">{t("gallery.title")}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            {isAdmin && <button className="btn primary" onClick={() => setOpen(true)}><Plus size={15} /> Add photo</button>}
          </Reveal>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px,1fr))", gap: "1rem", marginTop: "2.5rem" }}>
          {data.gallery.map((g, i) => (
            <Reveal key={g.id} delay={i * 0.05}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="panel"
                style={{ overflow: "hidden", position: "relative", aspectRatio: "4/3", cursor: g.image ? "zoom-in" : "default" }}
                onClick={() => g.image && setLightboxIndex(i)}
              >
                <div
                  style={{
                    width: "100%", height: "100%",
                    background: g.image ? `url(${g.image}) center/cover` : "linear-gradient(135deg, var(--bg-elevated), var(--bg-panel-raised))",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}
                >
                  {!g.image && <ImageOff size={22} color="var(--text-muted)" />}
                </div>
                <div style={{ position: "absolute", inset: "auto 0 0 0", padding: "0.6rem 0.8rem", background: "linear-gradient(0deg, rgba(6,9,13,0.85), transparent)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem" }}>{g.caption}</span>
                  {isAdmin && (
                    <button onClick={(e) => { e.stopPropagation(); removeItem("gallery", g.id); }} style={{ background: "none", border: "none", color: "var(--text-secondary)", cursor: "pointer" }}>
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Add campus photo">
        <form onSubmit={submit}>
          <Field label="Photo"><ImageInput value={form.image} onChange={(v) => setForm((f) => ({ ...f, image: v }))} /></Field>
          <Field label="Caption"><TextInput value={form.caption} onChange={(e) => setForm((f) => ({ ...f, caption: e.target.value }))} required /></Field>
          <button type="submit" className="btn primary" style={{ width: "100%", justifyContent: "center", marginTop: "0.5rem" }}>Add photo</button>
        </form>
      </Modal>

      <Lightbox
        items={data.gallery}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />
    </div>
  );
}
