import { useLocation } from "react-router-dom";
import { Menu, X, TerminalSquare } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function TopNavbar({ sidebarOpen, onToggleSidebar, onOpenTerminal }) {
  const location = useLocation();
  const { t, lang, setLang } = useLanguage();
  const title = t(`topbar.titles.${location.pathname}`) || t("topbar.titles./");

  return (
    <header className="app-topnav">
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button
          onClick={onToggleSidebar}
          className="sidebar-toggle"
          style={{ background: "none", border: "1px solid var(--line-hairline-strong)", borderRadius: 6, padding: 7, color: "var(--text-primary)", cursor: "pointer" }}
        >
          {sidebarOpen ? <X size={16} /> : <Menu size={16} />}
        </button>
        <span style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)", fontSize: "0.72rem" }}>{t("topbar.brandPrefix")}</span>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.95rem" }}>{title}</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
        <div
          role="group"
          aria-label="Language"
          style={{
            display: "inline-flex", gap: 2, padding: 3, borderRadius: 8,
            background: "var(--bg-panel-raised)", border: "1px solid var(--line-hairline-strong)",
          }}
        >
          <button
            onClick={() => setLang("en")}
            style={{
              border: "none", borderRadius: 5, padding: "0.32rem 0.55rem", cursor: "pointer",
              fontFamily: "var(--font-mono)", fontSize: "0.68rem", letterSpacing: "0.02em",
              background: lang === "en" ? "var(--trace-cyan)" : "transparent",
              color: lang === "en" ? "#04191c" : "var(--text-secondary)",
            }}
          >
            EN
          </button>
          <button
            onClick={() => setLang("hi")}
            style={{
              border: "none", borderRadius: 5, padding: "0.32rem 0.55rem", cursor: "pointer",
              fontFamily: "var(--font-mono)", fontSize: "0.68rem", letterSpacing: "0.02em",
              background: lang === "hi" ? "var(--trace-cyan)" : "transparent",
              color: lang === "hi" ? "#04191c" : "var(--text-secondary)",
            }}
          >
            हिं
          </button>
        </div>

        <button className="btn" onClick={onOpenTerminal}>
          <TerminalSquare size={15} />
          <span className="hide-mobile-nav">{t("topbar.terminal")}</span>
        </button>
      </div>

      <style>{`
        @media (min-width: 861px) {
          .sidebar-toggle { display: none !important; }
        }
        @media (max-width: 480px) {
          .hide-mobile-nav { display: none; }
        }
      `}</style>
    </header>
  );
}
