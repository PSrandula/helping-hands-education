// RequestLookup.jsx
import { useState, useEffect } from "react";
import { findRequestByPhone, deleteRequestById, subscribeConnection } from "../firebase/config";
import { useLang } from "../context/LanguageContext";
import { Link } from "react-router-dom";

export default function RequestLookup() {
  const { t } = useLang();
  const [phone, setPhone] = useState("");
  const [record, setRecord] = useState(null);
  const [recordId, setRecordId] = useState("");
  const [searching, setSearching] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [online, setOnline] = useState(true);
  const [toast, setToast] = useState({ show: false, msg: "", kind: "success" });
  const [confirmOpen, setConfirmOpen] = useState(false);

  const showToast = (msg, kind = "success") => {
    setToast({ show: true, msg, kind });
    setTimeout(() => setToast({ show: false, msg: "", kind: "success" }), 3000);
  };

  const search = async () => {
    if (!phone.trim()) { showToast(t("invalidPhone"), "error"); return; }
    setSearching(true);
    setError("");
    const res = await findRequestByPhone(phone);
    if (res.ok) {
      setRecord(res.record);
      setRecordId(res.id);
      showToast(t("foundBadge"), "success");
    } else if (res.notFound) {
      setRecord(null);
      setRecordId("");
      showToast(t("noRequestFoundTitle"), "error");
    } else {
      setError(t("fetchError"));
      showToast(t("fetchError"), "error");
    }
    setSearching(false);
  };

  const confirmDelete = () => {
    if (!recordId) return;
    setConfirmOpen(true);
  };

  const performDelete = async () => {
    setDeleting(true);
    const res = await deleteRequestById(recordId);
    if (res.ok) {
      showToast(t("deleteRequest"), "success");
      setRecord(null);
      setRecordId("");
      setPhone("");
    } else {
      showToast(t("deleteError"), "error");
    }
    setDeleting(false);
    setConfirmOpen(false);
  };

  // Connection subscribe
  useEffect(() => {
    const unsub = subscribeConnection(state => setOnline(state));
    return () => unsub && unsub();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-sky-100 p-6">
      {/* Toast (top-right) */}
      {toast.show && (
        <div
          className={`fixed top-4 right-4 z-50 rounded-xl px-4 py-3 shadow-lg text-sm ${
            toast.kind === "success" ? "bg-emerald-600 text-white" : "bg-red-600 text-white"
          }`}
        >
          {toast.msg}
        </div>
      )}

      {/* Confirm Modal */}
      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => !deleting && setConfirmOpen(false)} />
          <div className="relative z-10 bg-white rounded-xl shadow-xl w-[90%] max-w-sm p-5">
            <h4 className="text-lg font-semibold text-slate-800 mb-2">{t("deleteConfirm")}</h4>
            <p className="text-sm text-slate-600 mb-4">{t("deleteNote")}</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setConfirmOpen(false)}
                disabled={deleting}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-slate-800 font-semibold hover:bg-slate-50"
              >
                {t("back")}
              </button>
              <button
                onClick={performDelete}
                disabled={deleting}
                className={`rounded-lg px-4 py-2 text-white font-semibold shadow ${
                  deleting ? "bg-slate-400 cursor-not-allowed" : "bg-gradient-to-r from-red-600 to-red-500 hover:brightness-110"
                }`}
              >
                {deleting ? t("deleting") : t("deleteRequest")}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-2xl mx-auto space-y-6">
        <Link to="/" className="inline-block">
          <button className="px-4 py-2 rounded-lg border-2 border-slate-200 bg-white text-blue-800 font-semibold shadow hover:bg-slate-50">
            ← {t("back")}
          </button>
        </Link>

        <div className="rounded-2xl bg-gradient-to-br from-sky-500 to-emerald-400 text-white p-6 shadow-xl">
          <h2 className="text-2xl font-semibold mb-1">{t("manageRequest")}</h2>
          <p className="text-sm opacity-90">{t("phonePlaceholder")}</p>
        </div>

        <div className="rounded-2xl bg-white p-8 shadow-xl space-y-5">
          <div>
            <label className="block mb-2 font-semibold text-blue-900 text-sm">{t("phonePlaceholder")}</label>
            <div className="relative">
              {/* glass phone icon */}
              <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <div className="w-7 h-7 rounded-md bg-blue-100/60 backdrop-blur border border-blue-200 flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" className="text-blue-700">
                    <path fill="currentColor" d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V21a1 1 0 0 1-1 1C10.29 22 2 13.71 2 3a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.24 1.01z"/>
                  </svg>
                </div>
              </span>
              <input
                className="w-full rounded-lg border-2 border-slate-200 pl-12 pr-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="07xxxxxxxx"
                value={phone}
                onChange={(e)=>setPhone(e.target.value)}
                onKeyDown={(e)=>e.key==="Enter" && search()}
              />
            </div>
            <small className="block mt-2 text-slate-500 text-xs">{t("phoneIdHint")}</small>
          </div>
          <button
            onClick={search}
            disabled={searching}
            className={`w-full rounded-lg px-5 py-3 font-semibold text-sm text-white shadow transition ${
              searching ? "bg-slate-400 cursor-not-allowed" : "bg-gradient-to-r from-sky-500 to-emerald-400 hover:brightness-105"
            }`}
          >
            {searching ? t("searching") : t("search")}
          </button>
        </div>

        {!online && (
          <div className="text-xs text-orange-600 bg-orange-50 border border-orange-200 rounded p-2">
            {t("offline")}
          </div>
        )}

        {error && (
          <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded p-3">
            {error}
          </div>
        )}

        {record ? (
          <div className="relative rounded-2xl bg-white p-8 shadow-xl border-2 border-emerald-500 space-y-6">
            {/* glass found badge */}
            <span className="absolute top-4 right-4 rounded-full bg-emerald-100/60 backdrop-blur border border-emerald-200 px-3 py-1 text-emerald-700 text-xs font-semibold">
              {t("foundBadge")}
            </span>
            <h3 className="text-xl font-semibold text-blue-900">{t("yourRequest")}</h3>
            <div className="space-y-4 bg-slate-50 p-5 rounded-xl">
              <Detail label={t("studentNameLabel")} value={record.name} icon="👨‍🎓" />
              <Detail label={t("gradeLabel")} value={record.grade} icon="📊" />
              <Detail label={t("schoolLabel")} value={record.school} icon="🏫" />
              <Detail label={t("itemsLabel")} value={record.items} icon="📚" />
            </div>
            <button
              onClick={confirmDelete}
              disabled={deleting}
              className={`w-full rounded-lg px-6 py-4 font-semibold text-sm text-white shadow transition ${
                deleting ? "bg-slate-400 cursor-not-allowed" : "bg-gradient-to-r from-red-600 to-red-500 hover:brightness-110"
              }`}
            >
              {t("deleteRequest")}
            </button>
            <div className="bg-red-50 border border-red-200 rounded-md p-3 text-center">
              <small className="text-red-600 text-xs">{t("deleteNote")}</small>
            </div>
          </div>
        ) : phone && !searching ? (
          <div className="rounded-2xl bg-white p-10 shadow text-center">
            <div className="text-5xl mb-4 opacity-50">🔍</div>
            <h3 className="text-slate-600 font-semibold mb-2">{t("noRequestFoundTitle")}</h3>
            <p className="text-slate-400 text-sm">{t("noRequestFoundMsg")} {phone}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function Detail({ label, value, icon }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-md bg-blue-100 flex items-center justify-center text-lg">{icon}</div>
      <div>
        <div className="text-xs text-slate-500">{label}</div>
        <div className="font-semibold text-blue-900">{value}</div>
      </div>
    </div>
  );
}