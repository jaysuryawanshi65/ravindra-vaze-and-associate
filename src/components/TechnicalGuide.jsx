import { useState } from "react";
import {
  Youtube,
  BookOpen,
  GraduationCap,
  BriefcaseBusiness,
  ExternalLink,
  PlayCircle,
} from "lucide-react";

import { useTranslation } from "react-i18next";

const sections = [
  { id: "youtube", translationKey: "youtubeChannel", icon: Youtube },
  { id: "courses", translationKey: "courses", icon: BookOpen },
  { id: "internships", translationKey: "internships", icon: GraduationCap },
  { id: "jobs", translationKey: "jobs", icon: BriefcaseBusiness },
];

export default function TechnicalGuide() {
  const [activeTab, setActiveTab] = useState("youtube");

  const { t } = useTranslation();

  return (
    <section id="technical-guide" className="section-pad bg-white">
      <div className="container-shell">
        {/* HEADING */}
        <div className="mb-10 text-center">
          <p className="eyebrow">{t("learnGrow")}</p>

          <h2 className="mt-3 font-[Manrope] text-3xl font-extrabold text-[#0b1f3a] sm:text-4xl">
            {t("technicalGuide")}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500">
            {t("technicalDescription")}
          </p>
        </div>

        {/* NAVIGATION TABS */}
        <div className="mb-10 overflow-x-auto">
          <div className="flex min-w-max justify-center gap-3 pb-2">
            {sections.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-bold transition ${
                    isActive
                      ? "border-[#0b1f3a] bg-[#0b1f3a] text-[#d5b13f] shadow-md"
                      : "border-slate-200 bg-white text-slate-600 hover:border-[#d5b13f]"
                  }`}
                >
                  <Icon size={17} />
                  {t(item.translationKey)}
                </button>
              );
            })}
          </div>
        </div>

        {/* YOUTUBE SECTION */}
        {activeTab === "youtube" && (
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div className="overflow-hidden rounded-2xl bg-[#0b1f3a] shadow-xl">
              <div className="aspect-video">
                <iframe
                  className="h-full w-full"
                  src="https://www.youtube.com/embed/SomH8tphQsc"
                  title="Ravindra Vaze YouTube Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>

            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-xs font-bold text-red-600">
                <Youtube size={16} />
                {t("youtubeChannel")}
              </span>

              <h3 className="mt-5 text-3xl font-extrabold text-[#0b1f3a]">
                {t("ravindraVaze")}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-500">
                {t("youtubeDescription")}
              </p>

              <a
                href="https://www.youtube.com/@RavindraVaze-yw8lj"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-6"
              >
                <Youtube size={19} />
                {t("visitYoutube")}
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        )}

        {/* COURSES SECTION */}
        {activeTab === "courses" && (
          <PlaceholderSection
            icon={BookOpen}
            title={t("technicalCourses")}
            description={t("coursesDescription")}
            label={t("coursesComingSoon")}
          />
        )}

        {/* INTERNSHIPS SECTION */}
        {activeTab === "internships" && (
          <PlaceholderSection
            icon={GraduationCap}
            title={t("internshipOpportunities")}
            description={t("internshipDescription")}
            label={t("internshipsComingSoon")}
          />
        )}

        {/* JOBS SECTION */}
        {activeTab === "jobs" && (
          <PlaceholderSection
            icon={BriefcaseBusiness}
            title={t("careerOpportunities")}
            description={t("jobsDescription")}
            label={t("jobsComingSoon")}
          />
        )}
      </div>
    </section>
  );
}

function PlaceholderSection({ icon: Icon, title, description, label }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-[#f7f8fa] px-5 py-16 text-center">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-[#0b1f3a] text-[#d5b13f]">
        <Icon size={30} />
      </span>

      <h3 className="mt-5 text-2xl font-extrabold text-[#0b1f3a]">{title}</h3>

      <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-500">
        {description}
      </p>

      <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#f4edd8] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#a17e24]">
        <PlayCircle size={16} />
        {label}
      </span>
    </div>
  );
}
