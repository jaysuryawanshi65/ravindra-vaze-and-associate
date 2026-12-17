import { useEffect, useMemo, useState } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Images,
} from "lucide-react";
import { useTranslation } from "react-i18next";

import SectionHeading from "./SectionHeading";
import { supabase } from "../lib/supabase";

const CATEGORIES = [
  { id: "all", label: "All Photos" },
  { id: "residential", label: "Residential Projects" },
  { id: "commercial", label: "Commercial Projects" },
  { id: "redevelopment", label: "Redevelopment" },
  { id: "site", label: "Site Visits" },
  { id: "meetings", label: "Meetings & Events" },
  { id: "other", label: "Other Activities" },
];

export default function Gallery() {
  const { t } = useTranslation();

  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");

  const perPage = 12;

  // =====================================
  // LOAD PUBLISHED PHOTOS FROM SUPABASE
  // =====================================

  const loadPhotos = async () => {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("gallery")
      .select("id, title, image_url, category, sort_order, created_at")
      .eq("is_published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Gallery loading error:", error);

      setError(
        "Unable to load gallery. Please try again later."
      );

      setPhotos([]);
    } else {
      setPhotos(data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadPhotos();
  }, []);

  // =====================================
  // FILTER AND SORT PHOTOS BY CATEGORY
  // =====================================

  const filteredPhotos = useMemo(() => {
    let result = [...photos];

    if (activeCategory !== "all") {
      result = result.filter(
        (photo) => photo.category === activeCategory
      );
    }

    return result.sort((a, b) => {
      const difference =
        (Number(a.sort_order) || 0) -
        (Number(b.sort_order) || 0);

      if (difference !== 0) return difference;

      return (
        new Date(b.created_at || 0) -
        new Date(a.created_at || 0)
      );
    });
  }, [photos, activeCategory]);

  // =====================================
  // PAGINATION
  // =====================================

  const totalPages = Math.ceil(
    filteredPhotos.length / perPage
  );

  const visiblePhotos = useMemo(() => {
    return filteredPhotos.slice(
      page * perPage,
      (page + 1) * perPage
    );
  }, [filteredPhotos, page]);

  // =====================================
  // CHANGE CATEGORY
  // =====================================

  const changeCategory = (categoryId) => {
    setActiveCategory(categoryId);
    setPage(0);
    setSelected(null);
  };

  // =====================================
  // LIGHTBOX NAVIGATION
  // =====================================

  const move = (delta) => {
    setSelected((current) => {
      if (
        current === null ||
        filteredPhotos.length === 0
      ) {
        return null;
      }

      return (
        (current + delta + filteredPhotos.length) %
        filteredPhotos.length
      );
    });
  };

  // =====================================
  // CATEGORY LABEL
  // =====================================

  const categoryName = (id) => {
    return (
      CATEGORIES.find(
        (category) => category.id === id
      )?.label || id
    );
  };

  // =====================================
  // MAIN UI
  // =====================================

  return (
    <section id="gallery" className="section-pad bg-white">
      <div className="container-shell">
        {/* SECTION HEADING */}

        <SectionHeading
          eyebrow={t("galleryEyebrow")}
          title={t("galleryTitle")}
          accent={t("galleryAccent")}
          description={t("galleryDescription")}
        />

        {/* LOADING */}

        {loading ? (
          <div className="py-20 text-center">
            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-[#c39d31]" />

            <p className="mt-4 text-sm font-semibold text-slate-500">
              Loading gallery...
            </p>
          </div>
        ) : error ? (
          /* ERROR */

          <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-16 text-center">
            <p className="font-semibold text-red-600">
              {error}
            </p>

            <button
              onClick={loadPhotos}
              className="mt-5 rounded-lg bg-[#0b1f3a] px-5 py-3 text-sm font-bold text-white"
            >
              Retry
            </button>
          </div>
        ) : photos.length === 0 ? (
          /* EMPTY GALLERY */

          <div className="mx-auto max-w-2xl rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-6 py-20 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#0b1f3a]">
              <Images
                size={38}
                className="text-[#d5b13f]"
              />
            </div>

            <h3 className="mt-6 text-2xl font-extrabold text-[#0b1f3a]">
              Gallery Coming Soon
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500">
              Our portfolio gallery is being updated.
              New project photographs will be available soon.
            </p>
          </div>
        ) : (
          <>
            {/* CATEGORY TABS */}

            <div className="mb-8 overflow-x-auto">
              <div className="flex min-w-max items-center gap-3 pb-2">
                {CATEGORIES.map((category) => (
                  <button
                    key={category.id}
                    onClick={() =>
                      changeCategory(category.id)
                    }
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
                <Images
                  size={19}
                  className="text-[#bd982f]"
                />

                {t("portfolioGallery")}

                <span className="text-slate-400">
                  · {filteredPhotos.length} Photos
                </span>
              </div>

              <span className="text-xs font-semibold text-slate-400">
                {t("page")} {page + 1} {t("of")}{" "}
                {totalPages}
              </span>
            </div>

            {/* IMAGE GRID */}

            {filteredPhotos.length === 0 ? (
              <div className="rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 py-16 text-center">
                <Images
                  size={40}
                  className="mx-auto text-[#c39d31]"
                />

                <h3 className="mt-4 font-bold text-[#0b1f3a]">
                  No Photos in This Category
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Please explore another category.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {visiblePhotos.map((photo) => {
                  const photoIndex =
                    filteredPhotos.findIndex(
                      (item) => item.id === photo.id
                    );

                  return (
                    <button
                      key={photo.id}
                      onClick={() =>
                        setSelected(photoIndex)
                      }
                      className="group overflow-hidden rounded-xl border border-slate-200 bg-slate-50 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div className="aspect-[4/3] overflow-hidden">
                        <img
                          loading="lazy"
                          src={photo.image_url}
                          alt={
                            photo.title || "Portfolio Photo"
                          }
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="px-3 py-3">
                        <span className="block truncate text-xs font-bold text-[#0b1f3a]">
                          {photo.title || "Portfolio Photo"}
                        </span>

                        <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-[#a17e24]">
                          {categoryName(photo.category)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* PAGINATION */}

            {totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-3">
                <button
                  disabled={page === 0}
                  onClick={() =>
                    setPage((previous) => previous - 1)
                  }
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-bold text-[#0b1f3a] disabled:opacity-30"
                >
                  {t("previous")}
                </button>

                <span className="text-sm font-semibold text-slate-500">
                  {page + 1} / {totalPages}
                </span>

                <button
                  disabled={page >= totalPages - 1}
                  onClick={() =>
                    setPage((previous) => previous + 1)
                  }
                  className="rounded-lg bg-[#0b1f3a] px-4 py-2 text-sm font-bold text-white disabled:opacity-30"
                >
                  {t("next")}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* IMAGE LIGHTBOX */}

      {selected !== null && filteredPhotos[selected] && (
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
              src={filteredPhotos[selected].image_url}
              alt={
                filteredPhotos[selected].title ||
                "Portfolio Photo"
              }
              className="max-h-[80vh] max-w-full rounded-lg object-contain"
            />

            <p className="mt-3 text-center text-sm font-semibold text-white">
              {filteredPhotos[selected].title}
            </p>

            <p className="mt-1 text-center text-xs text-slate-300">
              {selected + 1} of {filteredPhotos.length}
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