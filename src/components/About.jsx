import { useState } from "react";
import { Pencil, MapPin, Mail, Phone, GraduationCap, Hash } from "lucide-react";
import Reveal from "./Reveal";
import Modal from "./Modal";
import GlowPhoto from "./GlowPhoto";
import { Field, TextInput, TextArea, ImageInput } from "./FormField";
import { usePortfolio } from "../context/PortfolioContext";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";

export default function About() {
  const { data, updateProfile } = usePortfolio();
  const { t } = useLanguage();
  const { isAdmin } = useAuth();
  const { profile } = data;
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(profile);

  const startEdit = () => { setForm(profile); setOpen(true); };
  const save = (e) => { e.preventDefault(); updateProfile(form); setOpen(false); };

  return (
    <div className="page-fade-in section-page">
      <div className="container">
        <Reveal>
          <span className="eyebrow">{t("about.eyebrow")}</span>
          <h2 className="section-title">{t("about.title")}</h2>
        </Reveal>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0,260px) 1fr",
            gap: "clamp(1.5rem,4vw,3rem)",
            marginTop: "2.5rem",
            alignItems: "start",
          }}
          className="about-grid"
        >
          <Reveal delay={0.05}>
            <div className="panel" style={{ padding: "1.75rem 1.25rem", display: "flex", flexDirection: "column", alignItems: "center" }}>
              <GlowPhoto src={profile.photo} size={190} alt={profile.name} />
              <div style={{ marginTop: "1.4rem", width: "100%", display: "flex", flexDirection: "column", gap: "0.55rem" }}>
                <InfoRow icon={<GraduationCap size={14} />} text={profile.college} />
                <InfoRow icon={<Hash size={14} />} text={profile.rollNo} />
                <InfoRow icon={<MapPin size={14} />} text={profile.location} />
                <InfoRow icon={<Mail size={14} />} text={profile.email} />
                <InfoRow icon={<Phone size={14} />} text={profile.phone} />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="panel" style={{ padding: "clamp(1.5rem,3vw,2.25rem)", height: "100%" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
                <h3 style={{ fontFamily: "var(--font-display)", margin: 0, fontSize: "1.4rem" }}>{profile.name}</h3>
                {isAdmin && (
                  <button className="btn" onClick={startEdit} style={{ padding: "0.4rem 0.7rem" }}>
                    <Pencil size={13} /> Edit
                  </button>
                )}
              </div>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.75, marginTop: "1rem" }}>{profile.bio}</p>
              <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", marginTop: "1.2rem" }}>
                <span className="tag-chip">{profile.branch}</span>
                <span className="tag-chip">{profile.year}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Edit profile">
        <form onSubmit={save}>
          <Field label="Photo">
            <ImageInput value={form.photo} onChange={(v) => setForm((f) => ({ ...f, photo: v }))} />
          </Field>
          <Field label="Full name">
            <TextInput value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
          </Field>
          <Field label="Branch">
            <TextInput value={form.branch} onChange={(e) => setForm((f) => ({ ...f, branch: e.target.value }))} />
          </Field>
          <Field label="College / Institute">
            <TextInput value={form.college} onChange={(e) => setForm((f) => ({ ...f, college: e.target.value }))} />
          </Field>
          <Field label="Year">
            <TextInput value={form.year} onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))} />
          </Field>
          <Field label="Roll number">
            <TextInput value={form.rollNo} onChange={(e) => setForm((f) => ({ ...f, rollNo: e.target.value }))} />
          </Field>
          <Field label="Tagline">
            <TextInput value={form.tagline} onChange={(e) => setForm((f) => ({ ...f, tagline: e.target.value }))} />
          </Field>
          <Field label="Bio">
            <TextArea value={form.bio} onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))} />
          </Field>
          <Field label="Location">
            <TextInput value={form.location} onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))} />
          </Field>
          <Field label="Email">
            <TextInput value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
          </Field>
          <Field label="Phone">
            <TextInput value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
          </Field>
          <button type="submit" className="btn primary" style={{ width: "100%", justifyContent: "center", marginTop: "0.5rem" }}>
            Save changes
          </button>
        </form>
      </Modal>

      <style>{`
        @media (max-width: 720px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

function InfoRow({ icon, text }) {
  if (!text) return null;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--text-secondary)", fontSize: "0.82rem" }}>
      <span style={{ color: "var(--trace-cyan)" }}>{icon}</span>
      <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{text}</span>
    </div>
  );
}
