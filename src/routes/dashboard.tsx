import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Button } from "@/components/ui/button";
import { getDemoSession, signOutDemo, type DemoSession } from "@/lib/demo-auth";
import {
  Activity, ArrowDown, ArrowUp, Calendar, CreditCard, Download, Gauge, Globe2,
  HeadphonesIcon, LogOut, Radio, Signal, Upload, Wifi, Zap,
} from "lucide-react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Client Dashboard · MLR Wireless" },
      { name: "description", content: "Monitor your MLR Wireless connection — live speed, data usage, billing and support." },
    ],
  }),
  component: Dashboard,
});

const usageData = Array.from({ length: 14 }, (_, i) => ({
  day: `D${i + 1}`,
  down: Math.round(40 + Math.random() * 60),
  up: Math.round(10 + Math.random() * 20),
}));

const speedData = Array.from({ length: 24 }, (_, i) => ({
  t: `${i}:00`,
  mbps: Math.round(70 + Math.random() * 30),
}));

const invoices = [
  { id: "INV-2026-005", date: "May 01, 2026", amount: "R 799.00", status: "Paid" },
  { id: "INV-2026-004", date: "Apr 01, 2026", amount: "R 799.00", status: "Paid" },
  { id: "INV-2026-003", date: "Mar 01, 2026", amount: "R 799.00", status: "Paid" },
  { id: "INV-2026-002", date: "Feb 01, 2026", amount: "R 799.00", status: "Paid" },
];

