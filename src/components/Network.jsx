import {
  Users,
  UserRoundCheck,
  MessagesSquare,
  ArrowUpRight,
  BadgeCheck
} from 'lucide-react'

import { useTranslation } from 'react-i18next'
import SectionHeading from './SectionHeading'
import { company } from '../data/siteData'

export default function Network() {
  const { t } = useTranslation()

  const members = t('networkMembers', { returnObjects: true })
  const groups = t('whatsappGroups', { returnObjects: true })

  return (
    <section id="network" className="section-pad bg-[#0b1f3a] text-white">
      <div className="container-shell">

        <SectionHeading
          light
          eyebrow={t('networkEyebrow')}
          title={t('networkTitle')}
          accent={t('networkAccent')}
          description={t('networkDescription')}
        />

        <div className="grid items-start gap-10 lg:grid-cols-[.8fr_1.2fr]">

          {/* LEFT CONTENT */}
          <div className="rounded-3xl border border-white/10 bg-white/[.06] p-8 sm:p-10">

            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[#d5b13f] text-[#0b1f3a]">
              <Users size={32} />
            </div>

            <p className="mt-8 text-5xl font-extrabold text-[#d5b13f]">
              {company.network}
            </p>

            <h3 className="mt-2 text-2xl font-extrabold">
              {t('engineersProfessionals')}
            </h3>

            <p className="mt-4 leading-7 text-slate-300">
              {t('networkDetail')}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">

              <div className="rounded-xl bg-white/5 p-4">
                <MessagesSquare className="text-[#d5b13f]" />
                <p className="mt-3 text-2xl font-extrabold">30 / 31*</p>
                <p className="text-xs text-slate-400">
                  {t('groupsReferenced')}
                </p>
              </div>

              <div className="rounded-xl bg-white/5 p-4">
                <UserRoundCheck className="text-[#d5b13f]" />
                <p className="mt-3 text-2xl font-extrabold">
                  {company.firstGroup}
                </p>
                <p className="text-xs text-slate-400">
                  {t('firstGroup')}
                </p>
              </div>

            </div>

            <div className="mt-6 rounded-xl border border-[#d5b13f]/30 bg-[#d5b13f]/10 p-4 text-sm leading-6 text-slate-200">
              <b className="text-[#e8ca67]">
                {t('membershipInfo')}
              </b>
              <br />
              {t('membershipDetails')}
            </div>

            <a href="#contact" className="btn-primary mt-7">
              {t('enquireJoining')}
              <ArrowUpRight size={18} />
            </a>

          </div>

          {/* RIGHT CONTENT */}
          <div>

            <p className="eyebrow">
              {t('professionalCommunity')}
            </p>

            <h3 className="mt-3 text-3xl font-extrabold">
              {t('whoConnect')}
            </h3>

            <p className="mt-4 leading-7 text-slate-300">
              {t('networkSource')}
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">

              {members.map((member, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.04] px-4 py-3"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#d5b13f]/15 text-xs font-extrabold text-[#d5b13f]">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <span className="text-sm font-semibold text-slate-100">
                    {member}
                  </span>
                </div>
              ))}

            </div>

          </div>
        </div>

        {/* WHATSAPP GROUP DIRECTORY */}
        <div className="mt-16">

          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">

            <div>
              <p className="eyebrow">
                {t('membershipSchedule')}
              </p>

              <h3 className="mt-2 text-2xl font-extrabold">
                {t('whatsappDirectory')}
              </h3>
            </div>

            <span className="text-xs text-slate-400">
              {t('groupsScheduleNote')}
            </span>

          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

            {groups.map((group, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[.04] p-4"
              >
                <span className="text-sm">
                  <b className="mr-2 text-[#d5b13f]">
                    {String(i + 1).padStart(2, '0')}.
                  </b>

                  {group}
                </span>

                <span
                  className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-extrabold ${
                    i === 0
                      ? 'bg-[#d5b13f] text-[#0b1f3a]'
                      : 'bg-emerald-400/10 text-emerald-300'
                  }`}
                >
                  {i === 0 ? t('paid') : t('free')}
                </span>
              </div>
            ))}

          </div>

          <p className="mt-5 flex items-start gap-2 text-xs leading-6 text-slate-400">
            <BadgeCheck
              size={16}
              className="mt-1 shrink-0 text-[#d5b13f]"
            />
            {t('networkDisclaimer')}
          </p>

        </div>

      </div>
    </section>
  )
}