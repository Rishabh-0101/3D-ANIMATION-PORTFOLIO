import { NavLink } from "react-router-dom";
import {
  Home, User, LineChart, Trophy, BadgeCheck, Images,
  NotebookPen, FileText, Share2, TerminalSquare, Star,
} from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";
import { useLanguage } from "../../context/LanguageContext";

export default function Sidebar({ open, onNavigate }) {
  const { data } = usePortfolio();
  const { t } = useLanguage();

  const NAV = [
    { group: t("nav.group.favorites"), icon: Star, items: [
      { to: "/", label: t("nav.home"), icon: Home },
      { to: "/resume", label: t("nav.resume"), icon: FileText },
      { to: "/terminal", label: t("nav.terminal"), icon: TerminalSquare },
    ]},
    { group: t("nav.group.profile"), icon: User, items: [
      { to: "/about", label: t("nav.about"), icon: User },
      { to: "/academics", label: t("nav.academics"), icon: LineChart },
    ]},
    { group: t("nav.group.showcase"), icon: Trophy, items: [
      { to: "/achievements", label: t("nav.achievements"), icon: Trophy },
      { to: "/certificates", label: t("nav.certificates"), icon: BadgeCheck },
      { to: "/gallery", label: t("nav.gallery"), icon: Images },
      { to: "/diary", label: t("nav.diary"), icon: NotebookPen },
    ]},
    { group: t("nav.group.connect"), icon: Share2, items: [
      { to: "/contact", label: t("nav.contact"), icon: Share2 },
    ]},
  ];

  return (
    <>
      {open && <div className="sidebar-scrim" onClick={onNavigate} />}
      <aside className={`app-sidebar${open ? " open" : ""}`}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 0.4rem 0.5rem" }}>
          <div
            style={{
              width: 34, height: 34, borderRadius: 8, flexShrink: 0,
              background: data.profile.photo ? `url(${data.profile.photo}) center/cover` : "linear-gradient(135deg, var(--trace-cyan), var(--bg-elevated))",
            }}
          />
          <div style={{ overflow: "hidden" }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "0.85rem", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {data.profile.name}
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)" }}>
              {data.profile.year}
            </div>
          </div>
        </div>

        {NAV.map((section) => (
          <div key={section.group}>
            <div className="sidebar-group-label">
              <section.icon size={11} /> {section.group}
            </div>
            {section.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onNavigate}
                className={({ isActive }) => "sidebar-link" + (isActive ? " active" : "")}
              >
                <item.icon size={15} />
                {item.label}
              </NavLink>
            ))}
          </div>
        ))}

        <div style={{ marginTop: "auto", padding: "0.8rem", borderTop: "1px solid var(--line-hairline)" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)", marginBottom: 6 }}>
            {t("nav.cgpaLabel")}
          </div>
          <div style={{ height: 5, borderRadius: 4, background: "var(--bg-elevated)", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${(data.academics.cgpa / 10) * 100}%`, background: "linear-gradient(90deg, var(--trace-cyan), var(--signal-lime))" }} />
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-secondary)", marginTop: 4 }}>
            {data.academics.cgpa} / 10
          </div>
        </div>
      </aside>
    </>
  );
}