function Dashboard() {
  const navigate = useNavigate();
  const [session, setSession] = useState<DemoSession | null>(null);

  useEffect(() => {
    const s = getDemoSession();
    if (!s) {
      navigate({ to: "/login" });
      return;
    }
    setSession(s);
  }, [navigate]);

  if (!session) {
    return (
      <div className="min-h-screen grid place-items-center text-sm text-muted-foreground">
        Checking your session…
      </div>
    );
  }

  const firstName = session.name.split(" ")[0];

  const handleLogout = () => {
    signOutDemo();
    navigate({ to: "/" });
  };

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 overflow-x-hidden">
        {/* Demo banner */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-purple/30 bg-purple/5 px-4 py-3 text-xs">
          <div className="text-muted-foreground">
            <span className="font-semibold text-purple uppercase tracking-widest">Demo mode</span> — signed in as <span className="text-foreground">{session.email}</span>
          </div>
          <Button variant="glass" onClick={handleLogout} className="h-8 px-3 text-xs">
            <LogOut className="h-3.5 w-3.5" /> Sign out
          </Button>
        </div>

        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-teal">Welcome back</div>
            <h1 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold">Hi, {firstName} 👋</h1>
            <p className="mt-1 text-sm text-muted-foreground">Here's how your MLR Wireless connection is performing today.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="glass" className="h-10">Run speed test</Button>
            <Button variant="orange" className="h-10">Pay invoice</Button>
          </div>
        </div>

        {/* Status banner */}
        <div className="mt-8 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-surface to-background p-6 sm:p-8">
            <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-teal/20 blur-[100px]" />
            <div className="relative flex flex-wrap items-center justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-teal/40 bg-teal/10 px-3 py-1 text-xs text-teal">
                  <span className="h-2 w-2 rounded-full bg-teal animate-pulse" /> Online · Excellent
                </div>
                <div className="mt-4 font-display text-4xl sm:text-5xl font-bold">96<span className="text-xl sm:text-2xl text-muted-foreground">/100</span></div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-1">Connection health · last 24h</div>
              </div>
              <div className="grid grid-cols-3 gap-4 sm:gap-6 text-xs sm:text-sm">
                <Stat icon={ArrowDown} label="Down" value="98 Mbps" />
                <Stat icon={ArrowUp} label="Up" value="22 Mbps" />
                <Stat icon={Activity} label="Latency" value="14 ms" />
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-border/60 bg-surface/40 p-6">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
              <Wifi className="h-4 w-4 text-teal" /> Current plan
            </div>
            <div className="mt-3 font-display text-2xl font-bold">Uncapped Ferrari</div>
            <div className="text-sm text-muted-foreground">8 Mbps down · 2 Mbps up · R799 / mo</div>
            <div className="mt-5 h-2 w-full rounded-full bg-background overflow-hidden">
              <div className="h-full w-[64%] bg-gradient-cta" />
            </div>
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>Billing cycle</span><span>19 days left</span>
            </div>
            <div className="mt-5 flex gap-2">
              <Button variant="purple" className="flex-1 h-10">Upgrade</Button>
              <Button variant="glass" className="flex-1 h-10">Manage</Button>
            </div>
          </div>
        </div>

        {/* KPI row */}
        <div className="mt-8 grid gap-4 grid-cols-2 sm:grid-cols-2 lg:grid-cols-4">
          <Kpi icon={Download} label="Downloaded" value="412.6 GB" delta="+12%" />
          <Kpi icon={Upload} label="Uploaded" value="48.3 GB" delta="+4%" />
          <Kpi icon={Signal} label="Avg latency" value="16 ms" delta="-2 ms" positive />
          <Kpi icon={Zap} label="Uptime (30d)" value="99.98%" delta="SLA met" positive />
        </div>

        {/* Charts */}
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <Panel title="Speed throughout the day" subtitle="Mbps · last 24 hours">
            <div className="h-48 sm:h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={speedData}>
                  <defs>
                    <linearGradient id="gSpeed" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.62 0.21 310)" stopOpacity={0.7} />
                      <stop offset="100%" stopColor="oklch(0.62 0.21 310)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="oklch(0.34 0.025 240)" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="t" stroke="oklch(0.72 0.02 240)" fontSize={10} tickLine={false} axisLine={false} interval={3} />
                  <YAxis stroke="oklch(0.72 0.02 240)" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: "oklch(0.26 0.028 240)", border: "1px solid oklch(0.34 0.025 240)", borderRadius: 12 }} />
                  <Area type="monotone" dataKey="mbps" stroke="oklch(0.62 0.21 310)" strokeWidth={2} fill="url(#gSpeed)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Panel>

          <Panel title="Data usage" subtitle="GB · last 14 days">
            <div className="h-48 sm:h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={usageData}>
                  <CartesianGrid stroke="oklch(0.34 0.025 240)" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="day" stroke="oklch(0.72 0.02 240)" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="oklch(0.72 0.02 240)" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: "oklch(0.26 0.028 240)", border: "1px solid oklch(0.34 0.025 240)", borderRadius: 12 }} />
                  <Bar dataKey="down" stackId="a" fill="oklch(0.62 0.21 310)" radius={[0, 0, 4, 4]} />
                  <Bar dataKey="up" stackId="a" fill="oklch(0.78 0.13 175)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Panel>
        </div>

        {/* Network + Invoices */}
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <Panel title="Connected tower" subtitle="Best available signal from your location">
            <div className="grid gap-4 sm:gap-5 sm:grid-cols-3">
              <TowerCard name="Tower Soshanguve-04" signal="Excellent" distance="0.8 km" active />
              <TowerCard name="Tower Pretoria-N12" signal="Strong" distance="2.4 km" />
              <TowerCard name="Tower Hammanskraal-07" signal="Fair" distance="6.1 km" />
            </div>
            <div className="mt-6 rounded-2xl border border-border/60 bg-background/40 p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <div className="flex items-center gap-2 text-muted-foreground"><Globe2 className="h-4 w-4 text-teal" /> Network status</div>
                <div className="text-teal">All systems operational</div>
              </div>
              <div className="mt-4 grid grid-cols-7 gap-1">
                {Array.from({ length: 35 }).map((_, i) => (
                  <div key={i} className={`h-4 sm:h-6 rounded ${Math.random() > 0.05 ? "bg-teal/70" : "bg-secondary/80"}`} />
                ))}
              </div>
              <div className="mt-2 flex justify-between text-[10px] uppercase tracking-widest text-muted-foreground">
                <span>5 weeks ago</span><span>Today</span>
              </div>
            </div>
          </Panel>

          <Panel title="Recent invoices" subtitle="Auto-billed on the 1st of each month">
            <div className="overflow-x-auto rounded-2xl border border-border/60">
              <table className="w-full min-w-[500px] text-sm">
                <thead className="bg-background/60 text-[10px] uppercase tracking-widest text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 text-left">Invoice</th>
                    <th className="px-4 py-3 text-left">Date</th>
                    <th className="px-4 py-3 text-left">Amount</th>
                    <th className="px-4 py-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((i) => (
                    <tr key={i.id} className="border-t border-border/60 hover:bg-white/[0.02]">
                      <td className="px-4 py-3 font-mono text-xs">{i.id}</td>
                      <td className="px-4 py-3 text-muted-foreground">{i.date}</td>
                      <td className="px-4 py-3">{i.amount}</td>
                      <td className="px-4 py-3 text-right">
                        <span className="inline-flex items-center gap-1 rounded-full border border-teal/40 bg-teal/10 px-2 py-0.5 text-[10px] text-teal">{i.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <Button variant="glass" className="h-10"><CreditCard className="h-4 w-4" /> Payment method</Button>
              <Button variant="glass" className="h-10"><Calendar className="h-4 w-4" /> Billing history</Button>
            </div>
          </Panel>
        </div>

        {/* Support */}
        <div className="mt-8 rounded-3xl border border-border/60 bg-surface/40 p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-purple shadow-glow">
                <HeadphonesIcon className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold">Need a hand?</h3>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">Our network technicians work around the clock. Average onsite response: 4 hours.</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="orange" className="h-10">Open a ticket</Button>
              <Button variant="glass" className="h-10">Chat with support</Button>
              <Link to="/"><Button variant="ghost" className="h-10">Back to site</Button></Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: typeof Activity; label: string; value: string }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-muted-foreground">
        <Icon className="h-3.5 w-3.5 text-teal" /> {label}
      </div>
      <div className="mt-1 font-display text-2xl font-bold">{value}</div>
    </div>
  );
}

