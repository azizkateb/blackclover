import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { Menu, X, Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { lang, setLang, t, isRTL } = useLanguage();

  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 0.85)"]
  );
  const backdropBlur = useTransform(
    scrollY,
    [0, 100],
    ["blur(0px)", "blur(14px)"]
  );

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: t.nav.kingdom, href: "#kingdom" },
    { label: t.nav.powers, href: "#powers" },
    { label: t.nav.characters, href: "#characters" },
    { label: t.nav.story, href: "#story" },
    { label: t.nav.battle, href: "#battle" },
  ];

  const toggleLang = () => setLang(lang === "en" ? "ar" : "en");

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-40 border-b border-transparent"
      style={{ backgroundColor, backdropFilter: backdropBlur }}
      data-testid="navbar"
    >
      <div className={`max-w-7xl mx-auto px-6 lg:px-12 transition-all duration-300 ${isScrolled ? "py-3" : "py-5"}`}>
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group cursor-pointer" data-testid="link-logo">
            <span className="font-serif text-2xl font-bold tracking-widest text-white group-hover:text-primary transition-colors">
              BLACK
            </span>
            <span className="font-serif text-2xl font-bold tracking-widest text-primary group-hover:text-white transition-colors">
              CLOVER
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold tracking-wider uppercase text-gray-300 hover:text-white transition-all"
                data-testid={`link-nav-${item.href.replace("#", "")}`}
              >
                {item.label}
              </a>
            ))}

            {/* Language toggle */}
            <motion.button
              onClick={toggleLang}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-white/20 hover:border-primary/60 text-gray-300 hover:text-primary text-xs font-mono uppercase tracking-wider transition-all duration-300 rounded-sm"
              data-testid="button-language-toggle"
              title={lang === "en" ? "Switch to Arabic" : "Switch to English"}
            >
              <Globe className="w-3.5 h-3.5" />
              <span className="font-semibold">{lang === "en" ? "عربي" : "EN"}</span>
            </motion.button>

            <button
              className="px-5 py-2 bg-primary/10 border border-primary text-primary hover:bg-primary hover:text-white font-bold uppercase tracking-wider text-sm transition-all duration-300 shadow-[0_0_15px_rgba(239,68,68,0.2)] hover:shadow-[0_0_25px_rgba(239,68,68,0.6)] rounded-sm"
              data-testid="button-enter-kingdom"
            >
              {t.nav.enterKingdom}
            </button>
          </div>

          {/* Mobile: lang toggle + hamburger */}
          <div className="md:hidden flex items-center gap-3">
            <motion.button
              onClick={toggleLang}
              whileTap={{ scale: 0.9 }}
              className="flex items-center gap-1 px-2 py-1.5 border border-white/20 text-gray-300 text-xs font-mono rounded-sm"
              data-testid="button-language-toggle-mobile"
            >
              <Globe className="w-3 h-3" />
              <span>{lang === "en" ? "عربي" : "EN"}</span>
            </motion.button>
            <button
              className="text-white p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-5"
          dir={isRTL ? "rtl" : "ltr"}
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-lg font-semibold tracking-wider uppercase text-gray-300 hover:text-primary transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <button className="px-5 py-2 bg-primary text-white font-bold uppercase tracking-wider text-sm rounded-sm w-full">
            {t.nav.enterKingdom}
          </button>
        </motion.div>
      )}
    </motion.nav>
  );
}
