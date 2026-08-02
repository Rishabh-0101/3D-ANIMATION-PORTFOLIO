import { useState } from "react";
import Achievements from "../components/Achievements";
import Hackathons from "../components/Hackathons";
import PageBanner from "../components/PageBanner";
import { useLanguage } from "../context/LanguageContext";

export default function AchievementsPage() {
  const [tab, setTab] = useState("achievements");
  const { t } = useLanguage();

  return (
    <div className="page-fade-in section-page">
      <div className="container" style={{ padding: 0, marginBottom: "1.5rem" }}>
        <PageBanner src="/images/banner-achievements.jpg" alt="" />
        <div style={{ display: "inline-flex", gap: 4, padding: 4, background: "var(--bg-panel-raised)", border: "1px solid var(--line-hairline-strong)", borderRadius: 10 }}>
          <button
            onClick={() => setTab("achievements")}
            className="btn"
            style={{ border: "none", background: tab === "achievements" ? "var(--trace-cyan)" : "transparent", color: tab === "achievements" ? "#04191c" : "var(--text-secondary)" }}
          >
            {t("achievements.tabs.achievements")}
          </button>
          <button
            onClick={() => setTab("hackathons")}
            className="btn"
            style={{ border: "none", background: tab === "hackathons" ? "var(--trace-cyan)" : "transparent", color: tab === "hackathons" ? "#04191c" : "var(--text-secondary)" }}
          >
            {t("achievements.tabs.hackathons")}
          </button>
        </div>
      </div>
      {tab === "achievements" ? <Achievements /> : <Hackathons />}
    </div>
  );
}
