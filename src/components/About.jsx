import {
  Award,
  CalendarDays,
  Users,
  Building2,
  CheckCircle2,
  ArrowUpRight,
  BriefcaseBusiness,
} from "lucide-react";

import { useTranslation } from "react-i18next";
import SectionHeading from "./SectionHeading";
import { company, milestones } from "../data/siteData";

export default function About() {
  const { t } = useTranslation();

  const stats = [
    {
      n: company.network,
      l: t("professionalNetwork"),
      d: t("networkDescription"),
      icon: Users,
    },
    {
      n: company.projects,
      l: t("completedProjects"),
      d: t("projectsDescription"),
      icon: Building2,
    },
    {
      n: "30 / 31*",
      l: t("whatsappGroups"),
      d: t("groupsDescription"),
      icon: BriefcaseBusiness,
    },
  ];

  const values = [
    "Quality",
    "Integrity",
    "Transparency",
    "Compliance",
    "Timely Delivery",
  ];

  const translatedValues = {
    en: values,
    mr: [
      "गुणवत्ता",
      "प्रामाणिकपणा",
      "पारदर्शकता",
      "नियमांचे पालन",
      "वेळेवर वितरण",
    ],
    hi: [
      "गुणवत्ता",
      "ईमानदारी",
      "पारदर्शिता",
      "नियमों का पालन",
      "समय पर डिलीवरी",
    ],
  };

  const currentValues =
    translatedValues[
      t("home") === "मुख्यपृष्ठ" ? "mr" : t("home") === "होम" ? "hi" : "en"
    ];

  return (
    <section id="about" className="section-pad overflow-hidden bg-[#f7f8fa]">
      <div className="container-shell">
        <SectionHeading
          eyebrow={t("aboutEyebrow")}
          title={t("aboutTitle")}
          accent={t("aboutAccent")}
          description={t("aboutDescription")}
        />

        <div className="grid items-center gap-12 lg:grid-cols-2 xl:gap-16">
          {/* Founder Profile */}
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#f4edd8] px-4 py-2 text-sm font-bold text-[#98751d]">
              <Building2 size={17} />
              {t("civilConsultancy")}
            </span>

            <h3 className="mt-7 font-[Manrope] text-4xl font-extrabold text-[#0b1f3a]">
              {company.founder}
            </h3>

            <p className="mt-2 text-2xl font-extrabold text-[#bd982f]">
              {t("founderPresident")}
            </p>

            <div className="my-6 h-1 w-20 rounded-full bg-[#d5b13f]" />

            <p className="text-lg leading-8 text-slate-600">
              {t("aboutPara1")}
            </p>

            <p className="mt-4 leading-8 text-slate-600">{t("aboutPara2")}</p>

            <p className="mt-4 leading-8 text-slate-600">{t("aboutPara3")}</p>

            <p className="mt-4 leading-8 text-slate-600">{t("aboutPara4")}</p>

            <p className="mt-4 text-sm leading-7 text-slate-500">
              {t("serviceReach")}
            </p>

            <h4 className="mb-4 mt-8 font-extrabold text-[#0b1f3a]">
              {t("coreValues")}
            </h4>

            <div className="flex flex-wrap gap-2">
              {currentValues.map((value) => (
                <span
                  key={value}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-[#24364e]"
                >
                  <CheckCircle2 size={15} className="text-[#bd982f]" />
                  {value}
                </span>
              ))}
            </div>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#0b1f3a] px-6 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-[#bd982f]"
            >
              {t("knowMore")}
              <ArrowUpRight size={18} />
            </a>
          </div>

          {/* Company Journey */}
          <div className="relative rounded-[28px] bg-[#0b1f3a] p-7 text-white shadow-2xl sm:p-9">
            <div className="flex items-center gap-4 border-b border-white/15 pb-7">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#d5b13f] text-[#0b1f3a]">
                <Award size={29} />
              </div>

              <div>
                <h3 className="text-2xl font-extrabold">{t("ourJourney")}</h3>

                <p className="mt-1 text-sm text-slate-400">
                  {t("journeySubtitle")}
                </p>
              </div>
            </div>

            <div className="relative space-y-8 py-8">
              <div className="absolute bottom-12 left-[23px] top-12 w-px bg-[#d5b13f]/40" />

              {milestones.map((m, i) => {
                const Icon = [CalendarDays, Users, Building2][i % 3];

                return (
                  <div key={m.year} className="relative flex gap-5">
                    <div className="z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#d5b13f]/40 bg-[#193653] text-[#d5b13f]">
                      <Icon size={21} />
                    </div>

                    <div>
                      <p className="text-3xl font-extrabold text-[#d5b13f]">
                        {m.year}
                      </p>

                      <h4 className="mt-1 font-bold text-white">{m.title}</h4>

                      <p className="mt-2 text-sm leading-6 text-slate-400">
                        {m.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-white/15 pt-6">
              <div>
                <p className="text-xs text-slate-400">
                  {t("trustedConsultancy")}
                </p>

                <p className="mt-1 font-extrabold">
                  Ravindra Vaze & Associates
                </p>
              </div>

              <BriefcaseBusiness
                className="shrink-0 text-[#d5b13f]"
                size={38}
              />
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((s) => {
            const Icon = s.icon;

            return (
              <div
                key={s.l}
                className="group rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="grid h-14 w-14 place-items-center rounded-xl bg-[#0b1f3a] text-[#d5b13f] transition group-hover:bg-[#d5b13f] group-hover:text-[#0b1f3a]">
                  <Icon size={26} />
                </div>

                <p className="mt-6 text-4xl font-extrabold text-[#0b1f3a]">
                  {s.n}
                </p>

                <h4 className="mt-2 font-extrabold text-[#bd982f]">{s.l}</h4>

                <p className="mt-2 text-sm leading-6 text-slate-500">{s.d}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