function Kpi({
  icon: Icon, label, value, delta, positive,
}: { icon: typeof Activity; label: string; value: string; delta: string; positive?: boolean }) {
  return (
    <div className="rounded-3xl border border-border/60 bg-surface/40 p-5">
      <div className="flex items-center justify-between">
        <div className="grid h-10 w-10 place-items-center rounded-xl border border-border/60 bg-background/40 text-teal">
          <Icon className="h-4 w-4" />
        </div>
        <span className={`text-xs ${positive ? "text-teal" : "text-secondary"}`}>{delta}</span>
      </div>
      <div className="mt-4 text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-1 font-display text-2xl font-bold">{value}</div>
    </div>
  );
}

function Panel({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-border/60 bg-surface/40 p-4 sm:p-6">
      <div className="mb-4 sm:mb-5">
        <h3 className="font-display text-base sm:text-lg font-semibold">{title}</h3>
        {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

function TowerCard({ name, signal, distance, active }: { name: string; signal: string; distance: string; active?: boolean }) {
  return (
    <div className={`rounded-2xl border p-3 sm:p-4 ${active ? "border-teal/50 bg-teal/5" : "border-border/60 bg-background/40"}`}>
      <div className="flex items-center justify-between">
        <Radio className={`h-4 w-4 ${active ? "text-teal" : "text-muted-foreground"}`} />
        {active && <span className="text-[10px] uppercase tracking-widest text-teal">Active</span>}
      </div>
      <div className="mt-2 sm:mt-3 text-xs sm:text-sm font-semibold">{name}</div>
      <div className="mt-1 text-[10px] sm:text-xs text-muted-foreground">{signal} · {distance}</div>
    </div>
  );
}
