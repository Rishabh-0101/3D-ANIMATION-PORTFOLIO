import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2, NotebookPen } from "lucide-react";
import Reveal from "./Reveal";
import Modal from "./Modal";
import { Field, TextInput, TextArea } from "./FormField";
import { usePortfolio } from "../context/PortfolioContext";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import PageBanner from "./PageBanner";

export default function Diary() {
  const { data, addItem, removeItem } = usePortfolio();
  const { t } = useLanguage();
  const { isAdmin } = useAuth();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", date: "", body: "" });

  const submit = (e) => {
    e.preventDefault();
    addItem("diary", form);
    setForm({ title: "", date: "", body: "" });
    setOpen(false);
  };

  const sorted = [...data.diary].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="page-fade-in section-page">
      <div className="container">
        <PageBanner src="/images/banner-diary.jpg" alt="" />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
          <Reveal>
            <span className="eyebrow">{t("diary.eyebrow")}</span>
            <h2 className="section-title">{t("diary.title")}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            {isAdmin && <button className="btn primary" onClick={() => setOpen(true)}><Plus size={15} /> New entry</button>}
          </Reveal>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginTop: "2.5rem", maxWidth: 760 }}>
          {sorted.map((d, i) => (
            <Reveal key={d.id} delay={i * 0.06}>
              <motion.div whileHover={{ x: 4 }} className="panel" style={{ padding: "1.3rem 1.5rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <NotebookPen size={15} color="var(--solder-amber)" />
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-secondary)" }}>{d.date}</span>
                  </div>
                  {isAdmin && (
                    <button onClick={() => removeItem("diary", d.id)} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}>
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
                <h4 style={{ margin: "0.6rem 0 0.4rem", fontFamily: "var(--font-display)" }}>{d.title}</h4>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", lineHeight: 1.7, margin: 0 }}>{d.body}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="New diary entry">
        <form onSubmit={submit}>
          <Field label="Title"><TextInput value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} required /></Field>
          <Field label="Date"><TextInput type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} required /></Field>
          <Field label="Entry"><TextArea rows={5} value={form.body} onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))} required /></Field>
          <button type="submit" className="btn primary" style={{ width: "100%", justifyContent: "center", marginTop: "0.5rem" }}>Save entry</button>
        </form>
      </Modal>
    </div>
  );
}
