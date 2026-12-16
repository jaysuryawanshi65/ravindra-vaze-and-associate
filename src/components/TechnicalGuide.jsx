import { useEffect, useState } from "react";
import {
  Youtube,
  BookOpen,
  GraduationCap,
  BriefcaseBusiness,
  ExternalLink,
  PlayCircle,
  Clock,
  Loader2,
  MapPin,
} from "lucide-react";

import { useTranslation } from "react-i18next";
import { supabase } from "../lib/supabase";

const sections = [
  { id: "youtube", translationKey: "youtubeChannel", icon: Youtube },
  { id: "courses", translationKey: "courses", icon: BookOpen },
  { id: "internships", translationKey: "internships", icon: GraduationCap },
  { id: "jobs", translationKey: "jobs", icon: BriefcaseBusiness },
];

export default function TechnicalGuide() {
  const [activeTab, setActiveTab] = useState("youtube");

  const { t } = useTranslation();

  // COURSES STATES
  const [courses, setCourses] = useState([]);
  const [loadingCourses, setLoadingCourses] = useState(false);
  const [courseError, setCourseError] = useState("");

  // INTERNSHIPS STATES
  const [internships, setInternships] = useState([]);
  const [loadingInternships, setLoadingInternships] = useState(false);
  const [internshipError, setInternshipError] = useState("");

  // JOBS STATES
  const [jobs, setJobs] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(false);
  const [jobError, setJobError] = useState("");

  // =====================================
  // LOAD COURSES
  // =====================================

  useEffect(() => {
    const loadCourses = async () => {
      setLoadingCourses(true);
      setCourseError("");

      const { data, error } = await supabase
        .from("courses")
        .select("*")
        .eq("is_published", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Courses loading error:", error);
        setCourseError(error.message);
      } else {
        setCourses(data || []);
      }

      setLoadingCourses(false);
    };

    loadCourses();
  }, []);

  // =====================================
  // LOAD INTERNSHIPS
  // =====================================

  useEffect(() => {
    const loadInternships = async () => {
      setLoadingInternships(true);
      setInternshipError("");

      const { data, error } = await supabase
        .from("internships")
        .select("*")
        .eq("is_published", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Internships loading error:", error);
        setInternshipError(error.message);
      } else {
        setInternships(data || []);
      }

      setLoadingInternships(false);
    };

    loadInternships();
  }, []);

  // =====================================
  // LOAD JOBS
  // =====================================

  useEffect(() => {
    const loadJobs = async () => {
      setLoadingJobs(true);
      setJobError("");

      const { data, error } = await supabase
        .from("jobs")
        .select("*")
        .eq("is_published", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Jobs loading error:", error);
        setJobError(error.message);
      } else {
        setJobs(data || []);
      }

      setLoadingJobs(false);
    };

    loadJobs();
  }, []);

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

        {/* =====================================
            YOUTUBE SECTION
        ===================================== */}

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

        {/* =====================================
            COURSES SECTION
        ===================================== */}

        {activeTab === "courses" && (
          <div>
            <div className="mb-8 text-center">
              <h3 className="text-2xl font-extrabold text-[#0b1f3a]">
                {t("technicalCourses")}
              </h3>

              <p className="mt-3 text-sm text-slate-500">
                {t("coursesDescription")}
              </p>
            </div>

            {/* LOADING */}
            {loadingCourses && (
              <div className="flex justify-center py-16">
                <Loader2 size={35} className="animate-spin text-[#d5b13f]" />
              </div>
            )}

            {/* ERROR */}
            {!loadingCourses && courseError && (
              <div className="rounded-xl bg-red-50 p-6 text-center text-sm text-red-600">
                Unable to load courses: {courseError}
              </div>
            )}

            {/* EMPTY STATE */}
            {!loadingCourses && !courseError && courses.length === 0 && (
              <PlaceholderSection
                icon={BookOpen}
                title={t("technicalCourses")}
                description={t("coursesDescription")}
                label={t("coursesComingSoon")}
              />
            )}

            {/* COURSE CARDS */}
            {!loadingCourses && !courseError && courses.length > 0 && (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {courses.map((course) => (
                  <div
                    key={course.id}
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="aspect-video overflow-hidden bg-slate-100">
                      {course.image_url ? (
                        <img
                          src={course.image_url}
                          alt={course.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-[#d5b13f]">
                          <BookOpen size={55} />
                        </div>
                      )}
                    </div>

                    <div className="p-5">
                      <h4 className="text-lg font-extrabold text-[#0b1f3a]">
                        {course.title}
                      </h4>

                      {course.description && (
                        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">
                          {course.description}
                        </p>
                      )}

                      {course.duration && (
                        <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-500">
                          <Clock size={15} className="text-[#c39d31]" />
                          {course.duration}
                        </div>
                      )}

                      {course.course_url && (
                        <a
                          href={course.course_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0b1f3a] px-5 py-3 text-sm font-bold text-[#d5b13f] transition hover:bg-[#17365f]"
                        >
                          Explore Course
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* =====================================
            INTERNSHIPS SECTION
        ===================================== */}

        {activeTab === "internships" && (
          <div>
            <div className="mb-8 text-center">
              <h3 className="text-2xl font-extrabold text-[#0b1f3a]">
                {t("internshipOpportunities")}
              </h3>

              <p className="mt-3 text-sm text-slate-500">
                {t("internshipDescription")}
              </p>
            </div>

            {/* LOADING */}
            {loadingInternships && (
              <div className="flex justify-center py-16">
                <Loader2 size={35} className="animate-spin text-[#d5b13f]" />
              </div>
            )}

            {/* ERROR */}
            {!loadingInternships && internshipError && (
              <div className="rounded-xl bg-red-50 p-6 text-center text-sm text-red-600">
                Unable to load internships: {internshipError}
              </div>
            )}

            {/* EMPTY STATE */}
            {!loadingInternships &&
              !internshipError &&
              internships.length === 0 && (
                <PlaceholderSection
                  icon={GraduationCap}
                  title={t("internshipOpportunities")}
                  description={t("internshipDescription")}
                  label={t("internshipsComingSoon")}
                />
              )}

            {/* INTERNSHIP CARDS */}
            {!loadingInternships &&
              !internshipError &&
              internships.length > 0 && (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {internships.map((internship) => (
                    <div
                      key={internship.id}
                      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#0b1f3a] text-[#d5b13f]">
                        <GraduationCap size={26} />
                      </div>

                      <h4 className="mt-5 text-lg font-extrabold text-[#0b1f3a]">
                        {internship.title}
                      </h4>

                      {internship.location && (
                        <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                          <MapPin size={16} className="text-[#c39d31]" />
                          {internship.location}
                        </p>
                      )}

                      {internship.description && (
                        <p className="mt-3 text-sm leading-6 text-slate-500">
                          {internship.description}
                        </p>
                      )}

                      {internship.application_url && (
                        <a
                          href={internship.application_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0b1f3a] px-5 py-3 text-sm font-bold text-[#d5b13f] transition hover:bg-[#17365f]"
                        >
                          Apply Now
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}
          </div>
        )}

        {/* =====================================
            JOBS SECTION
        ===================================== */}

        {activeTab === "jobs" && (
          <div>
            <div className="mb-8 text-center">
              <h3 className="text-2xl font-extrabold text-[#0b1f3a]">
                {t("careerOpportunities")}
              </h3>

              <p className="mt-3 text-sm text-slate-500">
                {t("jobsDescription")}
              </p>
            </div>

            {/* LOADING */}
            {loadingJobs && (
              <div className="flex justify-center py-16">
                <Loader2 size={35} className="animate-spin text-[#d5b13f]" />
              </div>
            )}

            {/* ERROR */}
            {!loadingJobs && jobError && (
              <div className="rounded-xl bg-red-50 p-6 text-center text-sm text-red-600">
                Unable to load jobs: {jobError}
              </div>
            )}

            {/* EMPTY STATE */}
            {!loadingJobs && !jobError && jobs.length === 0 && (
              <PlaceholderSection
                icon={BriefcaseBusiness}
                title={t("careerOpportunities")}
                description={t("jobsDescription")}
                label={t("jobsComingSoon")}
              />
            )}

            {/* JOB CARDS */}
            {!loadingJobs && !jobError && jobs.length > 0 && (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {jobs.map((job) => (
                  <div
                    key={job.id}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#0b1f3a] text-[#d5b13f]">
                      <BriefcaseBusiness size={26} />
                    </div>

                    <h4 className="mt-5 text-lg font-extrabold text-[#0b1f3a]">
                      {job.title}
                    </h4>

                    <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-500">
                      {job.location && (
                        <span className="flex items-center gap-2">
                          <MapPin size={16} className="text-[#c39d31]" />
                          {job.location}
                        </span>
                      )}

                      {job.job_type && (
                        <span className="rounded-full bg-[#f4edd8] px-3 py-1 text-xs font-bold text-[#a17e24]">
                          {job.job_type}
                        </span>
                      )}
                    </div>

                    {job.description && (
                      <p className="mt-4 line-clamp-4 text-sm leading-6 text-slate-500">
                        {job.description}
                      </p>
                    )}

                    {job.application_url && (
                      <a
                        href={job.application_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0b1f3a] px-5 py-3 text-sm font-bold text-[#d5b13f] transition hover:bg-[#17365f]"
                      >
                        Apply Now
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

// =====================================
// PLACEHOLDER COMPONENT
// =====================================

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
