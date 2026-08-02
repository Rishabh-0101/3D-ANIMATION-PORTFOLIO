import { useEffect, useRef, useState } from "react";
import { usePortfolio } from "../context/PortfolioContext";
import { useLanguage } from "../context/LanguageContext";
import { useNavigate } from "react-router-dom";

const ROUTES = {
  about: "/about", academics: "/academics", achievements: "/achievements",
  certificates: "/certificates", gallery: "/gallery", diary: "/diary",
  resume: "/resume", contact: "/contact", home: "/",
};

const HELP = [
  "available commands:",
  "  about        show profile summary",
  "  academics    show cgpa / sgpa / ygpa",
  "  achievements list achievements",
  "  hackathons   list hackathons & events",
  "  socials      list social links",
  "  goto <page>  navigate to a page (about, academics, achievements,",
  "               certificates, gallery, diary, resume, contact, home)",
  "  clear        clear the terminal",
  "  help         show this message",
];

export default function TerminalPage() {
  const { data } = usePortfolio();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [lines, setLines] = useState(["portfolio-shell v1.0.0 — type 'help' to see available commands"]);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);
  useEffect(() => { scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight }); }, [lines]);

  const print = (arr) => setLines((l) => [...l, ...(Array.isArray(arr) ? arr : [arr])]);

  const run = (raw) => {
    const cmd = raw.trim();
    print(`guest@portfolio:~$ ${cmd}`);
    const [name, ...args] = cmd.split(" ");
    switch (name) {
      case "help": print(HELP); break;
      case "clear": setLines([]); break;
      case "about":
        print([`${data.profile.name} — ${data.profile.branch}`, data.profile.tagline, `college: ${data.profile.college}`]);
        break;
      case "academics":
        print([`cgpa: ${data.academics.cgpa}`, ...data.academics.semesters.map((s) => `  ${s.label}: sgpa ${s.sgpa}`)]);
        break;
      case "achievements":
        print(data.achievements.length ? data.achievements.map((a) => `• ${a.title} (${a.date})`) : ["no achievements logged yet."]);
        break;
      case "hackathons":
        print(data.hackathons.length ? data.hackathons.map((h) => `• ${h.name} — ${h.result}`) : ["no hackathons logged yet."]);
        break;
      case "socials":
        print(data.socials.map((s) => `${s.label}: ${s.url}`));
        break;
      case "goto": {
        const target = ROUTES[args[0]];
        if (target) { print(`navigating to ${args[0]} …`); setTimeout(() => navigate(target), 300); }
        else print(`no such page: "${args[0]}". try: about, academics, achievements, certificates, gallery, diary, resume, contact, home`);
        break;
      }
      case "": break;
      default: print(`command not found: ${name}. type 'help' for a list of commands.`);
    }
  };

  const onSubmit = (e) => { e.preventDefault(); run(input); setInput(""); };

  return (
    <div className="page-fade-in section-page">
      <div style={{ maxWidth: 820 }}>
        <p className="eyebrow">{t("terminal.eyebrow")}</p>
        <h2 className="section-title">{t("terminal.title")}</h2>
        <p className="section-sub">{t("terminal.subPrefix")} <code>help</code> {t("terminal.subSuffix")}</p>

        <div
          style={{
            marginTop: "1.75rem", height: 460, borderRadius: 10, overflow: "hidden",
            border: "1px solid var(--line-hairline-strong)", boxShadow: "0 30px 80px -35px rgba(0,0,0,0.7)",
            display: "flex", flexDirection: "column", background: "#0b0f16",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "0.6rem 0.9rem", background: "#111826", borderBottom: "1px solid var(--line-hairline)" }}>
            <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#ff5f56" }} />
            <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#ffbd2e" }} />
            <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#27c93f" }} />
            <span style={{ marginLeft: 8, fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-secondary)" }}>guest@portfolio — zsh</span>
          </div>
          <div
            ref={scrollRef}
            onClick={() => inputRef.current?.focus()}
            style={{ flex: 1, overflowY: "auto", padding: "1rem 1.1rem", fontFamily: "var(--font-mono)", fontSize: "0.82rem", color: "var(--signal-lime)", lineHeight: 1.65, whiteSpace: "pre-wrap" }}
          >
            {lines.map((l, i) => (
              <div key={i} style={{ color: l.startsWith("guest@") ? "var(--trace-cyan)" : "inherit" }}>{l}</div>
            ))}
            <form onSubmit={onSubmit} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ color: "var(--trace-cyan)" }}>guest@portfolio:~$</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: "var(--signal-lime)", fontFamily: "var(--font-mono)", fontSize: "0.82rem" }}
                autoComplete="off"
                spellCheck={false}
              />
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
