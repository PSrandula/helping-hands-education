// Home.jsx
import { Link } from "react-router-dom";
import { useLang } from "../context/LanguageContext";

export default function Home() {
	const { t } = useLang();

	return (
		<div className="min-h-screen bg-gradient-to-br from-sky-50 to-sky-100 p-5">
			{/* HERO */}
			<section className="max-w-5xl mx-auto grid gap-5 mb-8">
				<div className="relative overflow-hidden rounded-2xl px-6 py-10 text-center text-white shadow-xl bg-gradient-to-br from-sky-500 to-emerald-400">
					<div className="absolute -top-12 -right-12 w-56 h-56 rounded-full bg-white/10" />
					<div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-white/10" />
					<h1 className="text-4xl font-bold mb-4">
						<span className="text-amber-200">Helping Hands</span> Education
					</h1>
					<p className="text-lg opacity-95">{t("floodLoss")}</p>
				</div>

				{/* CTA CARDS */}
				<div className="grid gap-6 md:grid-cols-2">
					{/* Student */}
					<div className="relative overflow-hidden rounded-xl border-2 border-sky-400/80 bg-white p-7 shadow-lg">
						<div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-500 to-amber-300" />
						<div className="flex items-center mb-4">
							{/* Glass book icon */}
							<div className="w-12 h-12 rounded-xl bg-blue-100/60 backdrop-blur border border-blue-200 flex items-center justify-center mr-3">
								<svg width="26" height="26" viewBox="0 0 24 24" className="text-blue-700">
									<path fill="currentColor" d="M18 2H6a2 2 0 0 0-2 2v16l4-2l4 2l4-2l4 2V4a2 2 0 0 0-2-2m0 13l-2 .86l-2-.86l-2 .86l-2-.86V4h8Z"/>
								</svg>
							</div>
							<h3 className="m-0 text-amber-800 font-semibold text-lg">{t("studentCTA")}</h3>
						</div>
						<p className="text-slate-600 mb-6">{t("requestHelp")}</p>
						<div className="grid gap-3">
							<Link to="/request">
								<button className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-emerald-400 px-5 py-4 text-white font-semibold text-sm shadow hover:brightness-105 transition">
									{t("requestItems")}
								</button>
							</Link>
							<Link to="/lookup">
								<button className="w-full rounded-xl border-2 border-amber-100 px-5 py-4 text-amber-600 font-semibold text-sm bg-transparent hover:bg-amber-50 transition">
									{t("manageRequest")}
								</button>
							</Link>
						</div>
					</div>

					{/* Donor */}
					<div className="relative overflow-hidden rounded-xl border-2 border-emerald-400 bg-white p-7 shadow-lg">
						<div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-pink-500 to-rose-400" />
						<div className="flex items-center mb-4">
							{/* Glass donor icon */}
							<div className="w-12 h-12 rounded-xl bg-indigo-100/60 backdrop-blur border border-indigo-200 flex items-center justify-center mr-3">
								<svg width="26" height="26" viewBox="0 0 24 24" className="text-emerald-700">
									<path fill="currentColor" d="M12.1 18.55L12 18.65l-.1-.1C7.14 14.24 4 11.39 4 8.5A3.5 3.5 0 0 1 7.5 5c1.54 0 3.04.99 3.57 2.36h.87C13.46 5.99 14.96 5 16.5 5A3.5 3.5 0 0 1 20 8.5c0 2.89-3.14 5.74-7.9 10.05Z"/>
								</svg>
							</div>
							<h3 className="m-0 text-teal-800 font-semibold text-lg">{t("donorCTA")}</h3>
						</div>
						<p className="text-slate-600 mb-6">{t("studentsNeedHelp")}</p>
						<Link to="/donors">
							<button className="w-full rounded-xl bg-gradient-to-r from-emerald-400 to-sky-500 px-5 py-4 text-white font-semibold text-sm shadow hover:brightness-105 transition">
								{t("findStudents")}
							</button>
						</Link>
					</div>
				</div>
			</section>

			{/* HOW IT WORKS */}
			<section className="max-w-5xl mx-auto mb-10">
				<h2 className="text-center text-3xl font-bold text-purple-700 mb-6">{t("howItWorks")}</h2>
				<div className="grid gap-6 md:grid-cols-2">
					<div className="rounded-xl border-2 border-purple-100 bg-white p-6 shadow">
						<div className="flex items-center mb-4">
							{/* Glass student icon */}
							<div className="w-10 h-10 rounded-full bg-blue-100/60 backdrop-blur border border-blue-200 flex items-center justify-center mr-3">
								<svg width="20" height="20" viewBox="0 0 24 24" className="text-blue-700">
									<path fill="currentColor" d="M12 2L1 7l11 5l9-4.09V17h2V7zM3 17v2h6v-2zm10 0v2h8v-2z"/>
								</svg>
							</div>
							<h3 className="m-0 text-blue-900 font-semibold">{t("forStudents")}</h3>
						</div>
						<ol className="list-decimal ml-5 space-y-3 text-slate-700">
							<li>{t("s1")}</li>
							<li>{t("s2")}</li>
							<li>{t("s3")}</li>
						</ol>
					</div>
					<div className="rounded-xl border-2 border-rose-100 bg-white p-6 shadow">
						<div className="flex items-center mb-4">
							{/* Glass handshake icon */}
							<div className="w-10 h-10 rounded-full bg-emerald-100/60 backdrop-blur border border-emerald-200 flex items-center justify-center mr-3">
								<svg width="20" height="20" viewBox="0 0 24 24" className="text-emerald-700">
									<path fill="currentColor" d="M2 9l4 4l4-4l-2.6-2.6L2 9m20 0l-5.4-5.4L14 6.6L18 10l4-4M12 14l-4 4l-4-4l2.6-2.6L8 13.2l2.6-2.6L12 14m0 0l4 4l4-4l-2.6-2.6l-2.4 2.4l-2.6-2.6"/>
								</svg>
							</div>
							<h3 className="m-0 text-emerald-800 font-semibold">{t("forDonors")}</h3>
						</div>
						<ol className="list-decimal ml-5 space-y-3 text-slate-700">
							<li>{t("d1")}</li>
							<li>{t("d2")}</li>
							<li>{t("d3")}</li>
						</ol>
					</div>
				</div>
			</section>

			{/* FOOTER */}
			<footer className="max-w-5xl mx-auto text-center border-t border-slate-200 pt-6 text-sm text-slate-500">
				<div className="mb-2">{t("footer")}</div>
				<div>{t("techIssues")} 0788720668</div>
			</footer>
		</div>
	);
}