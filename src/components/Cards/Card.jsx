export default function Card({ title, value, icon, subtitle, accent = "bg-blue-500" }) {
  return (
    <div className="bg-white shadow-lg rounded-3xl p-5 flex items-start justify-between gap-4 border border-slate-200">
      <div className="flex-1">
        <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{title}</p>
        <p className="mt-3 text-3xl font-semibold text-slate-900">{value}</p>
        {subtitle && <p className="mt-2 text-sm text-slate-500">{subtitle}</p>}
      </div>
      <div className={`h-14 w-14 rounded-3xl flex items-center justify-center text-white ${accent}`}>
        {icon}
      </div>
    </div>
  );
}