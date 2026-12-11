import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Images } from "lucide-react";
import { useTranslation } from "react-i18next";

const eventCategories = [
  {
    id: "ultratech",
    translationKey: "ultratechEvent",
    images: [],
  },
  {
    id: "acc",
    translationKey: "accCement",
    images: [],
  },
  {
    id: "architect",
    translationKey: "architectEvent",
    images: [],
  },
  {
    id: "engineer",
    translationKey: "engineerEvent",
    images: [],
  },
  {
    id: "awards",
    translationKey: "awardEvent",
    images: [],
  },
];

export default function Events() {
  const [activeCategory, setActiveCategory] = useState("ultratech");
  const [selected, setSelected] = useState(null);

  const { t } = useTranslation();

  const activeEvent = eventCategories.find(
    (event) => event.id === activeCategory,
  );

  const images = activeEvent.images;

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

        {/* CATEGORY TABS */}
        <div className="mb-9 overflow-x-auto">
          <div className="flex min-w-max justify-center gap-3 pb-2">
            {eventCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  setActiveCategory(category.id);
                  setSelected(null);
                }}
                className={`rounded-full border px-6 py-3 text-sm font-bold transition ${
                  activeCategory === category.id
                    ? "border-[#0b1f3a] bg-[#0b1f3a] text-[#d5b13f] shadow-md"
                    : "border-slate-200 bg-white text-slate-600 hover:border-[#d5b13f] hover:text-[#a17e24]"
                }`}
              >
                {t(category.translationKey)}
              </button>
            ))}
          </div>
        </div>

        {/* GALLERY HEADER */}
        <div className="mb-6 flex items-center gap-2 text-sm font-bold text-[#0b1f3a]">
          <Images size={20} className="text-[#bd982f]" />

          {t(activeEvent.translationKey)}

          <span className="text-slate-400">
            · {images.length} {t("photos")}
          </span>
        </div>

        {/* IMAGE GRID */}
        {images.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {images.map((src, index) => (
              <button
                key={index}
                onClick={() => setSelected(index)}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={src}
                    alt={`${t(activeEvent.translationKey)} ${index + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
              </button>
            ))}
          </div>
        ) : (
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
      </div>

      {/* IMAGE LIGHTBOX */}
      {selected !== null && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#061426]/95 p-4"
          onClick={() => setSelected(null)}
        >
          <button
            className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white"
            onClick={() => setSelected(null)}
          >
            <X size={25} />
          </button>

          <button
            className="absolute left-3 top-1/2 rounded-full bg-white/10 p-3 text-white sm:left-8"
            onClick={(e) => {
              e.stopPropagation();
              moveImage(-1);
            }}
          >
            <ChevronLeft size={25} />
          </button>

          <div onClick={(e) => e.stopPropagation()}>
            <img
              src={images[selected]}
              alt={`${t(activeEvent.translationKey)} ${selected + 1}`}
              className="max-h-[80vh] max-w-[85vw] rounded-xl object-contain"
            />

            <p className="mt-3 text-center text-sm font-semibold text-white">
              {selected + 1} / {images.length}
            </p>
          </div>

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
