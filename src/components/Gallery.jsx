import { useMemo, useState } from "react";
import { X, ChevronLeft, ChevronRight, Images } from "lucide-react";
import { useTranslation } from "react-i18next";
import SectionHeading from "./SectionHeading";

const pages = Array.from({ length: 93 }, (_, i) => ({
  src: `/images/portfolio/page_${String(i + 1).padStart(3, "0")}.jpg`,
  num: i + 1,
}));

// Temporary category mapping
const categories = [
  { id: "all", label: "All Photos", start: 1, end: 93 },
  { id: "residential", label: "Residential Projects", start: 1, end: 20 },
  { id: "commercial", label: "Commercial Projects", start: 21, end: 40 },
  { id: "redevelopment", label: "Redevelopment", start: 41, end: 55 },
  { id: "site", label: "Site Visits", start: 56, end: 70 },
  { id: "meetings", label: "Meetings & Events", start: 71, end: 85 },
  { id: "other", label: "Other Activities", start: 86, end: 93 },
];

export default function Gallery() {
  const { t } = useTranslation();

  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");

  const perPage = 12;

  const filteredPages = useMemo(() => {
    const category = categories.find(
      (item) => item.id === activeCategory
    );

    if (activeCategory === "all") return pages;

    return pages.filter(
      (item) =>
        item.num >= category.start &&
        item.num <= category.end
    );
  }, [activeCategory]);

  const total = Math.ceil(filteredPages.length / perPage);

  const visible = useMemo(
    () => filteredPages.slice(page * perPage, (page + 1) * perPage),
    [filteredPages, page]
  );

  const changeCategory = (categoryId) => {
    setActiveCategory(categoryId);
    setPage(0);
  };

  const move = (delta) => {
    setSelected((current) => {
      if (current === null) return null;

      return (current + delta + pages.length) % pages.length;
    });
  };

  return (
    <section id="gallery" className="section-pad bg-white">
      <div className="container-shell">

        <SectionHeading
          eyebrow={t("galleryEyebrow")}
          title={t("galleryTitle")}
          accent={t("galleryAccent")}
          description={t("galleryDescription")}
        />

        {/* CATEGORY TABS */}
        <div className="mb-8 overflow-x-auto">
          <div className="flex min-w-max items-center gap-3 pb-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => changeCategory(category.id)}
                className={`rounded-full border px-5 py-3 text-sm font-bold transition ${
                  activeCategory === category.id
                    ? "border-[#0b1f3a] bg-[#0b1f3a] text-[#d5b13f] shadow-md"
                    : "border-slate-200 bg-white text-slate-600 hover:border-[#d5b13f] hover:text-[#a17e24]"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* GALLERY HEADER */}
        <div className="mb-7 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-bold text-[#0b1f3a]">
            <Images size={19} className="text-[#bd982f]" />

            {t("portfolioGallery")}

            <span className="text-slate-400">
              · {filteredPages.length} Photos
            </span>
          </div>

          <span className="text-xs font-semibold text-slate-400">
            {t("page")} {page + 1} {t("of")} {total}
          </span>
        </div>

        {/* IMAGE GRID */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {visible.map((item) => (
            <button
              key={item.num}
              onClick={() => setSelected(item.num - 1)}
              className="group overflow-hidden rounded-xl border border-slate-200 bg-slate-50 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  loading="lazy"
                  src={item.src}
                  alt={`${t("portfolioPage")} ${item.num}`}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex items-center justify-between px-3 py-3">
                <span className="text-xs font-bold text-[#0b1f3a]">
                  {t("portfolioPage")} {item.num}
                </span>

                <span className="text-[10px] font-bold uppercase tracking-wider text-[#a17e24]">
                  {t("view")}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* PAGINATION */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            disabled={page === 0}
            onClick={() => setPage((p) => p - 1)}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-bold text-[#0b1f3a] disabled:opacity-30"
          >
            {t("previous")}
          </button>

          <span className="text-sm font-semibold text-slate-500">
            {page + 1} / {total}
          </span>

          <button
            disabled={page === total - 1}
            onClick={() => setPage((p) => p + 1)}
            className="rounded-lg bg-[#0b1f3a] px-4 py-2 text-sm font-bold text-white disabled:opacity-30"
          >
            {t("next")}
          </button>
        </div>
      </div>

      {/* IMAGE LIGHTBOX */}
      {selected !== null && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#061426]/95 p-4"
          onClick={() => setSelected(null)}
        >
          <button
            className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white"
            onClick={() => setSelected(null)}
            aria-label={t("close")}
          >
            <X />
          </button>

          <button
            className="absolute left-3 top-1/2 rounded-full bg-white/10 p-3 text-white sm:left-8"
            onClick={(e) => {
              e.stopPropagation();
              move(-1);
            }}
            aria-label={t("previous")}
          >
            <ChevronLeft />
          </button>

          <div
            className="max-h-[85vh] max-w-[90vw]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={pages[selected].src}
              alt={`${t("portfolioPage")} ${selected + 1}`}
              className="max-h-[80vh] max-w-full rounded-lg object-contain"
            />

            <p className="mt-3 text-center text-sm font-semibold text-white">
              {t("portfolioPage")} {selected + 1} {t("of")} 93
            </p>
          </div>

          <button
            className="absolute right-3 top-1/2 rounded-full bg-white/10 p-3 text-white sm:right-8"
            onClick={(e) => {
              e.stopPropagation();
              move(1);
            }}
            aria-label={t("next")}
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </section>
  );
}