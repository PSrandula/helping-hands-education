// Navbar.jsx
import { useLang } from "../context/LanguageContext";

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-br from-sky-500 to-emerald-400 px-6 py-4 text-white shadow-lg flex items-center justify-between">
      <div className="flex items-center gap-3">
        {/* Glass logo icon */}
        <div className="w-9 h-9 rounded-lg bg-white/15 backdrop-blur border border-white/30 flex items-center justify-center">
          {/* handshake svg */}
          <svg width="20" height="20" viewBox="0 0 24 24" className="text-white/90">
            <path fill="currentColor" d="M14.59 6.59L12 9.17l-2.59-2.58L8 5l4 4l4-4zM2 9l4 4l4-4l-2.59-2.59L2 9zm20 0l-5.41-5.41L14 6.59L18 10l4-4zM12 14l-4 4l-4-4l2.59-2.59L8 13.17l2.59-2.59L12 14zm0 0l4 4l4-4l-2.59-2.59L16 13.17l-2.59-2.59L12 14z"/>
          </svg>
        </div>
        <h2 className="m-0 font-bold text-xl bg-gradient-to-r from-amber-200 to-amber-300 bg-clip-text text-transparent">
          {t("brand")}
        </h2>
      </div>

      <div className="relative w-44">
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          aria-label="Language"
          className="w-full appearance-none cursor-pointer rounded-lg border border-white/20 bg-white/5 backdrop-blur px-11 py-2 font-semibold text-white text-sm shadow focus:outline-none focus:ring-2 focus:ring-sky-300/30"
        >
          <option value="en" className="text-slate-900">English</option>
          <option value="si" className="text-slate-900">සිංහල</option>
        </select>

        {/* Glass globe icon */}
        <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
          <div className="w-6 h-6 rounded-md bg-white/15 backdrop-blur border border-white/30 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" className="text-white/90">
              <path fill="currentColor" d="M12 2a10 10 0 1 0 0 20a10 10 0 0 0 0-20m-1 17.93A8.001 8.001 0 0 1 4.07 13H11v6.93M4.07 11A8.001 8.001 0 0 1 11 4.07V11H4.07M13 4.07A8.001 8.001 0 0 1 19.93 11H13V4.07M13 13h6.93A8.001 8.001 0 0 1 13 19.93V13Z"/>
            </svg>
          </div>
        </span>

        {/* Glass chevron */}
        <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
          <div className="w-5 h-5 rounded-md bg-white/15 backdrop-blur border border-white/30 flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 24 24" className="text-white/90">
              <path fill="currentColor" d="M7 10l5 5l5-5z"/>
            </svg>
          </div>
        </span>
      </div>
    </nav>
  );
}