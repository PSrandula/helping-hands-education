// DonorPage.jsx
import { useEffect, useState } from "react";
import RequestCard from "../components/RequestCard";
import { useLang } from "../context/LanguageContext";
import { Link } from "react-router-dom";
import { getAllRequests, subscribeConnection } from "../firebase/config";

export default function DonorPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [online, setOnline] = useState(true);
  // filters
  const [districtFilter, setDistrictFilter] = useState("");
  const [cityFilter, setCityFilter] = useState("");

  const { t } = useLang();

  // simple district list (same as StudentForm)
  const districts = [
    "","Colombo","Gampaha","Kalutara","Kandy","Matale","Nuwara Eliya",
    "Galle","Matara","Hambantota","Jaffna","Kilinochchi","Mannar",
    "Vavuniya","Mullaitivu","Batticaloa","Ampara","Trincomalee",
    "Kurunegala","Puttalam","Anuradhapura","Polonnaruwa","Badulla",
    "Monaragala","Ratnapura","Kegalle"
  ];

  useEffect(() => {
    const unsubReq = getAllRequests(
      data => { setRequests(data); setLoading(false); },
      err => { setError(t("fetchError")); setLoading(false); }
    );
    const unsubConn = subscribeConnection(state => setOnline(state));
    return () => {
      unsubReq && unsubReq();
      unsubConn && unsubConn();
    };
  }, [t]);

  // apply filters (district exact match, city substring)
  const filteredRequests = requests.filter(r => {
    const districtOk = !districtFilter || String(r.district || "").trim() === String(districtFilter).trim();
    const cityOk = !cityFilter || String(r.city || "").toLowerCase().includes(String(cityFilter).toLowerCase().trim());
    return districtOk && cityOk;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <Link to="/" className="inline-block">
          <button className="px-4 py-2 rounded-lg border-2 border-slate-200 bg-white text-blue-800 font-semibold shadow hover:bg-slate-50">
            ← {t("back")}
          </button>
        </Link>

        <div className="rounded-2xl bg-gradient-to-br from-sky-500 to-emerald-400 text-white p-6 shadow-xl">
          <h2 className="text-2xl font-semibold mb-1">{t("studentsNeedHelp")}</h2>
          <p className="text-sm opacity-90">{requests.length} {t("studentsAvailable")}</p>
        </div>

        {/* Filters: district + city */}
        <div className="rounded-2xl bg-white p-4 shadow-md flex flex-col md:flex-row gap-3 items-center">
          <label className="sr-only">Filter</label>
          <select
            value={districtFilter}
            onChange={(e) => setDistrictFilter(e.target.value)}
            className="min-w-[180px] rounded-md border border-slate-200 px-3 py-2 text-sm"
          >
            <option value="">{/* all */}All districts</option>
            {districts.filter(Boolean).map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          
          <input
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            placeholder="City / area"
            className="flex-1 rounded-md border border-slate-200 px-3 py-2 text-sm"
          />
          
          <div className="ml-auto flex gap-2">
            <button
              onClick={() => { setDistrictFilter(""); setCityFilter(""); }}
              className="rounded-md border border-slate-200 px-3 py-2 text-sm bg-white"
            >
              Clear
            </button>
            <div className="px-3 py-2 text-sm text-slate-600">{filteredRequests.length} results</div>
          </div>
        </div>

        {!online && (
          <div className="text-xs text-orange-600 bg-orange-50 border border-orange-200 rounded p-2">
            {t("offline")}
          </div>
        )}
        {error && !loading && (
          <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded p-3">
            {error}
          </div>
        )}
        {loading ? (
          <div className="text-center py-16 text-slate-600">
            <div className="mx-auto mb-6 w-12 h-12 border-4 border-slate-200 border-t-emerald-400 rounded-full animate-spin" />
            {t("loadingRequests")}
          </div>
        ) : requests.length === 0 ? (
          <div className="rounded-xl bg-white p-12 text-center shadow">
            <div className="text-5xl mb-4 opacity-50">📚</div>
            <h3 className="text-slate-600 font-semibold mb-2">{t("noRequestsTitle")}</h3>
            <p className="text-slate-400 text-sm">{t("noRequestsMsg")}</p>
          </div>
        ) : filteredRequests.length === 0 ? (
          <div className="rounded-xl bg-white p-8 text-center shadow">
            <h3 className="text-slate-600 font-semibold mb-2">No results</h3>
            <p className="text-slate-400 text-sm">No students match your selected district/area.</p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRequests.map(r => <RequestCard key={r.id} data={r} />)}
          </div>
        )}
      </div>
    </div>
  );
}