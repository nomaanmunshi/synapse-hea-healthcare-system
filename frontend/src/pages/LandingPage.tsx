import {
  Activity, ArrowRight, ArrowUpRight, CalendarDays, Check, ClipboardList,
  HeartPulse, LockKeyhole, ShieldCheck, Stethoscope, UsersRound,
} from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

const capabilities = [
  {
    icon: CalendarDays,
    title: "Appointments that stay organized",
    description: "Keep booking, availability and patient visits in one clear workflow.",
  },
  {
    icon: ClipboardList,
    title: "Connected clinical records",
    description: "Manage prescriptions, documents and medical records with role-based access.",
  },
  {
    icon: ShieldCheck,
    title: "Accountability built in",
    description: "Permissions, audit trails and consistent records are part of the system design.",
  },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f8faf9] text-slate-900">
      <header className="border-b border-slate-200/80 bg-white/90">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <Link to="/" className="flex items-center gap-3" aria-label="Synapse HEA home">
            <span className="grid size-10 place-items-center rounded-xl bg-teal-800 text-white"><HeartPulse size={22} aria-hidden="true" /></span>
            <span className="text-lg font-bold tracking-tight">Synapse <span className="text-teal-800">HEA</span></span>
          </Link>
          <div className="flex items-center gap-3 sm:gap-6">
            <a className="hidden text-sm font-medium text-slate-600 transition hover:text-slate-950 sm:inline-flex" href="#platform">Platform</a>
            <a className="hidden text-sm font-medium text-slate-600 transition hover:text-slate-950 sm:inline-flex" href="https://github.com/nomaanmunshi/synapse-hea-healthcare-system" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} className="inline" aria-hidden="true" /></a>
            <Link to="/login" className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800">Sign in <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </nav>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-slate-200/80 bg-white">
          <div className="pointer-events-none absolute right-0 top-0 h-[620px] w-[650px] rounded-full bg-teal-50/70 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-20 sm:px-8 lg:grid-cols-[.95fr_1.05fr] lg:gap-16 lg:pb-28 lg:pt-28">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-teal-900">
                <span className="size-1.5 rounded-full bg-teal-600" /> OPEN-SOURCE ENGINEERING PROJECT
              </div>
              <h1 className="mt-7 max-w-[670px] text-[clamp(2.7rem,5vw,4.65rem)] font-semibold leading-[1.06] tracking-[-.055em] text-slate-950">
                Healthcare workflows, <span className="text-teal-800">beautifully connected.</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
                One thoughtfully designed workspace for appointments, clinical records, billing and hospital operations. Built with clarity and accountability in mind.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link to="/login" className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-teal-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800">Open workspace <ArrowRight size={18} aria-hidden="true" /></Link>
                <a href="https://github.com/nomaanmunshi/synapse-hea-healthcare-system" target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50">View source <ArrowUpRight size={17} aria-hidden="true" /></a>
              </div>
              <div className="mt-10 flex flex-wrap gap-5 border-t border-slate-100 pt-6 text-sm text-slate-600">
                <span className="inline-flex items-center gap-2"><Check size={17} className="text-teal-700" aria-hidden="true" /> Role-specific workspaces</span>
                <span className="inline-flex items-center gap-2"><Check size={17} className="text-teal-700" aria-hidden="true" /> Built with Java & React</span>
              </div>
            </div>

            <div className="relative" aria-label="Illustrative application preview with demonstration-only content">
              <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_28px_90px_-35px_rgba(15,23,42,.24)]">
                <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
                  <div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-lg bg-teal-800 text-white"><Activity size={18} aria-hidden="true" /></span><div><div className="text-sm font-bold">Care overview</div><div className="text-xs text-slate-500">Sample workspace</div></div></div>
                  <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-900">DEMO PREVIEW</span>
                </div>
                <div className="grid grid-cols-2 gap-3 bg-slate-50/70 p-5 sm:gap-4 sm:p-6">
                  <PreviewMetric icon={<CalendarDays size={18} />} label="Upcoming visits" number="12" note="Sample appointments" />
                  <PreviewMetric icon={<UsersRound size={18} />} label="Care team" number="08" note="Sample profiles" />
                  <div className="col-span-2 rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="mb-5 flex items-center justify-between gap-2"><h2 className="text-sm font-bold text-slate-900">Today’s schedule</h2><span className="text-xs text-slate-400">Illustrative data</span></div>
                    <div className="space-y-4">
                      <SampleAppointment time="09:30" initial="AC" name="Alex Carter" reason="Routine consultation" status="Confirmed" />
                      <SampleAppointment time="11:00" initial="MR" name="Morgan Reed" reason="Follow-up visit" status="Upcoming" />
                      <SampleAppointment time="14:15" initial="JT" name="Jordan Taylor" reason="Medical review" status="Upcoming" />
                    </div>
                  </div>
                  <div className="col-span-2 grid gap-3 rounded-2xl bg-slate-900 p-5 text-white sm:grid-cols-[auto_1fr] sm:gap-4">
                    <span className="grid size-10 place-items-center rounded-xl bg-white/10"><LockKeyhole size={21} aria-hidden="true" /></span>
                    <div><p className="text-sm font-semibold">Designed around clear access boundaries</p><p className="mt-1 text-xs leading-5 text-slate-300">Separate views for patients, doctors and administrators.</p></div>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-center text-xs text-slate-500">Interface illustration only — no real patient information.</p>
            </div>
          </div>
        </section>

        <section id="platform" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-teal-800">Designed for the whole workflow</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] text-slate-950 sm:text-4xl">Less clutter. More clarity.</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">Clinical and administrative tasks shouldn't feel like separate disconnected systems.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {capabilities.map(({ icon: Icon, title, description }) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_8px_24px_-20px_rgba(15,23,42,.25)]">
                <span className="grid size-11 place-items-center rounded-xl bg-teal-50 text-teal-800"><Icon size={22} aria-hidden="true" /></span>
                <h3 className="mt-6 text-lg font-semibold tracking-tight text-slate-950">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-5 text-sm text-slate-600">
            <Stethoscope size={20} className="text-teal-800" aria-hidden="true" />
            <span><strong className="text-slate-900">Educational demonstration.</strong> Synapse HEA is not a certified medical product and must not be used with real patient data.</span>
          </div>
        </section>
      </main>
      <footer className="border-t border-slate-200 bg-white"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs text-slate-500 sm:px-8"><span>Synapse HEA · An open-source healthcare software project</span><span>Built for learning, not clinical use</span></div></footer>
    </div>
  );
}

function PreviewMetric({ icon, label, number, note }: { icon: ReactNode; label: string; number: string; note: string }) {
  return <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"><div className="flex items-center gap-2 text-xs font-medium text-slate-500"><span className="text-teal-700">{icon}</span>{label}</div><div className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">{number}</div><div className="mt-1 text-xs text-slate-500">{note}</div></div>;
}
function SampleAppointment({ time, initial, name, reason, status }: { time: string; initial: string; name: string; reason: string; status: string }) {
  return <div className="flex items-center gap-3"><span className="w-10 shrink-0 text-xs font-semibold text-slate-500">{time}</span><span className="grid size-9 shrink-0 place-items-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">{initial}</span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-slate-900">{name}</span><span className="block truncate text-xs text-slate-500">{reason}</span></span><span className={`hidden rounded-full px-2.5 py-1 text-[11px] font-semibold sm:inline-flex ${status === "Confirmed" ? "bg-teal-50 text-teal-800" : "bg-slate-100 text-slate-600"}`}>{status}</span></div>;
}
