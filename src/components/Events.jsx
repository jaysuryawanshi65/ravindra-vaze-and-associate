import { useEffect, useState } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Images,
  RefreshCw,
} from "lucide-react";
import { useTranslation } from "react-i18next";

import { supabase } from "../lib/supabase";

// EXISTING CATEGORY TRANSLATIONS
const CATEGORY_TRANSLATIONS = {
  ultratech: "ultratechEvent",
  acc: "accCement",
  architect: "architectEvent",
  engineer: "engineerEvent",
  awards: "awardEvent",
};

export default function Events() {
  const [categories, setCategories] = useState([]);
  const [events, setEvents] = useState([]);

  const [activeCategory, setActiveCategory] = useState(null);
  const [selected, setSelected] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { t } = useTranslation();

  // FETCH CATEGORIES AND PUBLISHED EVENTS
  const loadEventsData = async () => {
    setLoading(true);
    setError("");

    try {
      const [categoryResult, eventResult] = await Promise.all([
        supabase
          .from("event_categories")
          .select("*")
          .eq("is_active", true)
          .order("sort_order", { ascending: true }),

        supabase
          .from("events")
          .select("*")
          .eq("is_published", true)
          .order("sort_order", { ascending: true })
          .order("created_at", { ascending: false }),
      ]);

      if (categoryResult.error) {
        throw categoryResult.error;
      }

      if (eventResult.error) {
        throw eventResult.error;
      }

      const categoryData = categoryResult.data || [];
      const eventData = eventResult.data || [];

      setCategories(categoryData);
      setEvents(eventData);

      // KEEP CURRENT CATEGORY IF IT STILL EXISTS
      setActiveCategory((current) => {
        const stillExists = categoryData.some(
          (category) => category.slug === current,
        );

        if (stillExists) return current;

        return categoryData[0]?.slug || null;
      });

      setSelected(null);
    } catch (err) {
      console.error("Events loading error:", err);
      setError("Unable to load events. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEventsData();
  }, []);

  // GET ACTIVE CATEGORY
  const activeEvent = categories.find(
    (category) => category.slug === activeCategory,
  );

  // CATEGORY DISPLAY NAME
  const categoryName = (category) => {
    const translationKey = CATEGORY_TRANSLATIONS[category.slug];

    // Existing five categories retain translations.
    // Custom categories display their database name.
    return translationKey ? t(translationKey) : category.name;
  };

  // GET PHOTOS FOR ACTIVE CATEGORY
  const images = events.filter(
    (event) =>
      event.category === activeCategory && event.image_url,
  );

  // LIGHTBOX NAVIGATION
  const moveImage = (direction) => {
    setSelected((current) => {
      if (current === null || images.length === 0) return null;

      return (current + direction + images.length) % images.length;
    });
  };

  return (
    <section id="events" className="section-pad bg-[#f7f8fa]">
      <div className="container-shell">

        {/* HEADING */}
        <div className="mb-10 text-center">
          <p className="eyebrow">{t("ourEvents")}</p>

          <h2 className="mt-3 font-[Manrope] text-3xl font-extrabold text-[#0b1f3a] sm:text-4xl">
            {t("eventsTitle")}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500">
            {t("eventsDescription")}
          </p>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="py-16 text-center">
            <RefreshCw
              size={35}
              className="mx-auto animate-spin text-[#c39d31]"
            />

            <p className="mt-4 text-sm text-slate-500">
              Loading event categories...
            </p>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="rounded-2xl bg-white p-12 text-center">
            <p className="text-red-600">{error}</p>

            <button
              onClick={loadEventsData}
              className="mt-5 rounded-lg bg-[#0b1f3a] px-6 py-3 text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {/* CATEGORY TABS */}
        {!loading && !error && categories.length > 0 && (
          <div className="mb-9 overflow-x-auto">
            <div className="flex min-w-max justify-center gap-3 pb-2">

              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => {
                    setActiveCategory(category.slug);
                    setSelected(null);
                  }}
                  className={`rounded-full border px-6 py-3 text-sm font-bold transition ${
                    activeCategory === category.slug
                      ? "border-[#0b1f3a] bg-[#0b1f3a] text-[#d5b13f] shadow-md"
                      : "border-slate-200 bg-white text-slate-600 hover:border-[#d5b13f] hover:text-[#a17e24]"
                  }`}
                >
                  {categoryName(category)}
                </button>
              ))}

            </div>
          </div>
        )}

        {/* GALLERY HEADER */}
        {!loading && !error && activeEvent && (
          <div className="mb-6 flex items-center gap-2 text-sm font-bold text-[#0b1f3a]">

            <Images size={20} className="text-[#bd982f]" />

            {categoryName(activeEvent)}

            <span className="text-slate-400">
              · {images.length} {t("photos")}
            </span>

          </div>
        )}

        {/* IMAGE GRID */}
        {!loading && !error && images.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">

            {images.map((event, index) => (
              <button
                key={event.id}
                onClick={() => setSelected(index)}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={event.image_url}
                    alt={event.title || `${categoryName(activeEvent)} ${index + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
              </button>
            ))}

          </div>
        )}

        {/* EMPTY CATEGORY */}
        {!loading &&
          !error &&
          activeEvent &&
          images.length === 0 && (
            <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white px-5 py-20 text-center">

              <Images
                size={45}
                className="mx-auto text-[#c39d31]"
              />

              <h3 className="mt-4 text-lg font-extrabold text-[#0b1f3a]">
                {t("photosComingSoon")}
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {t("eventPhotosDescription")}
              </p>

            </div>
          )}

        {/* NO CATEGORIES */}
        {!loading && !error && categories.length === 0 && (
          <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white px-5 py-20 text-center">

            <Images
              size={45}
              className="mx-auto text-[#c39d31]"
            />

            <h3 className="mt-4 text-lg font-extrabold text-[#0b1f3a]">
              {t("photosComingSoon")}
            </h3>

          </div>
        )}

      </div>

      {/* IMAGE LIGHTBOX */}
      {selected !== null && images[selected] && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#061426]/95 p-4"
          onClick={() => setSelected(null)}
        >

          {/* CLOSE */}
          <button
            className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white"
            onClick={() => setSelected(null)}
          >
            <X size={25} />
          </button>

          {/* PREVIOUS */}
          <button
            className="absolute left-3 top-1/2 rounded-full bg-white/10 p-3 text-white sm:left-8"
            onClick={(e) => {
              e.stopPropagation();
              moveImage(-1);
            }}
          >
            <ChevronLeft size={25} />
          </button>

          {/* IMAGE */}
          <div onClick={(e) => e.stopPropagation()}>

            <img
              src={images[selected].image_url}
              alt={images[selected].title || "Event photo"}
              className="max-h-[80vh] max-w-[85vw] rounded-xl object-contain"
            />

            <p className="mt-3 text-center text-sm font-semibold text-white">
              {selected + 1} / {images.length}
            </p>

          </div>

          {/* NEXT */}
          <button
            className="absolute right-3 top-1/2 rounded-full bg-white/10 p-3 text-white sm:right-8"
            onClick={(e) => {
              e.stopPropagation();
              moveImage(1);
            }}
          >
            <ChevronRight size={25} />
          </button>

        </div>
      )}

    </section>
  );
}