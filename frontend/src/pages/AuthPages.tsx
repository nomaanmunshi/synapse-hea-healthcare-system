import { DEMO_MODE } from "../api/demo";
import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, HeartPulse, LockKeyhole, ShieldCheck } from "lucide-react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/auth-context";
import { Button, Card, Input } from "../components/ui";

const previewOnly = DEMO_MODE;

export function LoginPage() {
  const { user, login } = useAuth();
  const nav = useNavigate();
  const [error, setError] = useState("");
  if (user) return <Navigate to="/app" />;
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const f = new FormData(e.currentTarget);
    try { await login(String(f.get("email")), String(f.get("password"))); nav("/app"); }
    catch (x) { setError(x instanceof Error ? x.message : "Login failed"); }
  }
  return <AuthShell title="Welcome back" subtitle="Sign in to your Synapse HEA workspace." footer={<Link to="/register" className="font-semibold text-teal-800 hover:underline">Create a patient account</Link>}>
    {previewOnly && <div className="mb-6 grid gap-3">
      {(["Admin", "Doctor", "Patient"] as const).map((role) => <Button key={role} type="button" onClick={async () => {
        try { await login(`${role.toLowerCase()}@demo.example`, "demo"); nav("/app"); }
        catch (x) { setError(x instanceof Error ? x.message : "Could not open demo"); }
      }}>Open {role.toLowerCase()} demo</Button>)}
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    </div>}
    <form onSubmit={submit} className="space-y-5">
      <fieldset disabled={previewOnly} className="space-y-5 disabled:opacity-60">
        <label>Email address<Input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
        <label>Password<Input name="password" type="password" autoComplete="current-password" placeholder="Enter your password" required /></label>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <Button className="w-full">Sign in</Button>
      </fieldset>
    </form>
  </AuthShell>;
}
export function RegisterPage() {
  const { user, register } = useAuth();
  const nav = useNavigate();
  const [error, setError] = useState("");
  if (user) return <Navigate to="/app" />;
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const f = Object.fromEntries(new FormData(e.currentTarget));
    try { await register(f); nav("/app"); }
    catch (x) { setError(x instanceof Error ? x.message : "Registration failed"); }
  }
  return <AuthShell title="Create an account" subtitle="Register as a patient to explore the available workflows." footer={<Link to="/login" className="font-semibold text-teal-800 hover:underline">Already have an account? Sign in</Link>}>
    <form onSubmit={submit}>
      <fieldset disabled={previewOnly} className="grid gap-4 sm:grid-cols-2 disabled:opacity-60">
        <label>First name<Input name="firstName" autoComplete="given-name" required /></label>
        <label>Last name<Input name="lastName" autoComplete="family-name" required /></label>
        <label className="sm:col-span-2">Email address<Input name="email" type="email" autoComplete="email" required /></label>
        <label>Phone number<Input name="phone" type="tel" autoComplete="tel" /></label>
        <label>Date of birth<Input name="dateOfBirth" type="date" /></label>
        <label className="sm:col-span-2">Password<Input name="password" type="password" autoComplete="new-password" minLength={10} required /></label>
        {error && <p role="alert" className="sm:col-span-2 text-sm text-red-600">{error}</p>}
        <Button className="sm:col-span-2">Create patient account</Button>
      </fieldset>
    </form>
  </AuthShell>;
}
function AuthShell({ title, subtitle, children, footer }: { title: string; subtitle: string; children: ReactNode; footer: ReactNode }) {
  return <main className="min-h-screen bg-[#f8faf9] lg:grid lg:grid-cols-[.9fr_1.1fr]">
    <aside className="hidden min-h-screen flex-col justify-between bg-slate-950 p-12 text-white lg:flex xl:p-16">
      <Link to="/" className="inline-flex items-center gap-3 text-xl font-bold tracking-tight"><span className="grid size-10 place-items-center rounded-xl bg-teal-700"><HeartPulse size={21} aria-hidden="true" /></span>Synapse HEA</Link>
      <div><div className="mb-7 grid size-14 place-items-center rounded-2xl bg-white/10"><ShieldCheck size={28} aria-hidden="true" /></div><h2 className="max-w-md text-4xl font-semibold leading-tight tracking-[-.045em]">A clearer way to manage care.</h2><p className="mt-5 max-w-sm text-base leading-8 text-slate-300">Thoughtful interfaces for appointments, clinical documents and everyday hospital workflows.</p></div>
      <p className="text-xs leading-6 text-slate-400">Educational software demonstration. Not for clinical use or real patient information.</p>
    </aside>
    <div className="flex min-h-screen flex-col items-center justify-center px-5 py-12 sm:px-10">
      <div className="w-full max-w-[510px]">
        <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-teal-800"><ArrowLeft size={17} aria-hidden="true" /> Back to home</Link>
        <Card className="border-slate-200 p-7 sm:p-9">
          <span className="grid size-11 place-items-center rounded-xl bg-teal-50 text-teal-800"><LockKeyhole size={21} aria-hidden="true" /></span>
          <h1 className="mt-6 text-3xl font-semibold tracking-[-.04em] text-slate-950">{title}</h1>
          <p className="mb-8 mt-2 text-sm leading-6 text-slate-600">{subtitle}</p>
          {previewOnly && <div role="status" className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">Explore the app without an account. Choose a demo workspace on the sign-in page. All data is fictional; this preview is read-only.</div>}
          {children}
          <div className="mt-7 border-t border-slate-100 pt-6 text-center text-sm text-slate-600">{footer}</div>
        </Card>
        <p className="mt-6 text-center text-xs leading-6 text-slate-500">Use demo data only. This project is not a certified medical product.</p>
      </div>
    </div>
  </main>;
}
