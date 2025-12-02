// StudentForm.jsx
import { useState } from "react";
import { addRequest } from "../firebase/config";
import { useLang } from "../context/LanguageContext";
import { Link } from "react-router-dom";

export default function StudentForm() {
  const { t } = useLang();
  const [form, setForm] = useState({
    name: "",
    grade: "",
    district: "",
    city: "",
    school: "",
    items: "",
    phone: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState({ show: false, msg: "", kind: "success" });

  const showToast = (msg, kind = "success") => {
    setToast({ show: true, msg, kind });
    setTimeout(() => setToast({ show: false, msg: "", kind: "success" }), 3000);
  };

  const districts = [
    "Colombo","Gampaha","Kalutara","Kandy","Matale","Nuwara Eliya",
    "Galle","Matara","Hambantota","Jaffna","Kilinochchi","Mannar",
    "Vavuniya","Mullaitivu","Batticaloa","Ampara","Trincomalee",
    "Kurunegala","Puttalam","Anuradhapura","Polonnaruwa","Badulla",
    "Monaragala","Ratnapura","Kegalle"
  ];
  const grades = [
    "1","2","3","4","5","6","7","8","9","10","11","12","13","University","Other"
  ];

  const submit = async () => {
    if (!form.phone || !form.name || !form.items) {
      showToast(t("submitError"), "error");
      return;
    }
    if (!/^07\d{8}$/.test(form.phone)) {
      showToast(t("invalidPhone"), "error");
      return;
    }
    setSubmitting(true);
    const res = await addRequest(form);
    if (res.ok) {
      showToast(t("submitted"), "success");
      setForm({
        name: "",
        grade: "",
        district: "",
        city: "",
        school: "",
        items: "",
        phone: ""
      });
    } else {
      showToast(t("submitError"), "error");
    }
    setSubmitting(false);
  };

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

      <div className="max-w-2xl mx-auto space-y-6">
        <Link to="/" className="inline-block">
          <button className="px-4 py-2 rounded-lg border-2 border-slate-200 bg-white text-blue-800 font-semibold shadow hover:bg-slate-50">
            ← {t("back")}
          </button>
        </Link>

        <div className="rounded-2xl bg-gradient-to-br from-sky-500 to-emerald-400 text-white p-6 shadow-xl">
          <h2 className="text-2xl font-semibold mb-1">{t("requestHelp")}</h2>
          <p className="text-sm opacity-90">{t("submitHelpHint")}</p>
        </div>

        <div className="rounded-2xl bg-white p-8 shadow-xl space-y-6">
          {/* Phone */}
          <div>
            <label className="block mb-2 font-semibold text-blue-900 text-sm">{t("contactNumberLabel")}</label>
            <input
              className="w-full rounded-lg border-2 border-slate-200 px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="07xxxxxxxx"
              value={form.phone}
              onChange={(e)=>setForm({...form,phone:e.target.value})}
            />
            <small className="block mt-2 text-slate-500 text-xs">{t("phoneIdHint")}</small>
          </div>

          {/* Name */}
          <div>
            <label className="block mb-2 font-semibold text-blue-900 text-sm">{t("studentNameLabel")}</label>
            <input
              className="w-full rounded-lg border-2 border-slate-200 px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder={t("studentNamePlaceholder")}
              value={form.name}
              onChange={(e)=>setForm({...form,name:e.target.value})}
            />
          </div>

          {/* Grade & District (responsive) */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* Grade */}
            <div>
              <label className="block mb-2 font-semibold text-blue-900 text-sm">{t("gradeLabel")}</label>
              <div className="relative">
                {/* glass icon left */}
                <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <div className="w-7 h-7 rounded-md bg-blue-100/60 backdrop-blur border border-blue-200 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" className="text-blue-700">
                      <path fill="currentColor" d="M7 3h10v2H7zm0 4h10v2H7zm0 4h10v2H7zm0 4h10v2H7z"/>
                    </svg>
                  </div>
                </span>
                <select
                  className="w-full min-w-0 appearance-none rounded-lg border-2 border-slate-200 bg-white pl-12 pr-10 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-300"
                  value={form.grade}
                  onChange={(e)=>setForm({...form,grade:e.target.value})}
                >
                  <option value="">{t("gradeLabel")}</option>
                  {grades.map(g=><option key={g}>{g}</option>)}
                </select>
                {/* glass chevron */}
                <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <div className="w-5 h-5 rounded-md bg-slate-100/60 backdrop-blur border border-slate-200 flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" className="text-slate-600">
                      <path fill="currentColor" d="M7 10l5 5l5-5z"/>
                    </svg>
                  </div>
                </span>
              </div>
            </div>

            {/* District */}
            <div>
              <label className="block mb-2 font-semibold text-blue-900 text-sm">{t("districtLabel")}</label>
              <div className="relative">
                {/* glass icon left */}
                <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <div className="w-7 h-7 rounded-md bg-blue-100/60 backdrop-blur border border-blue-200 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" className="text-blue-700">
                      <path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7m0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>
                    </svg>
                  </div>
                </span>
                <select
                  className="w-full min-w-0 appearance-none rounded-lg border-2 border-slate-200 bg-white pl-12 pr-10 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-300"
                  value={form.district}
                  onChange={(e)=>setForm({...form,district:e.target.value})}
                >
                  <option value="">{t("districtLabel")}</option>
                  {districts.map(d=><option key={d}>{d}</option>)}
                </select>
                {/* glass chevron */}
                <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <div className="w-5 h-5 rounded-md bg-slate-100/60 backdrop-blur border border-slate-200 flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" className="text-slate-600">
                      <path fill="currentColor" d="M7 10l5 5l5-5z"/>
                    </svg>
                  </div>
                </span>
              </div>
            </div>
          </div>

          {/* City */}
          <div>
            <label className="block mb-2 font-semibold text-blue-900 text-sm">{t("cityLabel")}</label>
            <input
              className="w-full rounded-lg border-2 border-slate-200 px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder={t("cityPlaceholder")}
              value={form.city}
              onChange={(e)=>setForm({...form,city:e.target.value})}
            />
          </div>

          {/* School */}
          <div>
            <label className="block mb-2 font-semibold text-blue-900 text-sm">{t("schoolLabel")}</label>
            <input
              className="w-full rounded-lg border-2 border-slate-200 px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder={t("schoolNamePlaceholder")}
              value={form.school}
              onChange={(e)=>setForm({...form,school:e.target.value})}
            />
          </div>

          {/* Items */}
          <div>
            <label className="block mb-2 font-semibold text-blue-900 text-sm">{t("itemsLabel")}</label>
            <textarea
              className="w-full rounded-lg border-2 border-slate-200 px-3 py-3 text-sm min-h-[120px] resize-y focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder={t("itemsPlaceholder")}
              value={form.items}
              onChange={(e)=>setForm({...form,items:e.target.value})}
            />
            <small className="block mt-2 text-slate-500 text-xs">{t("itemsHint")}</small>
          </div>

          {/* Submit */}
          <button
            disabled={submitting}
            onClick={submit}
            className={`w-full rounded-xl px-6 py-4 font-semibold text-white text-sm shadow transition ${
              submitting ? "bg-slate-400 cursor-not-allowed" : "bg-gradient-to-r from-sky-500 to-emerald-400 hover:brightness-105"
            }`}
          >
            {submitting ? t("submitting") : t("requestItems")}
          </button>
        </div>
      </div>
    </div>
  );
}