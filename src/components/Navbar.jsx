import { useState, useEffect } from "react";

import {
  Menu,
  X,
  Phone,
  Building2,
  ArrowUpRight,
  Languages,
  ShieldCheck,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { company } from "../data/siteData";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const { t, i18n } = useTranslation();

  const links = [
    ["home", "#home"],
    ["about", "#about"],
    ["services", "#services"],
    ["projects", "#projects"],
    ["network", "#network"],
    ["events", "#events"],
    ["technicalGuide", "#technical-guide"],
    ["gallery", "#gallery"],
    ["activitiesNav", "#activities"],
    ["contact", "#contact"],
  ];

  // Language Change
  const changeLanguage = async (language) => {
    try {
      await i18n.changeLanguage(language);
      localStorage.setItem("language", language);
    } catch (error) {
      console.error("Language change failed:", error);
    }
  };

  // Active Section Observer
  useEffect(() => {
    const sections = links.map(([key]) =>
      document.getElementById(key === "activitiesNav" ? "activities" : key),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0, 0.2, 0.5, 1],
      },
    );

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  // Language Selector Component
  const LanguageSelector = () => (
    <div className="flex items-center gap-2 rounded-lg border border-white/20 px-2">
      <Languages size={17} className="text-[#d5b13f]" />

      <select
        value={i18n.resolvedLanguage || i18n.language || "en"}
        onChange={(e) => changeLanguage(e.target.value)}
        className="cursor-pointer bg-transparent py-2 text-sm font-semibold text-white outline-none"
        aria-label="Select language"
      >
        <option value="en" className="bg-[#0b1f3a]">
          English
        </option>

        <option value="mr" className="bg-[#0b1f3a]">
          मराठी
        </option>

        <option value="hi" className="bg-[#0b1f3a]">
          हिन्दी
        </option>
      </select>
    </div>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="border-b border-white/10 bg-[#0b1f3a]/95 text-white shadow-xl backdrop-blur-xl">
        <div className="container-shell flex h-[82px] items-center justify-between gap-4">
          {/* Logo */}
          <a
            href="#home"
            className="flex shrink-0 items-center gap-3"
            onClick={() => setOpen(false)}
          >
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#d5b13f] text-[#0b1f3a]">
              <Building2 size={27} />
            </span>

            <span className="leading-tight">
              <span className="block whitespace-nowrap font-extrabold tracking-wide text-[17px] sm:text-xl">
                RAVINDRA <b className="text-[#d5b13f]">VAZE</b>
              </span>

              <span className="mt-1 flex items-center gap-2 text-[9px] uppercase tracking-[.34em] text-slate-300">
                <i className="h-px w-4 bg-[#d5b13f]" />
                & Associates
                <i className="h-px w-4 bg-[#d5b13f]" />
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-5 xl:gap-7 lg:flex">
            {links.map(([key, href]) => {
              const sectionId = href.replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={href}
                  href={href}
                  className={`group relative py-3 text-sm font-semibold transition ${
                    isActive
                      ? "text-[#d5b13f]"
                      : "text-slate-200 hover:text-[#e0bd50]"
                  }`}
                >
                  {t(key)}

                  <span
                    className={`absolute bottom-1 left-0 h-0.5 bg-[#d5b13f] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              );
            })}
          </div>

          {/* Language + Admin + Contact */}
          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSelector />

            {/* Admin Login */}
            <Link
              to="/admin"
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-[#d5b13f] px-4 text-sm font-bold text-[#d5b13f] transition hover:bg-[#d5b13f] hover:text-[#0b1f3a]"
            >
              <ShieldCheck size={17} />
              Admin
            </Link>

            {/* Contact */}
            <a
              href={`tel:${company.phone}`}
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#d5b13f] px-4 text-sm font-extrabold text-[#0b1f3a] shadow-lg transition hover:bg-white"
            >
              <Phone size={17} />
              {t("letsTalk")}
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="rounded-lg p-2 text-white hover:bg-white/10 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={27} /> : <Menu size={27} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="border-t border-white/10 bg-[#102b4c] px-5 pb-5 pt-3 lg:hidden">
            {/* Mobile Language Selector */}
            <div className="mb-3 flex items-center justify-between rounded-lg border border-white/20 px-4 py-3">
              <span className="flex items-center gap-2 text-sm font-semibold text-white">
                <Languages size={18} className="text-[#d5b13f]" />
                Language
              </span>

              <select
                value={i18n.resolvedLanguage || i18n.language || "en"}
                onChange={(e) => changeLanguage(e.target.value)}
                className="bg-transparent text-sm font-semibold text-white outline-none"
                aria-label="Select language"
              >
                <option value="en" className="bg-[#0b1f3a]">
                  English
                </option>

                <option value="mr" className="bg-[#0b1f3a]">
                  मराठी
                </option>

                <option value="hi" className="bg-[#0b1f3a]">
                  हिन्दी
                </option>
              </select>
            </div>

            {/* Mobile Navigation Links */}
            {links.map(([key, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-4 py-3 font-semibold text-slate-100 hover:bg-[#d5b13f] hover:text-[#0b1f3a]"
              >
                {t(key)}
              </a>
            ))}

            {/* Mobile Admin */}
            <Link
              to="/admin"
              onClick={() => setOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-[#d5b13f] px-4 py-3 font-bold text-[#d5b13f] transition hover:bg-[#d5b13f] hover:text-[#0b1f3a]"
            >
              <ShieldCheck size={18} />
              Admin Login
            </Link>

            {/* Mobile Contact */}
            <a
              href={`tel:${company.phone}`}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#d5b13f] px-4 py-3 font-extrabold text-[#0b1f3a]"
            >
              <Phone size={17} />
              {t("letsTalk")}
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
