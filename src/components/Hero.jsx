import {
  ArrowRight,
  Building2,
  Phone,
  CheckCircle2,
  Download,
} from "lucide-react";

import { useTranslation } from "react-i18next";
import { company } from "../data/siteData";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section
      id="home"
      className="relative flex min-h-[760px] items-center overflow-hidden bg-[#0b1f3a] pb-16 pt-32 text-white lg:min-h-[790px]"
    >
      <div className="pointer-events-none absolute -right-36 top-20 h-[520px] w-[520px] rounded-full bg-[#d5b13f]/10 blur-[100px]" />

      <div className="container-shell relative grid items-center gap-12 lg:grid-cols-[.92fr_1.08fr] xl:gap-16">
        {/* Left Content */}
        <div className="max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#d5b13f]/30 bg-white/5 px-4 py-2 text-xs font-extrabold uppercase tracking-[.22em] text-[#e2c15c]">
            <Building2 size={18} />
            {t("civilConsultancy")}
          </div>

          <p className="mb-4 text-sm font-bold uppercase tracking-[.24em] text-slate-300">
            {t("location")} {company.established}
          </p>

          <h1 className="font-[Manrope] text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl xl:text-[68px]">
            {t("heroTitle")}

            <span className="mt-2 block text-[#d5b13f]">
              {t("heroHighlight")}
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
            {t("heroDescription")}
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a className="btn-primary" href="#projects">
              {t("explorePortfolio")}
              <ArrowRight size={19} />
            </a>

            <a
              className="btn-outline"
              href="/portfolio.pdf"
              download="Ravindra-Vaze-Associates-Portfolio.pdf"
              aria-label={t("downloadPortfolio")}
            >
              <Download size={18} />
              {t("downloadPortfolio")}
            </a>

            <a className="btn-outline" href={`tel:${company.phone}`}>
              <Phone size={18} />
              {t("contactUs")}
            </a>
          </div>

          {/* Statistics */}
          <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/15 pt-7">
            {[
              ["2007", t("established")],
              ["30 / 31*", t("groups")],
              ["1000+", t("professionals")],
            ].map(([number, label]) => (
              <div key={label}>
                <p className="text-3xl font-extrabold text-[#d5b13f] sm:text-4xl">
                  {number}
                </p>

                <p className="mt-2 text-xs font-medium text-slate-400 sm:text-sm">
                  {label}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-3 text-[11px] text-slate-500">{t("groupNote")}</p>

          <p className="mt-5 flex items-center gap-2 text-xs text-slate-400">
            <CheckCircle2 size={15} className="text-[#d5b13f]" />
            {t("values")}
          </p>
        </div>

        {/* Right Image */}
        <div className="relative mx-auto w-full max-w-[580px] lg:ml-auto">
          <div className="absolute -inset-3 rounded-[28px] border border-[#d5b13f]/35" />

          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl">
            <img
              src="/images/hero-building1.jpeg"
              alt={t("heroImageAlt")}
              className="h-auto w-full object-contain"
            />

            <div className="flex items-center justify-between gap-4 bg-[#102b4c] px-5 py-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.2em] text-[#d5b13f]">
                  Ravindra Vaze & Associates
                </p>

                <p className="mt-1 font-bold text-white">
                  {t("bannerTagline")}
                </p>
              </div>

              <span className="hidden rounded-lg bg-white/10 px-3 py-2 text-xs font-bold text-white sm:block">
                PUNE
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
