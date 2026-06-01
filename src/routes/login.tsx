import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Button } from "@/components/ui/button";
import { DEMO_CREDENTIALS, signInDemo } from "@/lib/demo-auth";
import { ArrowRight, Lock, Mail, ShieldCheck, Sparkles } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Client Login · MLR Wireless" },
      { name: "description", content: "Sign in to the MLR Wireless client portal to manage your broadband." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState(DEMO_CREDENTIALS.email);
  const [password, setPassword] = useState(DEMO_CREDENTIALS.password);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      signInDemo(email, password);
      setTimeout(() => navigate({ to: "/dashboard" }), 400);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:px-8 py-16 lg:grid-cols-[1.1fr_1fr] lg:py-24">
        {/* Left — marketing */}
        <div className="relative hidden lg:flex flex-col justify-between overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-surface to-background p-10">
          <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-purple/30 blur-[120px]" />
          <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-teal/20 blur-[120px]" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal/40 bg-teal/10 px-3 py-1 text-xs text-teal">
              <Sparkles className="h-3.5 w-3.5" /> Client portal
            </div>
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight">
              Welcome back to <br /> your MLR network.
            </h1>
            <p className="mt-4 max-w-md text-muted-foreground">
              Monitor your line health, manage your plan, view invoices and reach our 24/7 support team — all in one place.
            </p>
          </div>
          <div className="relative grid gap-3">
            {[
              "Live speed & uptime diagnostics",
              "One-click invoice payments",
              "Tower signal map & coverage status",
            ].map((f) => (
              <div key={f} className="flex items-center gap-3 rounded-2xl border border-border/60 bg-background/40 px-4 py-3 text-sm">
                <ShieldCheck className="h-4 w-4 text-teal" /> {f}
              </div>
            ))}
          </div>
        </div>

        {/* Right — form */}
        <div className="rounded-3xl border border-border/60 bg-surface/40 p-8 sm:p-10">
          <div className="mb-8">
            <div className="text-xs uppercase tracking-[0.25em] text-teal">Sign in</div>
            <h2 className="mt-2 font-display text-3xl font-bold">Client login</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Demo credentials are pre-filled. Just click <span className="text-foreground font-medium">Sign in</span>.
            </p>
          </div>

          <div className="mb-6 rounded-2xl border border-teal/30 bg-teal/5 p-4 text-xs text-teal">
            <div className="font-semibold uppercase tracking-widest mb-1">Demo access</div>
            <div className="font-mono text-[11px] text-foreground/80">
              {DEMO_CREDENTIALS.email}<br />
              {DEMO_CREDENTIALS.password}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground">Email</label>
              <div className="mt-2 flex items-center gap-2 rounded-xl border border-border/60 bg-background/40 px-4 py-3">
                <Mail className="h-4 w-4 text-teal" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground">Password</label>
              <div className="mt-2 flex items-center gap-2 rounded-xl border border-border/60 bg-background/40 px-4 py-3">
                <Lock className="h-4 w-4 text-teal" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs text-destructive">
                {error}
              </div>
            )}

            <Button type="submit" variant="purple" disabled={loading} className="w-full h-12 text-sm">
              {loading ? "Signing in…" : (<>Sign in <ArrowRight className="h-4 w-4" /></>)}
            </Button>

            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <a href="#" className="hover:text-foreground">Forgot password?</a>
              <Link to="/" className="hover:text-foreground">← Back to site</Link>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}
