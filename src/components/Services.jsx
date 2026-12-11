import {
  Building2,
  ClipboardCheck,
  Blocks,
  FileText,
  Files,
  FileCheck2,
  Landmark,
  HardHat,
  Handshake,
  ArrowUpRight,
} from "lucide-react";

import { useTranslation } from "react-i18next";
import SectionHeading from "./SectionHeading";

const icons = {
  Building2,
  ClipboardCheck,
  Blocks,
  FileText,
  Files,
  FileCheck2,
  Landmark,
  HardHat,
  Handshake,
};

export default function Services() {
  const { t } = useTranslation();

  return (
    <section id="services" className="section-pad bg-white">
      <div className="container-shell">
        <SectionHeading
          eyebrow={t("servicesEyebrow")}
          title={t("servicesTitle")}
          accent={t("servicesAccent")}
          description={t("servicesDescription")}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }, (_, i) => {
            const serviceNumber = i + 1;
            const Icon = Object.values(icons)[i];

            return (
              <article
                key={serviceNumber}
                className="group rounded-2xl border border-slate-100 bg-[#fbfcfd] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#d5b13f]/50 hover:shadow-xl"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-xl bg-[#0b1f3a] text-[#d5b13f] transition group-hover:bg-[#d5b13f] group-hover:text-[#0b1f3a]">
                    <Icon size={26} />
                  </span>

                  <span className="text-sm font-extrabold tracking-widest text-slate-300">
                    0{serviceNumber}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-extrabold text-[#0b1f3a]">
                  {t(`service${serviceNumber}Title`)}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {t(`service${serviceNumber}Description`)}
                </p>

                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#9b7a22]"
                >
                  {t("discussService")}
                  <ArrowUpRight size={16} />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
