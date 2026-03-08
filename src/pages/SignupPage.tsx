import { PublicLayout } from "@/components/PublicLayout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useState } from "react";

const SignupPage = () => {
  const [form, setForm] = useState({ email: "", password: "", confirm: "", company: "" });
  const update = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  return (
    <PublicLayout>
      <section className="flex items-center justify-center py-20">
        <div className="glass-card w-full max-w-md rounded-xl p-8">
          <h1 className="text-center font-display text-2xl font-bold text-primary">Create Account</h1>
          <p className="mt-2 text-center text-sm text-muted-foreground">Start your free trial</p>
          <form className="mt-8 space-y-4" onSubmit={(e) => { e.preventDefault(); window.location.href = "/dashboard"; }}>
            <div>
              <label className="text-sm font-medium text-foreground">Email</label>
              <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent" placeholder="you@company.com" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Password</label>
              <input type="password" value={form.password} onChange={(e) => update("password", e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent" placeholder="••••••••" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Confirm Password</label>
              <input type="password" value={form.confirm} onChange={(e) => update("confirm", e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent" placeholder="••••••••" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Company Name</label>
              <input value={form.company} onChange={(e) => update("company", e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent" placeholder="Acme Corp" />
            </div>
            <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-orange-hover">Create Account</Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account? <Link to="/login" className="font-medium text-accent hover:underline">Login</Link>
          </p>
        </div>
      </section>
    </PublicLayout>
  );
};

export default SignupPage;
