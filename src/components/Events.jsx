import { useEffect, useState } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Images,
  RefreshCw,
  Calendar,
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

    return translationKey ? t(translationKey) : category.name;
  };

  // GET PHOTOS FOR ACTIVE CATEGORY
  const images = events.filter(
    (event) => event.category === activeCategory && event.image_url,
  );

  // FORMAT EVENT DATE
  const formatEventDate = (date) => {
    if (!date) return null;

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  // LIGHTBOX NAVIGATION
  const moveImage = (direction) => {
    setSelected((current) => {
      if (current === null || images.length === 0) return null;

      return (current + direction + images.length) % images.length;
    });
  };

  const selectedEvent = selected !== null ? images[selected] : null;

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

        {/* IMAGE GRID WITH EVENT DETAILS */}
        {!loading && !error && images.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((event, index) => (
              <div
                key={event.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* EVENT IMAGE */}
                <button
                  type="button"
                  onClick={() => setSelected(index)}
                  className="block w-full overflow-hidden"
                  aria-label={`View ${event.title || "event"} photo`}
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <img
                      src={event.image_url}
                      alt={
                        event.title ||
                        `${categoryName(activeEvent)} ${index + 1}`
                      }
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                </button>

                {/* EVENT DETAILS */}
                <div className="p-5">
                  {/* CATEGORY */}
                  <span className="inline-block rounded-full bg-[#f4edd8] px-3 py-1 text-xs font-bold text-[#a17e24]">
                    {categoryName(activeEvent)}
                  </span>

                  {/* TITLE */}
                  <h3 className="mt-3 text-lg font-extrabold text-[#0b1f3a]">
                    {event.title}
                  </h3>

                  {/* DESCRIPTION */}
                  {event.description && (
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {event.description}
                    </p>
                  )}

                  {/* EVENT DATE */}
                  {event.event_date && (
                    <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-500">
                      <Calendar size={16} className="text-[#c39d31]" />

                      {formatEventDate(event.event_date)}
                    </div>
                  )}

                  {/* VIEW PHOTO */}
                  <button
                    type="button"
                    onClick={() => setSelected(index)}
                    className="mt-4 text-sm font-bold text-[#a17e24] transition hover:text-[#0b1f3a]"
                  >
                    View Photo →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* EMPTY CATEGORY */}
        {!loading && !error && activeEvent && images.length === 0 && (
          <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white px-5 py-20 text-center">
            <Images size={45} className="mx-auto text-[#c39d31]" />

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
            <Images size={45} className="mx-auto text-[#c39d31]" />

            <h3 className="mt-4 text-lg font-extrabold text-[#0b1f3a]">
              {t("photosComingSoon")}
            </h3>
          </div>
        )}
      </div>

      {/* IMAGE LIGHTBOX */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-[#061426]/95 p-4"
          onClick={() => setSelected(null)}
        >
          {/* CLOSE */}
          <button
            className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
            onClick={() => setSelected(null)}
          >
            <X size={25} />
          </button>

          {/* PREVIOUS */}
          <button
            className="absolute left-3 top-1/2 z-10 rounded-full bg-white/10 p-3 text-white sm:left-8"
            onClick={(e) => {
              e.stopPropagation();
              moveImage(-1);
            }}
          >
            <ChevronLeft size={25} />
          </button>

          {/* IMAGE AND DETAILS */}
          <div
            className="my-10 w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex min-h-[250px] items-center justify-center">
              <img
                src={selectedEvent.image_url}
                alt={selectedEvent.title || "Event photo"}
                className="max-h-[65vh] max-w-full rounded-xl object-contain"
              />
            </div>

            {/* LIGHTBOX DETAILS */}
            <div className="mx-auto mt-5 max-w-2xl rounded-xl bg-white p-5 sm:p-6">
              <span className="inline-block rounded-full bg-[#f4edd8] px-3 py-1 text-xs font-bold text-[#a17e24]">
                {categoryName(activeEvent)}
              </span>

              <h3 className="mt-3 text-xl font-extrabold text-[#0b1f3a] sm:text-2xl">
                {selectedEvent.title}
              </h3>

              {selectedEvent.description && (
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {selectedEvent.description}
                </p>
              )}

              {selectedEvent.event_date && (
                <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-slate-500">
                  <Calendar size={17} className="text-[#c39d31]" />

                  {formatEventDate(selectedEvent.event_date)}
                </div>
              )}

              <p className="mt-4 text-center text-xs font-semibold text-slate-400">
                {selected + 1} / {images.length}
              </p>
            </div>
          </div>

          {/* NEXT */}
          <button
            className="absolute right-3 top-1/2 z-10 rounded-full bg-white/10 p-3 text-white sm:right-8"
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
