import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, Download, FileText, Trash2, Eye, X, ExternalLink } from "lucide-react";
import Reveal from "./Reveal";
import { fileToBase64 } from "./FormField";
import { usePortfolio } from "../context/PortfolioContext";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import PageBanner from "./PageBanner";

export default function Resume() {
  const { data, setResume } = usePortfolio();
  const { t } = useLanguage();
  const { isAdmin } = useAuth();
  const { resume } = data;
  const inputRef = useRef(null);
  const [viewerOpen, setViewerOpen] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fileData = await fileToBase64(file);
    setResume({ fileName: file.name, fileData, uploadedAt: new Date().toISOString().slice(0, 10) });
  };

  const clear = () => setResume({ fileName: "", fileData: "", uploadedAt: "" });

  const openInNewTab = () => {
    const win = window.open();
    if (win) {
      win.document.write(
        `<iframe src="${resume.fileData}" style="border:none;width:100%;height:100vh;" title="resume"></iframe>`
      );
    }
  };

  return (
    <div className="page-fade-in section-page">
      <div className="container" style={{ padding: 0 }}>
        <PageBanner src="/images/banner-resume.jpg" alt="" />
        <Reveal>
          <span className="eyebrow">{t("resume.eyebrow")}</span>
          <h2 className="section-title">{t("resume.title")}</h2>
          <p className="section-sub">{t("resume.sub")}</p>
        </Reveal>

        <Reveal delay={0.15}>
          <motion.div
            whileHover={{ y: -4 }}
            className="panel"
            style={{ marginTop: "2.25rem", padding: "clamp(1.75rem,4vw,2.5rem)", maxWidth: 460 }}
          >
            {!resume.fileData ? (
              isAdmin ? (
                <label
                  style={{
                    display: "flex", flexDirection: "column", alignItems: "center", gap: "0.75rem",
                    border: "1px dashed var(--line-hairline-strong)", borderRadius: "var(--radius-md)",
                    padding: "2.5rem 1.5rem", cursor: "pointer", textAlign: "center",
                  }}
                >
                  <motion.div whileHover={{ y: -3 }}>
                    <UploadCloud size={30} color="var(--trace-cyan)" />
                  </motion.div>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>Click to upload resume (PDF)</span>
                  <span style={{ color: "var(--text-muted)", fontSize: "0.78rem" }}>PDF recommended, up to a few MB</span>
                  <input ref={inputRef} type="file" accept="application/pdf" style={{ display: "none" }} onChange={handleFile} />
                </label>
              ) : (
                <div style={{ textAlign: "center", padding: "2.5rem 1.5rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>
                  Resume not uploaded yet — check back soon.
                </div>
              )
            ) : (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "0.9rem" }}>
                <div
                  style={{
                    width: 68, height: 68, borderRadius: 16,
                    background: "radial-gradient(circle, rgba(79,217,232,0.18), rgba(79,217,232,0.03))",
                    border: "1px solid rgba(79,217,232,0.35)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: "0 0 30px -10px rgba(79,217,232,0.6)",
                  }}
                >
                  <FileText size={30} color="var(--trace-cyan)" />
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.88rem" }}>{resume.fileName}</div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.73rem", marginTop: 2 }}>Uploaded {resume.uploadedAt}</div>
                </div>
                <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", justifyContent: "center", marginTop: "0.4rem" }}>
                  <button className="btn primary" onClick={() => setViewerOpen(true)}>
                    <Eye size={14} /> View Resume
                  </button>
                  <a href={resume.fileData} download={resume.fileName} className="btn">
                    <Download size={14} /> Download
                  </a>
                  <button className="btn" onClick={openInNewTab}>
                    <ExternalLink size={14} /> New tab
                  </button>
                </div>
                {isAdmin && (
                  <button onClick={clear} style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: "0.72rem", fontFamily: "var(--font-mono)", cursor: "pointer", marginTop: "0.4rem", display: "flex", alignItems: "center", gap: 4 }}>
                    <Trash2 size={12} /> remove
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </Reveal>
      </div>

      <AnimatePresence>
        {viewerOpen && resume.fileData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setViewerOpen(false)}
            style={{ position: "fixed", inset: 0, zIndex: 500, background: "rgba(4,6,9,0.88)", backdropFilter: "blur(14px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}
          >
            <button
              onClick={() => setViewerOpen(false)}
              style={{ position: "absolute", top: 18, right: 18, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 10, padding: 10, color: "#fff", cursor: "pointer" }}
            >
              <X size={20} />
            </button>
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              style={{ width: "min(900px, 92vw)", height: "88vh", borderRadius: 14, overflow: "hidden", boxShadow: "0 50px 120px -30px rgba(0,0,0,0.85)" }}
            >
              <iframe title="resume-viewer" src={resume.fileData} style={{ width: "100%", height: "100%", border: "none", background: "#fff" }} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
