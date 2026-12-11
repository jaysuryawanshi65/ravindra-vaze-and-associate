import { ClipboardCheck, FileCheck2, HardHat, Landmark } from "lucide-react";
import SectionHeading from "./SectionHeading";
import {
  redevelopmentChecklist,
  redevelopmentServices,
} from "../data/siteData";
const columns = [
  { key: "legal", title: "Legal & Ownership Documents", icon: Landmark },
  { key: "technical", title: "Technical & Project Documents", icon: HardHat },
  {
    key: "compliance",
    title: "Financial & Compliance Documents",
    icon: FileCheck2,
  },
];
export default function Redevelopment() {
  return (
    <section id="redevelopment" className="section-pad bg-[#f7f8fa]">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Redevelopment Consultancy"
          title="Plan Your Redevelopment"
          accent="With Clarity"
          description="The 2026 company portfolio includes this required-documents checklist for redevelopment projects. Requirements may vary by project and authority."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {columns.map(({ key, title, icon: Icon }) => (
            <article
              key={key}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#0b1f3a] text-[#d5b13f]">
                  <Icon size={23} />
                </span>
                <h3 className="text-lg font-extrabold text-[#0b1f3a]">
                  {title}
                </h3>
              </div>
              <ul className="mt-6 space-y-3">
                {redevelopmentChecklist[key].map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-6 text-slate-600"
                  >
                    <ClipboardCheck
                      size={17}
                      className="mt-1 shrink-0 text-[#b8952e]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-10 rounded-3xl bg-[#0b1f3a] p-7 text-white sm:p-10">
          <p className="eyebrow">Additional Services Listed in Portfolio</p>
          <h3 className="mt-3 text-2xl font-extrabold">
            Redevelopment & Technical Support
          </h3>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {redevelopmentServices.map((s, i) => (
              <div
                key={s}
                className="rounded-xl border border-white/10 bg-white/[.05] p-4"
              >
                <span className="text-xs font-extrabold text-[#d5b13f]">
                  0{i + 1}
                </span>
                <p className="mt-2 text-sm font-bold">{s}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs leading-6 text-slate-400">
            Checklist transcribed from the company portfolio’s “Comprehensive
            Checklist for Redevelopment Projects 2026” (portfolio page 89). It
            is presented as source material, not as a substitute for
            project-specific legal or statutory advice.
          </p>
        </div>
      </div>
    </section>
  );
}
