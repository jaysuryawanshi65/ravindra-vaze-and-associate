export default function SectionHeading({ eyebrow, title, accent, description, light = false }) {
  return <div className="mx-auto mb-14 max-w-3xl text-center">
    <p className="eyebrow">{eyebrow}</p>
    <h2 className={`mt-4 font-[Manrope] text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl ${light ? 'text-white' : 'text-[#0b1f3a]'}`}>{title} <span className="gold-text">{accent}</span></h2>
    {description && <p className={`mt-5 text-base leading-8 sm:text-lg ${light ? 'text-slate-300' : 'text-slate-500'}`}>{description}</p>}
  </div>
}
