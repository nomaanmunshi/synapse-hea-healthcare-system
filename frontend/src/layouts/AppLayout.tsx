import { DEMO_MODE } from "../api/demo";
import {
  Activity, Bell, CalendarDays, ClipboardPlus, Clock3, FileHeart, FolderOpen,
  HeartPulse, LayoutDashboard, LogOut, Pill, Search, Stethoscope, UserRound,
  UsersRound, WalletCards,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../auth/auth-context";

type NavItem = { to: string; label: string; icon: LucideIcon };

export function AppLayout() {
  const { user, logout } = useAuth();
  const main: NavItem[] = [
    { to: "/app", label: "Overview", icon: LayoutDashboard },
    { to: "/app/search", label: "Search", icon: Search },
    { to: "/app/doctors", label: "Find a doctor", icon: Stethoscope },
    { to: "/app/appointments", label: "Appointments", icon: CalendarDays },
  ];
  const care: NavItem[] = [
    ...(user?.role === "PATIENT" ? [{ to: "/app/records", label: "Medical records", icon: FileHeart }] : []),
    ...(user?.role === "DOCTOR" ? [
      { to: "/app/clinical", label: "Clinical workspace", icon: ClipboardPlus },
      { to: "/app/schedule", label: "My schedule", icon: Clock3 },
    ] : []),
    { to: "/app/prescriptions", label: "Prescriptions", icon: Pill },
    { to: "/app/documents", label: "Documents", icon: FolderOpen },
    { to: "/app/billing", label: "Billing", icon: WalletCards },
  ];
  const manage: NavItem[] = [
    ...(user?.role === "ADMIN" ? [{ to: "/app/admin", label: "Administration", icon: UsersRound }] : []),
    { to: "/app/notifications", label: "Notifications", icon: Bell },
    { to: "/app/profile", label: "My profile", icon: UserRound },
  ];
  const navGroups = [
    { label: "Workspace", links: main },
    { label: "Healthcare", links: care },
    { label: "Account", links: manage },
  ];
  return (
    <div className="min-h-screen bg-[#f8faf9] text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-[1512px] items-center justify-between gap-4 px-5 lg:px-8">
          <NavLink to="/app" className="inline-flex items-center gap-3" aria-label="Synapse HEA overview">
            <span className="grid size-10 place-items-center rounded-xl bg-teal-800 text-white"><HeartPulse size={21} aria-hidden="true" /></span>
            <span className="text-lg font-bold tracking-tight">Synapse <span className="text-teal-800">HEA</span></span>
          </NavLink>
          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden text-right sm:block">
              <div className="text-sm font-semibold">{user?.firstName || "Account"}</div>
              <div className="text-xs capitalize text-slate-500">{user?.role?.toLowerCase() || "Member"} workspace</div>
            </div>
            <span aria-hidden="true" className="grid size-10 place-items-center rounded-full border border-teal-100 bg-teal-50 text-sm font-bold text-teal-800">{user?.firstName?.slice(0, 1)?.toUpperCase() || "S"}</span>
            <button type="button" onClick={() => void logout()} className="inline-flex min-h-10 items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-teal-700" aria-label="Log out"><LogOut size={18} aria-hidden="true" /><span className="hidden sm:inline">Log out</span></button>
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-[1512px] gap-7 px-4 py-5 sm:px-6 lg:grid-cols-[246px_minmax(0,1fr)] lg:px-8 lg:py-8">
        <aside className="min-w-0 lg:sticky lg:top-[108px] lg:self-start" aria-label="Workspace navigation">
          <nav className="flex gap-2 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm lg:block lg:space-y-5 lg:p-3" aria-label="Workspace sections">
            {navGroups.map(({ label, links }) => (
              <div key={label} className="flex shrink-0 items-center gap-1 lg:block">
                <p className="hidden px-3 pt-2 text-[11px] font-bold uppercase tracking-[.14em] text-slate-400 lg:block">{label}</p>
                <div className="flex gap-1 lg:mt-2 lg:flex-col">
                  {links.map(({ to, label: itemLabel, icon: Icon }) => <NavLink key={to} to={to} end={to === "/app"} className={({ isActive }) => `inline-flex min-h-10 shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-teal-700 ${isActive ? "bg-teal-50 text-teal-900" : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"}`}><Icon size={18} aria-hidden="true" />{itemLabel}</NavLink>)}
                </div>
              </div>
            ))}
          </nav>
          <div className="mt-5 hidden rounded-2xl border border-slate-200 bg-white p-5 lg:block"><Activity size={20} className="text-teal-800" aria-hidden="true" /><p className="mt-3 text-sm font-semibold">Synapse HEA</p><p className="mt-1 text-xs leading-5 text-slate-500">Educational software project. Never enter real patient information.</p></div>
        </aside>
        <main id="content" className="min-w-0 pb-12">{DEMO_MODE && <div role="status" className="mb-6 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900">Demo workspace · Fictional sample data · Read-only. Log out to switch between admin, doctor and patient views.</div>}<Outlet /></main>
      </div>
    </div>
  );
}
