import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import IntroSequence from "./components/IntroSequence";
import Navbar, { type PageKey } from "./components/Navbar";
import Footer from "./components/Footer";
import VariantSwitcher from "./components/VariantSwitcher";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProgramsPage from "./pages/ProgramsPage";
import GalleryPage from "./pages/GalleryPage";
import ContactPage from "./pages/ContactPage";
import type { Variant } from "./themes";
import { SiteMediaProvider } from "./context/SiteMediaContext";

export default function App() {
  const [entered, setEntered] = useState(false);
  const [page, setPage] = useState<PageKey>("home");
  const [variant, setVariant] = useState<Variant>("A");

  const handleEnter = useCallback(() => setEntered(true), []);

  const navigate = useCallback((p: PageKey) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  // lock scroll during intro
  useEffect(() => {
    document.body.style.overflow = entered ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [entered]);

  // keyboard: Escape skips intro
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !entered) setEntered(true);
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [entered]);

  return (
    <SiteMediaProvider>
      <div className="min-h-screen">
      {/* Intro overlay: logo -> name -> tagline -> slideshow -> auto home */}
      <AnimatePresence>
        {!entered && (
          <IntroSequence onEnter={handleEnter} variant={variant} onVariantChange={setVariant} />
        )}
      </AnimatePresence>

      {/* Main site (mounted underneath so it is ready on enter) */}
      <div className={entered ? "" : "invisible h-0 overflow-hidden"}>
        <Navbar page={page} onNavigate={navigate} variant={variant} />

        <AnimatePresence mode="wait">
          <motion.main
            key={`${page}-${variant}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {page === "home" && <HomePage variant={variant} onNavigate={navigate} />}
            {page === "about" && <AboutPage variant={variant} onNavigate={navigate} />}
            {page === "programs" && <ProgramsPage variant={variant} onNavigate={navigate} />}
            {page === "gallery" && <GalleryPage variant={variant} />}
            {page === "contact" && <ContactPage variant={variant} />}
          </motion.main>
        </AnimatePresence>

        <Footer variant={variant} onNavigate={navigate} />
        <VariantSwitcher variant={variant} onChange={setVariant} />
      </div>
      </div>
    </SiteMediaProvider>
  );
}
