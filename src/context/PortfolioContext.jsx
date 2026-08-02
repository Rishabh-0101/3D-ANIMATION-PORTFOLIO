import { createContext, useContext, useEffect, useMemo, useRef, useState, useCallback } from "react";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "../firebase";
import {
  defaultProfile, defaultSocials, defaultAcademics, defaultAchievements,
  defaultCertificates, defaultHackathons, defaultGallery, defaultDiary, defaultResume,
} from "../data/defaultData";

const PortfolioContext = createContext(null);

const DEFAULTS = {
  profile: defaultProfile,
  socials: defaultSocials,
  academics: defaultAcademics,
  achievements: defaultAchievements,
  certificates: defaultCertificates,
  hackathons: defaultHackathons,
  gallery: defaultGallery,
  diary: defaultDiary,
  resume: defaultResume,
};

const uid = () => Math.random().toString(36).slice(2, 10);

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(DEFAULTS);
  const [loading, setLoading] = useState(true);
  const [syncError, setSyncError] = useState(null);
  const dataRef = useRef(DEFAULTS);
  const docRef = useMemo(() => doc(db, "portfolio", "data"), []);

  useEffect(() => {
    dataRef.current = data;
  }, [data]);

  // Live-sync: every browser (yours and every visitor's) listens to the
  // same Firestore document, so an edit you make shows up for everyone,
  // on any device, without a redeploy.
  useEffect(() => {
    const unsub = onSnapshot(
      docRef,
      async (snap) => {
        if (snap.exists()) {
          setData(snap.data());
        } else {
          // First time this Firestore project has ever been used — seed it
          // with the defaults so there's something for visitors to see.
          try {
            await setDoc(docRef, DEFAULTS);
          } catch (e) {
            console.warn("Could not seed initial portfolio data", e);
          }
          setData(DEFAULTS);
        }
        setLoading(false);
      },
      (err) => {
        console.warn("Portfolio sync error", err);
        setSyncError(err.message);
        setLoading(false);
      }
    );
    return unsub;
  }, [docRef]);

  const commit = useCallback(
    (next) => {
      setData(next);
      setDoc(docRef, next).catch((e) => console.warn("Could not save portfolio data", e));
    },
    [docRef]
  );

  const updateProfile = useCallback(
    (patch) => commit({ ...dataRef.current, profile: { ...dataRef.current.profile, ...patch } }),
    [commit]
  );

  const setResume = useCallback(
    (resume) => commit({ ...dataRef.current, resume }),
    [commit]
  );

  const addItem = useCallback(
    (key, item) => {
      const d = dataRef.current;
      commit({ ...d, [key]: [{ id: uid(), ...item }, ...d[key]] });
    },
    [commit]
  );

  const removeItem = useCallback(
    (key, id) => {
      const d = dataRef.current;
      commit({ ...d, [key]: d[key].filter((i) => i.id !== id) });
    },
    [commit]
  );

  const updateItem = useCallback(
    (key, id, patch) => {
      const d = dataRef.current;
      commit({ ...d, [key]: d[key].map((i) => (i.id === id ? { ...i, ...patch } : i)) });
    },
    [commit]
  );

  const updateAcademics = useCallback(
    (patch) => commit({ ...dataRef.current, academics: { ...dataRef.current.academics, ...patch } }),
    [commit]
  );

  const resetAll = useCallback(() => commit(DEFAULTS), [commit]);

  const value = {
    data,
    loading,
    syncError,
    updateProfile,
    setResume,
    addItem,
    removeItem,
    updateItem,
    updateAcademics,
    resetAll,
  };

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error("usePortfolio must be used within PortfolioProvider");
  return ctx;
}
