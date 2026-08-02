import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { PortfolioProvider } from "./context/PortfolioContext";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { AuthProvider } from "./context/AuthContext";
import SceneBackground from "./components/background/SceneBackground";
import TopNavbar from "./components/layout/TopNavbar";
import Sidebar from "./components/layout/Sidebar";
import TerminalOverlay from "./components/Terminal";
import Home from "./pages/Home";
import About from "./pages/About";
import Academics from "./pages/Academics";
import Achievements from "./pages/Achievements";
import Certificates from "./pages/Certificates";
import Gallery from "./pages/Gallery";
import Diary from "./pages/Diary";
import Resume from "./pages/Resume";
import Contact from "./pages/Contact";
import TerminalPage from "./pages/Terminal";
import "./styles/theme.css";
import "./styles/layout.css";

function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="page-fade-in section-page">
      <p className="eyebrow">{t("notfound.title")}</p>
      <h2 className="section-title">{t("notfound.heading")}</h2>
      <p className="section-sub">{t("notfound.sub")}</p>
    </div>
  );
}

function Shell() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      <SceneBackground />
      <div className="scene-bg-scrim" />
      <div className="app-shell">
        <TopNavbar
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen((o) => !o)}
          onOpenTerminal={() => setTerminalOpen(true)}
        />
        <Sidebar open={sidebarOpen} onNavigate={() => setSidebarOpen(false)} />
        <main className="app-main">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, scale: 0.98, filter: "blur(6px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.01, filter: "blur(6px)" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/academics" element={<Academics />} />
                <Route path="/achievements" element={<Achievements />} />
                <Route path="/certificates" element={<Certificates />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/diary" element={<Diary />} />
                <Route path="/resume" element={<Resume />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/terminal" element={<TerminalPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      <TerminalOverlay open={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <PortfolioProvider>
          <Shell />
        </PortfolioProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}
