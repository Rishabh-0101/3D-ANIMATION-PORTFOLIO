import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2, Trophy } from "lucide-react";
import Reveal from "./Reveal";
import Modal from "./Modal";
import { Field, TextInput, TextArea } from "./FormField";
import { usePortfolio } from "../context/PortfolioContext";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";

export default function Hackathons() {
  const { data, addItem, removeItem } = usePortfolio();
  const { t } = useLanguage();
  const { isAdmin } = useAuth();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", role: "", result: "", date: "", desc: "" });

  const submit = (e) => {
    e.preventDefault();
    addItem("hackathons", form);
    setForm({ name: "", role: "", result: "", date: "", desc: "" });
    setOpen(false);
  };

  const sorted = [...data.hackathons].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="page-fade-in section-page">
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
          <Reveal>
            <span className="eyebrow">{t("hackathons.eyebrow")}</span>
            <h2 className="section-title">{t("hackathons.title")}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            {isAdmin && <button className="btn primary" onClick={() => setOpen(true)}><Plus size={15} /> Add event</button>}
          </Reveal>
        </div>

        <div style={{ marginTop: "2.75rem", position: "relative" }}>
          <div style={{ position: "absolute", left: 15, top: 6, bottom: 6, width: 1, background: "var(--line-hairline-strong)" }} className="timeline-rail" />
          {sorted.map((h, i) => (
            <Reveal key={h.id} delay={i * 0.07}>
              <div style={{ display: "flex", gap: "1.25rem", marginBottom: "1.75rem", position: "relative" }}>
                <div style={{ flexShrink: 0, width: 32, height: 32, borderRadius: "50%", background: "var(--bg-panel-raised)", border: "1px solid var(--trace-cyan)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1 }}>
                  <Trophy size={14} color="var(--trace-cyan)" />
                </div>
                <motion.div whileHover={{ x: 4 }} className="panel" style={{ padding: "1.1rem 1.4rem", flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                    <h4 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: "1.02rem" }}>{h.name}</h4>
                    {isAdmin && (
                      <button onClick={() => removeItem("hackathons", h.id)} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}>
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "0.5rem 0" }}>
                    <span className="tag-chip">{h.role}</span>
                    <span className="tag-chip" style={{ color: "var(--signal-lime)", borderColor: "rgba(182,255,106,0.35)" }}>{h.result}</span>
                    <span className="tag-chip">{h.date}</span>
                  </div>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", lineHeight: 1.6, margin: 0 }}>{h.desc}</p>
                </motion.div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Add hackathon / event">
        <form onSubmit={submit}>
          <Field label="Event name"><TextInput value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required /></Field>
          <Field label="Your role"><TextInput value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))} /></Field>
          <Field label="Result"><TextInput value={form.result} onChange={(e) => setForm((f) => ({ ...f, result: e.target.value }))} /></Field>
          <Field label="Date (YYYY-MM)"><TextInput value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} /></Field>
          <Field label="Description"><TextArea value={form.desc} onChange={(e) => setForm((f) => ({ ...f, desc: e.target.value }))} /></Field>
          <button type="submit" className="btn primary" style={{ width: "100%", justifyContent: "center", marginTop: "0.5rem" }}>Add event</button>
        </form>
      </Modal>
    </div>
  );
}
