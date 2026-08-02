import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2, BadgeCheck, Expand } from "lucide-react";
import Reveal from "./Reveal";
import Modal from "./Modal";
import Lightbox from "./Lightbox";
import { Field, TextInput, ImageInput } from "./FormField";
import { usePortfolio } from "../context/PortfolioContext";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import PageBanner from "./PageBanner";

export default function Certificates() {
  const { data, addItem, removeItem } = usePortfolio();
  const { t } = useLanguage();
  const { isAdmin } = useAuth();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", issuer: "", date: "", image: "" });
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    addItem("certificates", form);
    setForm({ title: "", issuer: "", date: "", image: "" });
    setOpen(false);
  };

  return (
    <div className="page-fade-in section-page">
      <div className="container">
        <PageBanner src="/images/banner-certificates.jpg" alt="" />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
          <Reveal>
            <span className="eyebrow">{t("certificates.eyebrow")}</span>
            <h2 className="section-title">{t("certificates.title")}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            {isAdmin && <button className="btn primary" onClick={() => setOpen(true)}><Plus size={15} /> Add certificate</button>}
          </Reveal>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px,1fr))", gap: "1.25rem", marginTop: "2.5rem" }}>
          {data.certificates.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.06}>
              <motion.div whileHover={{ y: -6 }} className="panel" style={{ overflow: "hidden" }}>
                <div
                  onClick={() => c.image && setLightboxIndex(i)}
                  style={{
                    aspectRatio: "4/3",
                    background: c.image ? `url(${c.image}) center/cover` : "linear-gradient(135deg, var(--bg-elevated), var(--bg-panel-raised))",
                    display: "flex", alignItems: "center", justifyContent: "center", position: "relative",
                    cursor: c.image ? "zoom-in" : "default",
                  }}
                >
                  {!c.image && <BadgeCheck size={28} color="var(--text-muted)" />}
                  {c.image && (
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg, rgba(0,0,0,0.35), transparent 40%)", opacity: 0, transition: "opacity 0.2s" }} className="cert-hover-scrim">
                      <Expand size={18} color="#fff" style={{ position: "absolute", bottom: 10, right: 10 }} />
                    </div>
                  )}
                  {isAdmin && (
                    <button
                      onClick={(e) => { e.stopPropagation(); removeItem("certificates", c.id); }}
                      style={{ position: "absolute", top: 8, right: 8, background: "rgba(10,14,20,0.7)", border: "none", borderRadius: 6, padding: 5, color: "var(--text-secondary)", cursor: "pointer" }}
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
                <div style={{ padding: "1rem 1.1rem" }}>
                  <h4 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: "0.98rem" }}>{c.title}</h4>
                  <p style={{ margin: "0.3rem 0 0", fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-secondary)" }}>{c.issuer} · {c.date}</p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Add certificate">
        <form onSubmit={submit}>
          <Field label="Certificate image"><ImageInput value={form.image} onChange={(v) => setForm((f) => ({ ...f, image: v }))} /></Field>
          <Field label="Title"><TextInput value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} required /></Field>
          <Field label="Issuer"><TextInput value={form.issuer} onChange={(e) => setForm((f) => ({ ...f, issuer: e.target.value }))} /></Field>
          <Field label="Date (YYYY-MM)"><TextInput value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} /></Field>
          <button type="submit" className="btn primary" style={{ width: "100%", justifyContent: "center", marginTop: "0.5rem" }}>Add certificate</button>
        </form>
      </Modal>

      <Lightbox
        items={data.certificates}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />

      <style>{`
        .panel:hover .cert-hover-scrim { opacity: 1 !important; }
      `}</style>
    </div>
  );
}
