import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ArrowUpRight, Download, Trophy, BadgeCheck, LineChart, Rocket, Lock, Unlock } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import Reveal from "../components/Reveal";
import GlowPhoto from "../components/GlowPhoto";
import MagneticButton from "../components/MagneticButton";
import LoginModal from "../components/LoginModal";
import { usePortfolio } from "../context/PortfolioContext";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";

function useTypewriter(words, typeSpeed = 55, pause = 1500, resetKey) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setText("");
    setWordIndex(0);
    setDeleting(false);
  }, [resetKey]);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;
    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), typeSpeed);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), typeSpeed / 2);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typeSpeed, pause]);

  return text;
}

function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

/* GSAP-driven letter-by-letter reveal for the name */
function GlowName({ text }) {
  const containerRef = useRef(null);
  const letters = text.split("");

  useEffect(() => {
    const els = containerRef.current?.querySelectorAll(".glow-letter");
    if (!els) return;
    gsap.fromTo(
      els,
      { opacity: 0, y: 24, rotateX: -60 },
      { opacity: 1, y: 0, rotateX: 0, duration: 0.7, ease: "back.out(1.7)", stagger: 0.045 }
    );
  }, [text]);

  return (
    <h1
      ref={containerRef}
      className="glow-name"
      style={{
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: "clamp(2.1rem,4.8vw,3.4rem)",
        margin: "0 0 0.4rem",
        letterSpacing: "-0.01em",
        perspective: 400,
      }}
    >
      {letters.map((ch, i) => (
        <span key={i} className="glow-letter" style={{ display: "inline-block", whiteSpace: "pre" }}>
          {ch}
        </span>
      ))}
    </h1>
  );
}

export default function Home() {
  const { data } = usePortfolio();
  const { t, lang } = useLanguage();
  const { isAdmin, logout } = useAuth();
  const [loginOpen, setLoginOpen] = useState(false);
  const ROLES = t("home.roles");
  const typed = useTypewriter(ROLES, 55, 1500, lang);
  const now = useClock();

  const stats = [
    { label: t("home.stats.cgpa"), value: data.academics.cgpa, icon: LineChart, to: "/academics" },
    { label: t("home.stats.achievements"), value: data.achievements.length, icon: Trophy, to: "/achievements" },
    { label: t("home.stats.certificates"), value: data.certificates.length, icon: BadgeCheck, to: "/certificates" },
    { label: t("home.stats.hackathons"), value: data.hackathons.length, icon: Rocket, to: "/achievements" },
  ];

  const githubLink = data.socials.find((s) => s.icon === "github")?.url || "https://github.com/";
  const linkedinLink = data.socials.find((s) => s.icon === "linkedin")?.url || "https://linkedin.com/";

  return (
    <div className="page-fade-in section-page" style={{ maxWidth: 1100 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 0.9fr", gap: "1.75rem", alignItems: "stretch" }} className="home-hero-grid">
        <Reveal>
          <div className="panel" style={{ padding: "clamp(1.75rem,4vw,2.75rem)", height: "100%" }}>
            <span className="tag-chip" style={{ color: "var(--signal-lime)", borderColor: "rgba(182,255,106,0.35)" }}>{t("home.tagChip")}</span>
            <h3 style={{ fontFamily: "var(--font-mono)", color: "var(--text-secondary)", fontWeight: 400, margin: "1rem 0 0.2rem", fontSize: "0.95rem" }}>
              {t("home.helloImA")}
            </h3>

            <GlowName text={data.profile.name} />

            <div style={{ fontFamily: "var(--font-mono)", color: "var(--trace-cyan)", fontSize: "1.1rem", minHeight: "1.6em" }}>
              {typed}<span className="blink-cursor">|</span>
            </div>

            <p style={{ color: "var(--text-secondary)", fontFamily: "var(--font-mono)", fontSize: "0.85rem", marginTop: "0.6rem" }}>
              {data.profile.branch} · {data.profile.year}
            </p>

            <p style={{ color: "var(--text-secondary)", lineHeight: 1.75, marginTop: "1.1rem", maxWidth: 560 }}>
              {data.profile.bio}
            </p>

            <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", marginTop: "1.8rem" }}>
              <MagneticButton as={Link} to="/resume" primary>
                <Download size={15} /> {t("home.buttons.viewResume")}
              </MagneticButton>
              <MagneticButton as={Link} to="/achievements">
                {t("home.buttons.projects")} <ArrowUpRight size={15} />
              </MagneticButton>
              <MagneticButton as={Link} to="/contact">
                {t("home.buttons.contact")}
              </MagneticButton>
              <MagneticButton as="a" href={githubLink} target="_blank" rel="noreferrer">
                <FaGithub size={15} /> {t("home.buttons.github")}
              </MagneticButton>
              <MagneticButton as="a" href={linkedinLink} target="_blank" rel="noreferrer">
                <FaLinkedin size={15} /> {t("home.buttons.linkedin")}
              </MagneticButton>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="panel" style={{ padding: "1.5rem", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1.1rem" }}>
            <GlowPhoto src={data.profile.photo} size={148} alt={data.profile.name} />
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "1.4rem", color: "var(--text-primary)", letterSpacing: "0.04em" }}>
              {now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)" }}>
              {now.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}
            </div>
          </div>
        </Reveal>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: "1rem", marginTop: "1.75rem" }}>
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={0.1 + i * 0.05}>
            <Link to={s.to} style={{ textDecoration: "none" }}>
              <motion.div whileHover={{ y: -4 }} className="panel" style={{ padding: "1.2rem 1.4rem" }}>
                <s.icon size={18} color="var(--trace-cyan)" />
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", fontWeight: 700, marginTop: "0.6rem" }}>{s.value}</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-secondary)" }}>{s.label}</div>
              </motion.div>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.35}>
        <div style={{ display: "flex", justifyContent: "center", marginTop: "2.25rem" }}>
          {isAdmin ? (
            <button className="btn" onClick={logout} title="Log out of owner mode">
              <Unlock size={14} color="var(--signal-lime)" />
              <span>owner mode — log out</span>
            </button>
          ) : (
            <button className="btn" onClick={() => setLoginOpen(true)} title="Log in to edit this portfolio">
              <Lock size={14} />
              <span>login</span>
            </button>
          )}
        </div>
      </Reveal>

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />

      <style>{`
        .blink-cursor { animation: blink 1s step-start infinite; }
        @keyframes blink { 50% { opacity: 0; } }
        .glow-name .glow-letter {
          background: linear-gradient(90deg, #4fd9e8, #b28bff, #4fd9e8);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: gradientShift 4s linear infinite;
          text-shadow: 0 0 24px rgba(79,217,232,0.35);
        }
        @keyframes gradientShift {
          to { background-position: 200% center; }
        }
        @media (max-width: 760px) {
          .home-hero-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
