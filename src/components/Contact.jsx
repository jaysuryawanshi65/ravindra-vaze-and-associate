import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Mail, Phone, MapPin, MessageCircle, Send, Clock3 } from "lucide-react";

import SectionHeading from "./SectionHeading";
import { company } from "../data/siteData";

export default function Contact() {
  const { t } = useTranslation();

  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const submit = (e) => {
    e.preventDefault();

    // Professional WhatsApp Message
    const text = `
${t("contactWhatsappGreeting")}

I would like to enquire about your services.

━━━━━━━━━━━━━━━━━━━━
📋 CONTACT DETAILS
━━━━━━━━━━━━━━━━━━━━

👤 Name: ${form.name.trim()}
📧 Email: ${form.email.trim() || "Not provided"}
🛠️ Service Required: ${form.service}

━━━━━━━━━━━━━━━━━━━━
💬 MESSAGE
━━━━━━━━━━━━━━━━━━━━

${form.message.trim()}

━━━━━━━━━━━━━━━━━━━━

Thank you for your time.

Regards,
${form.name.trim()}
    `.trim();

    const whatsappURL = `https://wa.me/91${company.phone}?text=${encodeURIComponent(
      text,
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  const services = t("contactServiceOptions", {
    returnObjects: true,
  });

  return (
    <section id="contact" className="section-pad bg-[#f7f8fa]">
      <div className="container-shell">
        <SectionHeading
          eyebrow={t("contactEyebrow")}
          title={t("contactTitle")}
          accent={t("contactAccent")}
          description={t("contactDescription")}
        />

        <div className="grid overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-[.85fr_1.15fr]">
          {/* Contact Information */}
          <div className="bg-[#0b1f3a] p-8 text-white sm:p-10">
            <p className="eyebrow">{t("contactInformation")}</p>

            <h3 className="mt-4 text-3xl font-extrabold">
              {t("contactWelcome")}
            </h3>

            <p className="mt-4 leading-7 text-slate-300">{t("contactIntro")}</p>

            <div className="mt-9 space-y-6">
              <a
                href={`tel:${company.phone}`}
                className="flex items-center gap-4"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#d5b13f] text-[#0b1f3a]">
                  <Phone />
                </span>

                <span>
                  <small className="block text-slate-400">
                    {t("contactCall")}
                  </small>

                  <b className="mt-1 block">+91 {company.phone}</b>
                </span>
              </a>

              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-4"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-[#d5b13f]">
                  <Mail />
                </span>

                <span className="min-w-0">
                  <small className="block text-slate-400">
                    {t("contactEmail")}
                  </small>

                  <b className="mt-1 block break-all">{company.email}</b>
                </span>
              </a>

              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-[#d5b13f]">
                  <MapPin />
                </span>

                <span>
                  <small className="block text-slate-400">
                    {t("contactLocation")}
                  </small>

                  <b className="mt-1 block">{company.location}</b>
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-[#d5b13f]">
                  <Clock3 />
                </span>

                <span>
                  <small className="block text-slate-400">
                    {t("contactServiceAreas")}
                  </small>

                  <b className="mt-1 block">
                    {company.serviceAreas.join(" · ")}
                  </b>
                </span>
              </div>
            </div>

            <a
              href={`https://wa.me/91${company.phone}`}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex items-center gap-2 rounded-xl bg-[#1fae61] px-5 py-3 font-bold text-white transition hover:bg-[#168c4d]"
            >
              <MessageCircle size={19} />
              {t("contactWhatsApp")}
            </a>
          </div>

          {/* Enquiry Form */}
          <form onSubmit={submit} className="p-8 sm:p-10">
            <h3 className="text-2xl font-extrabold text-[#0b1f3a]">
              {t("contactFormTitle")}
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              {t("contactFormDescription")}
            </p>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              {/* Name */}
              <label className="text-sm font-bold text-slate-700">
                {t("contactName")}

                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-[#bd982f]"
                  placeholder={t("contactNamePlaceholder")}
                />
              </label>

              {/* Email */}
              <label className="text-sm font-bold text-slate-700">
                {t("contactEmailAddress")}

                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-[#bd982f]"
                  placeholder="you@example.com"
                />
              </label>

              {/* Service */}
              <label className="text-sm font-bold text-slate-700 sm:col-span-2">
                {t("contactServiceRequired")}

                <select
                  required
                  value={form.service}
                  onChange={(e) =>
                    setForm({ ...form, service: e.target.value })
                  }
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-normal outline-none focus:border-[#bd982f]"
                >
                  <option value="">{t("contactSelectService")}</option>

                  {services.map((service, index) => (
                    <option key={index} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </label>

              {/* Message */}
              <label className="text-sm font-bold text-slate-700 sm:col-span-2">
                {t("contactMessage")}

                <textarea
                  required
                  rows="5"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="mt-2 w-full resize-y rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-[#bd982f]"
                  placeholder={t("contactMessagePlaceholder")}
                />
              </label>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#d5b13f] px-7 py-4 font-extrabold text-[#0b1f3a] transition hover:-translate-y-0.5 hover:bg-[#c6a02d]"
            >
              <Send size={18} />
              {t("contactSubmit")}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
