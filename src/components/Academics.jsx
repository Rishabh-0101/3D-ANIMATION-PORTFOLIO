import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar } from "recharts";
import { Plus, Trash2 } from "lucide-react";
import Reveal from "./Reveal";
import Modal from "./Modal";
import { Field, TextInput } from "./FormField";
import { usePortfolio } from "../context/PortfolioContext";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import PageBanner from "./PageBanner";

export default function Academics() {
  const { data, updateAcademics } = usePortfolio();
  const { t } = useLanguage();
  const { isAdmin } = useAuth();
  const { academics } = data;
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ label: "", sgpa: "", year: "" });

  const addSemester = (e) => {
    e.preventDefault();
    const sem = { id: `s${Date.now()}`, label: form.label, sgpa: parseFloat(form.sgpa), year: form.year };
    const semesters = [...academics.semesters, sem];
    const cgpa = (semesters.reduce((a, s) => a + s.sgpa, 0) / semesters.length).toFixed(2);
    updateAcademics({ semesters, cgpa: parseFloat(cgpa) });
    setForm({ label: "", sgpa: "", year: "" });
    setOpen(false);
  };

  const removeSemester = (id) => {
    const semesters = academics.semesters.filter((s) => s.id !== id);
    const cgpa = semesters.length ? (semesters.reduce((a, s) => a + s.sgpa, 0) / semesters.length).toFixed(2) : 0;
    updateAcademics({ semesters, cgpa: parseFloat(cgpa) });
  };

  return (
    <div className="page-fade-in section-page">
      <div className="container">
        <PageBanner src="/images/banner-academics.jpg" alt="" />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
          <Reveal>
            <span className="eyebrow">{t("academics.eyebrow")}</span>
            <h2 className="section-title">{t("academics.title")}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            {isAdmin && (
              <button className="btn primary" onClick={() => setOpen(true)}>
                <Plus size={15} /> Add semester
              </button>
            )}
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "2rem" }}>
            <StatCard label="CGPA" value={academics.cgpa} accent="var(--trace-cyan)" />
            <StatCard label="Semesters logged" value={academics.semesters.length} accent="var(--solder-amber)" />
            <StatCard
              label="Latest SGPA"
              value={academics.semesters[academics.semesters.length - 1]?.sgpa ?? "—"}
              accent="var(--signal-lime)"
            />
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: "1.5rem", marginTop: "2.5rem" }} className="academics-grid">
          <Reveal delay={0.1}>
            <div className="panel" style={{ padding: "1.5rem", height: 320 }}>
              <p className="eyebrow" style={{ marginBottom: "1rem" }}>{t("academics.sgpaLabel")}</p>
              <ResponsiveContainer width="100%" height="85%">
                <LineChart data={academics.semesters}>
                  <CartesianGrid stroke="var(--line-hairline)" vertical={false} />
                  <XAxis dataKey="label" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis domain={[6, 10]} stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} width={28} />
                  <Tooltip contentStyle={{ background: "var(--bg-elevated)", border: "1px solid var(--line-hairline-strong)", borderRadius: 8, fontSize: 12 }} />
                  <Line type="monotone" dataKey="sgpa" stroke="var(--trace-cyan)" strokeWidth={2.5} dot={{ r: 4, fill: "#4fd9e8" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="panel" style={{ padding: "1.5rem", height: 320 }}>
              <p className="eyebrow" style={{ marginBottom: "1rem" }}>{t("academics.ygpaLabel")}</p>
              <ResponsiveContainer width="100%" height="85%">
                <BarChart data={academics.yearly}>
                  <CartesianGrid stroke="var(--line-hairline)" vertical={false} />
                  <XAxis dataKey="label" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis domain={[6, 10]} stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} width={28} />
                  <Tooltip contentStyle={{ background: "var(--bg-elevated)", border: "1px solid var(--line-hairline-strong)", borderRadius: 8, fontSize: 12 }} />
                  <Bar dataKey="ygpa" fill="var(--solder-amber)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="panel" style={{ marginTop: "1.5rem", padding: "0.5rem 0" }}>
            {academics.semesters.map((s) => (
              <div key={s.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.7rem 1.25rem", borderBottom: "1px solid var(--line-hairline)", fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>
                <span>{s.label} <span className="tag-chip" style={{ marginLeft: 8 }}>{s.year}</span></span>
                <span style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <b style={{ color: "var(--trace-cyan)" }}>{s.sgpa.toFixed(2)}</b>
                  {isAdmin && (
                    <button onClick={() => removeSemester(s.id)} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}>
                      <Trash2 size={14} />
                    </button>
                  )}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Add semester result">
        <form onSubmit={addSemester}>
          <Field label="Semester label (e.g. Sem 7)">
            <TextInput value={form.label} onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))} required />
          </Field>
          <Field label="SGPA">
            <TextInput type="number" step="0.01" min="0" max="10" value={form.sgpa} onChange={(e) => setForm((f) => ({ ...f, sgpa: e.target.value }))} required />
          </Field>
          <Field label="Academic year (e.g. Y4)">
            <TextInput value={form.year} onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))} />
          </Field>
          <button type="submit" className="btn primary" style={{ width: "100%", justifyContent: "center", marginTop: "0.5rem" }}>
            Add semester
          </button>
        </form>
      </Modal>

      <style>{`
        @media (max-width: 800px) {
          .academics-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

function StatCard({ label, value, accent }) {
  return (
    <div className="panel" style={{ padding: "1.1rem 1.4rem", minWidth: 160, flex: "1 1 160px" }}>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-secondary)", letterSpacing: "0.04em" }}>{label}</div>
      <div style={{ fontFamily: "var(--font-display)", fontSize: "2.1rem", fontWeight: 700, color: accent }}>{value}</div>
    </div>
  );
}
