import { Building2, Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { company } from "../data/siteData";

export default function Footer() {
  const { t } = useTranslation();

  const links = [
    [t("home"), "#home"],
    [t("about"), "#about"],
    [t("services"), "#services"],
    [t("projects"), "#projects"],
    [t("footerNetwork"), "#network"],
    [t("footerRedevelopment"), "#redevelopment"],
    [t("footerActivities"), "#activities"],
    [t("gallery"), "#gallery"],
    [t("contact"), "#contact"],
  ];

  return (
    <footer className="bg-[#07182d] text-white">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_.8fr_1fr]">
        {/* Company Information */}
        <div>
          <a href="#home" className="inline-flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#d5b13f] text-[#0b1f3a]">
              <Building2 size={26} />
            </span>

            <span className="text-lg font-extrabold">
              RAVINDRA <b className="text-[#d5b13f]">VAZE</b>
              <small className="mt-1 block text-[9px] font-semibold uppercase tracking-[.35em] text-slate-400">
                & Associates
              </small>
            </span>
          </a>

          <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">
            {t("footerDescription")}
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-extrabold text-[#d5b13f]">
            {t("footerQuickLinks")}
          </h4>

          <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="flex items-center gap-1 text-sm text-slate-300 transition hover:text-[#d5b13f]"
              >
                {label}
                <ArrowUpRight size={12} />
              </a>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-extrabold text-[#d5b13f]">
            {t("footerContact")}
          </h4>

          <div className="mt-5 space-y-4 text-sm text-slate-300">
            <a
              href={`tel:${company.phone}`}
              className="flex items-center gap-3"
            >
              <Phone size={17} className="text-[#d5b13f]" />
              +91 {company.phone}
            </a>

            <a
              href={`mailto:${company.email}`}
              className="flex items-center gap-3 break-all"
            >
              <Mail size={17} className="shrink-0 text-[#d5b13f]" />
              {company.email}
            </a>

            <p className="flex items-center gap-3">
              <MapPin size={17} className="text-[#d5b13f]" />
              {company.location}
            </p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="container-shell flex flex-col justify-between gap-3 py-5 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Ravindra Vaze & Associates.{" "}
            {t("footerRights")}
          </p>

          <p>{t("footerValues")}</p>
        </div>
      </div>
    </footer>
  );
}
