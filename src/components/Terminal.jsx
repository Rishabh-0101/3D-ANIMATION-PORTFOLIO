import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { usePortfolio } from "../context/PortfolioContext";

const ROUTES = {
  about: "/about", academics: "/academics", achievements: "/achievements",
  certificates: "/certificates", hackathons: "/achievements", gallery: "/gallery",
  diary: "/diary", resume: "/resume", contact: "/contact", home: "/",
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

export default function Terminal({ open, onClose }) {
  const { data } = usePortfolio();
  const navigate = useNavigate();
  const [lines, setLines] = useState([
    "portfolio-shell v1.0.0 — type 'help' to see available commands",
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 200);
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines]);

  const print = (arr) => setLines((l) => [...l, ...(Array.isArray(arr) ? arr : [arr])]);

  const run = (raw) => {
    const cmd = raw.trim();
    print(`guest@portfolio:~$ ${cmd}`);
    const [name, ...args] = cmd.split(" ");

    switch (name) {
      case "help":
        print(HELP);
        break;
      case "clear":
        setLines([]);
        break;
      case "about":
        print([
          `${data.profile.name} — ${data.profile.branch}`,
          data.profile.tagline,
          `college: ${data.profile.college}`,
        ]);
        break;
      case "academics":
        print([
          `cgpa: ${data.academics.cgpa}`,
          ...data.academics.semesters.map((s) => `  ${s.label}: sgpa ${s.sgpa}`),
        ]);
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
        if (target) {
          print(`navigating to ${args[0]} …`);
          setTimeout(() => { navigate(target); onClose(); }, 250);
        } else {
          print(`no such page: "${args[0]}". try: about, academics, achievements, certificates, gallery, diary, resume, contact, home`);
        }
        break;
      }
      case "":
        break;
      default:
        print(`command not found: ${name}. type 'help' for a list of commands.`);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    run(input);
    setInput("");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{ position: "fixed", inset: 0, background: "rgba(6,9,13,0.75)", backdropFilter: "blur(6px)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: "1.25rem" }}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            style={{
              width: "100%", maxWidth: 680, height: 440, borderRadius: 10, overflow: "hidden",
              border: "1px solid var(--line-hairline-strong)", boxShadow: "0 30px 80px -30px rgba(0,0,0,0.7)",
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
              style={{ flex: 1, overflowY: "auto", padding: "1rem 1.1rem", fontFamily: "var(--font-mono)", fontSize: "0.8rem", color: "var(--signal-lime)", lineHeight: 1.6, whiteSpace: "pre-wrap" }}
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
                  style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: "var(--signal-lime)", fontFamily: "var(--font-mono)", fontSize: "0.8rem" }}
                  autoComplete="off"
                  spellCheck={false}
                />
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
