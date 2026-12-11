import {
  CalendarDays,
  ArrowUpRight,
  Youtube,
  BookOpenText,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import SectionHeading from "./SectionHeading";
import { activities } from "../data/siteData";

export default function Activities() {
  const { t } = useTranslation();

  return (
    <section id="activities" className="section-pad bg-white">
      <div className="container-shell">
        <SectionHeading
          eyebrow={t("activitiesEyebrow")}
          title={t("activitiesTitle")}
          accent={t("activitiesAccent")}
          description={t("activitiesDescription")}
        />

        {/* ACTIVITIES CARDS */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {activities.map((a, i) => (
            <article
              key={a.title}
              className="rounded-2xl border border-slate-100 bg-[#fbfcfd] p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#0b1f3a] text-[#d5b13f]">
                  <CalendarDays size={23} />
                </span>

                <span className="text-xs font-bold uppercase tracking-wider text-[#a17e24]">
                  {t("pdfLabel")} · {t("page")} {a.page}
                </span>
              </div>

              <h3 className="mt-6 text-lg font-extrabold text-[#0b1f3a]">
                {t(`activity${i + 1}Title`, {
                  defaultValue: a.title,
                })}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                {t(`activity${i + 1}Detail`, {
                  defaultValue: a.detail,
                })}
              </p>

              <a
                href="#gallery"
                className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-[#a17e24]"
              >
                {t("viewPortfolioGallery")}
                <ArrowUpRight size={16} />
              </a>
            </article>
          ))}
        </div>

        {/* YOUTUBE AND LETTERHEAD SECTIONS */}
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl bg-[#0b1f3a] p-7 text-white">
            <Youtube className="text-[#d5b13f]" size={30} />

            <h3 className="mt-4 text-xl font-extrabold">{t("youtubeTitle")}</h3>

            <p className="mt-3 text-sm leading-7 text-slate-300">
              {t("youtubeDescription")}
            </p>
          </div>

          <div className="rounded-2xl bg-[#f4edd8] p-7 text-[#0b1f3a]">
            <BookOpenText className="text-[#a17e24]" size={30} />

            <h3 className="mt-4 text-xl font-extrabold">
              {t("letterheadsTitle")}
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              {t("letterheadsDescription")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
