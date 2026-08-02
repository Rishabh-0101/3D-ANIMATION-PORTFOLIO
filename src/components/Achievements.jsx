import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2, Award } from "lucide-react";
import Reveal from "./Reveal";
import Modal from "./Modal";
import { Field, TextInput, TextArea } from "./FormField";
import { usePortfolio } from "../context/PortfolioContext";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";

export default function Achievements() {
  const { data, addItem, removeItem } = usePortfolio();
  const { t } = useLanguage();
  const { isAdmin } = useAuth();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", org: "", date: "", desc: "" });

  const submit = (e) => {
    e.preventDefault();
    addItem("achievements", form);
    setForm({ title: "", org: "", date: "", desc: "" });
    setOpen(false);
  };

  return (
    <div className="page-fade-in section-page">
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
          <Reveal>
            <span className="eyebrow">{t("achievements.eyebrow")}</span>
            <h2 className="section-title">{t("achievements.title")}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            {isAdmin && <button className="btn primary" onClick={() => setOpen(true)}><Plus size={15} /> Add achievement</button>}
          </Reveal>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", gap: "1.25rem", marginTop: "2.5rem" }}>
          {data.achievements.map((a, i) => (
            <Reveal key={a.id} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -6, boxShadow: "0 18px 40px -20px rgba(79,217,232,0.35)" }}
                className="panel"
                style={{ padding: "1.5rem", height: "100%" }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ width: 38, height: 38, borderRadius: 8, background: "rgba(79,217,232,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Award size={18} color="var(--trace-cyan)" />
                  </div>
                  {isAdmin && (
                    <button onClick={() => removeItem("achievements", a.id)} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}>
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
                <h4 style={{ fontFamily: "var(--font-display)", margin: "0.9rem 0 0.3rem", fontSize: "1.05rem" }}>{a.title}</h4>
                <p style={{ margin: 0, fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--solder-amber)" }}>{a.org} · {a.date}</p>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.86rem", lineHeight: 1.65, marginTop: "0.7rem" }}>{a.desc}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Add achievement">
        <form onSubmit={submit}>
          <Field label="Title"><TextInput value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} required /></Field>
          <Field label="Organization"><TextInput value={form.org} onChange={(e) => setForm((f) => ({ ...f, org: e.target.value }))} /></Field>
          <Field label="Date (YYYY-MM)"><TextInput value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} /></Field>
          <Field label="Description"><TextArea value={form.desc} onChange={(e) => setForm((f) => ({ ...f, desc: e.target.value }))} /></Field>
          <button type="submit" className="btn primary" style={{ width: "100%", justifyContent: "center", marginTop: "0.5rem" }}>Add achievement</button>
        </form>
      </Modal>
    </div>
  );
}
