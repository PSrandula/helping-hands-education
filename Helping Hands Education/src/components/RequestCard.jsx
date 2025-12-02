// RequestCard.jsx (Updated)
import { useLang } from "../context/LanguageContext";

export default function RequestCard({ data }) {
  const { t } = useLang();

  return (
    <div className="relative overflow-hidden rounded-2xl bg-white p-5 border-2 border-slate-200 shadow hover:shadow-lg transition">
      <span className="absolute top-4 right-4 bg-emerald-400 text-white text-xs font-semibold px-3 py-1 rounded-full">
        {t("gradeLabel")} {data.grade}
      </span>

      <h3 className="text-sky-800 font-semibold text-lg mb-3">{data.name}</h3>

      <div className="space-y-2 mb-5 text-sm text-slate-700">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-blue-100/60 backdrop-blur border border-blue-200 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" className="text-blue-700">
              <path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7m0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>
            </svg>
          </div>
          {data.city}, {data.district}
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-blue-100/60 backdrop-blur border border-blue-200 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" className="text-blue-700">
              <path fill="currentColor" d="M12 2l10 5l-10 5L2 7zm0 7l10 5l-10 5L2 14z"/>
            </svg>
          </div>
          {data.school}
        </div>
      </div>

      <div className="bg-slate-50 rounded-xl p-4 mb-5">
        <h4 className="text-purple-700 font-medium text-sm mb-2">{t("itemsLabel")}:</h4>
        <p className="text-slate-600 text-sm leading-relaxed">{data.items}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <a href={`tel:${data.phone}`}>
          <button className="w-full rounded-lg bg-gradient-to-r from-sky-500 to-emerald-400 px-3 py-3 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow hover:brightness-105">
            📞 {t("callNow")}
          </button>
        </a>
        <a
          href={`https://wa.me/94${String(data.phone || "").substring(1)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="w-full rounded-lg bg-gradient-to-r from-emerald-400 to-emerald-400 px-3 py-3 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow hover:brightness-105">
            💬 {t("whatsapp")}
          </button>
        </a>
      </div>
    </div>
  );
}