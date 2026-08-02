import { useState } from "react";
import { motion } from "framer-motion";
import { Link2, Plus, Trash2, Mail, MapPin, Phone } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram, FaXTwitter, FaCode } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import Reveal from "../components/Reveal";
import Modal from "../components/Modal";
import { Field, TextInput } from "../components/FormField";
import { usePortfolio } from "../context/PortfolioContext";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import PageBanner from "../components/PageBanner";

const ICONS = {
  github: FaGithub,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  twitter: FaXTwitter,
  mail: MdEmail,
  code: FaCode,
};

export default function Contact() {
  const { data, addItem, removeItem } = usePortfolio();
  const { t } = useLanguage();
  const { isAdmin } = useAuth();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ label: "", url: "", icon: "link" });

  const submit = (e) => {
    e.preventDefault();
    addItem("socials", form);
    setForm({ label: "", url: "", icon: "link" });
    setOpen(false);
  };

  return (
    <div className="page-fade-in section-page">
      <div className="container" style={{ padding: 0 }}>
        <PageBanner src="/images/banner-contact.jpg" alt="" />
        <Reveal>
          <span className="eyebrow">{t("contact.eyebrow")}</span>
          <h2 className="section-title">{t("contact.title")}</h2>
          <p className="section-sub">{t("contact.sub")}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="panel" style={{ marginTop: "2rem", padding: "1.5rem", display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
            <ContactRow icon={<Mail size={15} />} label={data.profile.email} />
            <ContactRow icon={<Phone size={15} />} label={data.profile.phone} />
            <ContactRow icon={<MapPin size={15} />} label={data.profile.location} />
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "2.25rem" }}>
            <p className="eyebrow" style={{ margin: 0 }}>{t("contact.socialLinks")}</p>
            {isAdmin && <button className="btn" onClick={() => setOpen(true)}><Plus size={14} /> Add link</button>}
          </div>
        </Reveal>

        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.1rem" }}>
          {data.socials.map((s, i) => {
            const Icon = ICONS[s.icon] || Link2;
            return (
              <Reveal key={s.id} delay={i * 0.04} as="span">
                <motion.a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -4, borderColor: "var(--trace-cyan)", color: "var(--trace-cyan)" }}
                  className="panel"
                  style={{
                    display: "flex", alignItems: "center", gap: 8, padding: "0.65rem 1.05rem",
                    color: "var(--text-secondary)", textDecoration: "none", fontFamily: "var(--font-mono)", fontSize: "0.82rem",
                  }}
                >
                  <Icon size={16} />
                  {s.label}
                  {isAdmin && (
                    <span
                      role="button"
                      onClick={(e) => { e.preventDefault(); removeItem("socials", s.id); }}
                      style={{ marginLeft: 4, color: "var(--text-muted)", cursor: "pointer" }}
                    >
                      <Trash2 size={12} />
                    </span>
                  )}
                </motion.a>
              </Reveal>
            );
          })}
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Add social link">
        <form onSubmit={submit}>
          <Field label="Label"><TextInput value={form.label} onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))} required placeholder="e.g. Behance" /></Field>
          <Field label="URL"><TextInput value={form.url} onChange={(e) => setForm((f) => ({ ...f, url: e.target.value }))} required placeholder="https://..." /></Field>
          <button type="submit" className="btn primary" style={{ width: "100%", justifyContent: "center", marginTop: "0.5rem" }}>Add link</button>
        </form>
      </Modal>
    </div>
  );
}

function ContactRow({ icon, label }) {
  if (!label) return null;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--text-secondary)", fontSize: "0.88rem" }}>
      <span style={{ color: "var(--trace-cyan)" }}>{icon}</span>
      {label}
    </div>
  );
}
