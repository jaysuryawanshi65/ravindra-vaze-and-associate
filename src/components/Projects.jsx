import {
  Building2,
  Home,
  Landmark,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import SectionHeading from "./SectionHeading";

const categories = [
  {
    icon: Home,
    titleKey: "residentialProjects",
    textKey: "residentialProjectsText",
  },
  {
    icon: Building2,
    titleKey: "commercialProjects",
    textKey: "commercialProjectsText",
  },
  {
    icon: Landmark,
    titleKey: "redevelopmentProjects",
    textKey: "redevelopmentProjectsText",
  },
];

export default function Projects() {
  const { t } = useTranslation();

  return (
    <section id="projects" className="section-pad bg-[#f7f8fa]">
      <div className="container-shell">
        <SectionHeading
          eyebrow={t("projectsSectionEyebrow")}
          title={t("projectsSectionTitle")}
          accent={t("projectsSectionAccent")}
          description={t("projectsSectionDescription")}
        />

        {/* PROJECT CATEGORIES */}
        <div className="grid gap-6 lg:grid-cols-3">
          {categories.map((c, i) => {
            const Icon = c.icon;

            return (
              <div
                key={c.titleKey}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                {/* PROJECT IMAGE */}
                <div className="relative h-48 overflow-hidden bg-[#0b1f3a]">
                  <img
                    src={`/images/portfolio/page_${String(
                      [10, 23, 31][i],
                    ).padStart(3, "0")}.jpg`}
                    alt={t(c.titleKey)}
                    className="h-full w-full object-cover opacity-75 transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f3a]/80 to-transparent" />

                  <span className="absolute bottom-5 left-6 grid h-12 w-12 place-items-center rounded-xl bg-[#d5b13f] text-[#0b1f3a]">
                    <Icon size={24} />
                  </span>
                </div>

                {/* PROJECT DETAILS */}
                <div className="p-7">
                  <h3 className="text-xl font-extrabold text-[#0b1f3a]">
                    {t(c.titleKey)}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {t(c.textKey)}
                  </p>

                  <a
                    href="#gallery"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-[#a17e24]"
                  >
                    {t("viewPortfolioImages")}
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* PROJECT STATISTICS */}
        <div className="mt-9 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#0b1f3a] p-7 text-white sm:flex-row sm:items-center sm:p-9">
          <div>
            <p className="text-sm font-bold uppercase tracking-[.2em] text-[#d5b13f]">
              {t("portfolioAtGlance")}
            </p>

            <h3 className="mt-2 text-2xl font-extrabold">
              {t("projectsCompletedHeadline")}
            </h3>

            <p className="mt-2 text-sm text-slate-300">
              {t("projectsCompletedDescription")}
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
            <CheckCircle2 className="text-[#d5b13f]" />
            {t("projectExperience")}
          </div>
        </div>
      </div>
    </section>
  );
}
