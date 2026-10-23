import { useEffect, useState } from "react";
import { Activity, ArrowUpRight, CalendarDays, ClipboardList, FileHeart, UsersRound, WalletCards } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { api } from "../api/client";
import { Card } from "../components/ui";
import { useAuth } from "../auth/auth-context";

type Metric = { key: string; value: number };
type Action = { to: string; title: string; description: string; icon: LucideIcon };

function human(key: string) {
  return key.replace(/([A-Z])/g, " $1").replace(/[_-]/g, " ").replace(/^./, (c) => c.toUpperCase());
}
function iconFor(key: string): LucideIcon {
  if (/appointment|booking/i.test(key)) return CalendarDays;
  if (/patient|doctor|user/i.test(key)) return UsersRound;
  if (/invoice|bill|revenue/i.test(key)) return WalletCards;
  if (/record|document|prescription/i.test(key)) return FileHeart;
  return Activity;
}
function actionsFor(role?: string): Action[] {
  if (role === "DOCTOR") return [
    { to: "/app/appointments", title: "Appointments", description: "Review and update upcoming visits", icon: CalendarDays },
    { to: "/app/clinical", title: "Clinical workspace", description: "Manage patient care records", icon: ClipboardList },
    { to: "/app/schedule", title: "My availability", description: "Update your consultation times", icon: Activity },
  ];
  if (role === "ADMIN") return [
    { to: "/app/admin", title: "Administration", description: "Manage accounts and hospital resources", icon: UsersRound },
    { to: "/app/billing", title: "Billing", description: "Review invoices and payments", icon: WalletCards },
    { to: "/app/appointments", title: "Appointments", description: "See the appointment workflow", icon: CalendarDays },
  ];
  return [
    { to: "/app/appointments", title: "My appointments", description: "Book or review a visit", icon: CalendarDays },
    { to: "/app/doctors", title: "Find a doctor", description: "Browse doctors and specialties", icon: UsersRound },
    { to: "/app/records", title: "Medical records", description: "Review your clinical history", icon: FileHeart },
  ];
}
export function DashboardPage() {
  const { user } = useAuth();
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  useEffect(() => {
    let active = true;
    api<Record<string, unknown>>("/dashboard")
      .then((data) => { if (active) { setMetrics(Object.entries(data).filter((item): item is [string, number] => typeof item[1] === "number").map(([key, value]) => ({ key, value }))); setStatus("ready"); } })
      .catch(() => { if (active) setStatus("error"); });
    return () => { active = false; };
  }, []);
  const actions = actionsFor(user?.role);
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[.14em] text-teal-800">Workspace overview</p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="text-3xl font-semibold tracking-[-.045em] text-slate-950 sm:text-4xl">Welcome back, {user?.firstName}</h1><p className="mt-3 text-sm text-slate-600">A clear view of your work, all in one place.</p></div>
        <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-600">{new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" })}</div>
      </div>
      <section className="mt-9" aria-labelledby="metrics-title">
        <h2 id="metrics-title" className="text-lg font-semibold tracking-tight">At a glance</h2>
        {status === "loading" && <div role="status" className="mt-4 rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">Loading dashboard data…</div>}
        {status === "error" && <div role="alert" className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm leading-6 text-amber-900">Dashboard data is unavailable right now. Check your connection to the Synapse HEA API.</div>}
        {status === "ready" && (metrics.length ? <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{metrics.map(({ key, value }) => { const Icon = iconFor(key); return <Card key={key}><div className="flex items-start justify-between gap-3"><p className="text-sm font-medium text-slate-600">{human(key)}</p><span className="grid size-9 shrink-0 place-items-center rounded-xl bg-teal-50 text-teal-800"><Icon size={18} aria-hidden="true" /></span></div><p className="mt-5 text-3xl font-semibold tracking-tight text-slate-950">{value.toLocaleString()}</p><p className="mt-1 text-xs text-slate-400">Current system total</p></Card>; })}</div> : <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">No summary statistics available for this account yet.</div>)}
      </section>
      <section className="mt-10" aria-labelledby="actions-title"><h2 id="actions-title" className="text-lg font-semibold tracking-tight">Quick access</h2><p className="mt-2 text-sm text-slate-600">Go directly to the workflows you use most.</p><div className="mt-4 grid gap-4 md:grid-cols-3">{actions.map(({ to, title, description, icon: Icon }) => <Link key={to} to={to} className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_6px_24px_-18px_rgba(15,23,42,.28)] transition hover:border-teal-200 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-teal-50 text-teal-800"><Icon size={20} aria-hidden="true" /></span><span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-slate-950">{title}</span><span className="mt-1 block text-xs leading-5 text-slate-500">{description}</span></span><ArrowUpRight size={17} className="shrink-0 text-slate-400 transition group-hover:text-teal-800" aria-hidden="true" /></Link>)}</div></section>
    </div>
  );
}
