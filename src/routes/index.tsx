import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { PackageCard } from "@/components/site/PackageCard";
import heroImg from "@/assets/hero.jpg";
import {
  Wifi, Users, Radar, ShieldCheck, Gauge, MapPin, Tv, ArrowRight, Sparkles, Quote,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MLR Wireless — High-speed broadband for South African homes & businesses" },
      { name: "description", content: "Uncapped wireless internet from R449/mo. Over 80 towers across Gauteng and Eastern Cape. 24/7 monitoring, dedicated support, and packages with DSTV, Netflix & Showmax." },
      { property: "og:title", content: "MLR Wireless — Broadband made easy" },
      { property: "og:description", content: "Uncapped wireless internet for homes & businesses across Gauteng and Eastern Cape." },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: Home,
});

const homePackages = [
  {
    name: "Cruiser", tagline: "Browse, chat, stream the basics.", accent: "purple" as const,
    tiers: [
      { download: "4 Mbps", upload: "1 Mbps", price: "R449" },
      { download: "8 Mbps", upload: "1 Mbps", price: "R699" },
      { download: "10 Mbps", upload: "1 Mbps", price: "R999" },
    ],
  },
  {
    name: "Ferrari", tagline: "Faster uploads, smoother calls.", highlight: true, accent: "purple" as const,
    tiers: [
      { download: "4 Mbps", upload: "2 Mbps", price: "R649" },
      { download: "8 Mbps", upload: "2 Mbps", price: "R799" },
      { download: "10 Mbps", upload: "2 Mbps", price: "R1199" },
    ],
  },
  {
    name: "McLaren", tagline: "For families & power users.", accent: "purple" as const,
    tiers: [
      { download: "4 Mbps", upload: "4 Mbps", price: "R749" },
      { download: "8 Mbps", upload: "4 Mbps", price: "R899" },
      { download: "10 Mbps", upload: "4 Mbps", price: "R1299" },
    ],
  },
  {
    name: "Bugatti", tagline: "Internet bundled with media.", accent: "orange" as const, extraLabel: "Includes",
    tiers: [
      { download: "4 Mbps", extra: "DSTV Compact*", price: "R849" },
      { download: "4 Mbps", extra: "Netflix / Black*", price: "R849" },
      { download: "4 Mbps", extra: "Showmax*", price: "R849" },
    ],
  },
];

function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={heroImg} alt="" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
          <div className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-primary/20 blur-[140px]" />
          <div className="absolute top-40 right-0 h-[400px] w-[400px] rounded-full bg-teal/15 blur-[120px]" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-20 sm:pb-28 lg:pt-32 lg:pb-40">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-white/5 px-3 py-1.5 text-xs backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-teal" />
            <span className="text-muted-foreground text-xs sm:text-sm">Now serving Gauteng &amp; Eastern Cape — 80+ active towers</span>
          </div>
          <h1 className="mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-7xl">
            High-speed broadband, <span className="bg-gradient-to-r from-primary via-secondary to-teal bg-clip-text text-transparent">seamlessly</span> connected.
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-muted-foreground">
            Uncapped wireless internet that just works. Connect every device at home — or every desk at the office — on a network built around reliability.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="hero" size="xl">Get connected <ArrowRight className="h-4 w-4" /></Button>
            <Link to="/dashboard"><Button variant="glass" size="xl">View live dashboard</Button></Link>
          </div>

          {/* hero stat strip */}
          <div className="mt-12 sm:mt-16 grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-4">
            {[
              { k: "80+", v: "Active towers" },
              { k: "24/7", v: "Monitoring" },
              { k: "10Mbps", v: "Top uncapped" },
              { k: "R449", v: "From / month" },
            ].map((s) => (
              <div key={s.v} className="rounded-2xl border border-border/60 bg-surface/40 p-4 sm:p-5 backdrop-blur">
                <div className="font-display text-2xl sm:text-3xl font-bold">{s.k}</div>
                <div className="text-[10px] sm:text-xs uppercase tracking-widest text-muted-foreground mt-1">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="coverage" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:items-end">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-teal">Why MLR</div>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl text-balance">
              A network engineered for uptime.
            </h2>
          </div>
          <p className="text-muted-foreground text-base sm:text-lg">
            We use the best equipment from leading international wireless manufacturers — and pair it with technicians who treat your uptime like their own.
          </p>
        </div>

        <div className="mt-10 sm:mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Wifi, title: "Latest Wi-Fi technology", body: "Early access to vendor R&D. We often test new tech before it ships to other networks." },
            { icon: Users, title: "Dedicated support", body: "Onsite techs in the shortest possible time. Your uptime is our highest priority." },
            { icon: Radar, title: "80+ towers, multiple per area", body: "Pick the best available tower from your exact location — avoid trees & buildings." },
            { icon: ShieldCheck, title: "24/7/365 monitoring", body: "We pre-empt disruptions before they hit you, around the clock, every day of the year." },
          ].map((f) => (
            <div key={f.title} className="group rounded-3xl border border-border/60 bg-surface/40 p-5 sm:p-6 hover:bg-surface/70 transition-colors">
              <div className="grid h-12 w-12 place-items-center rounded-2xl border border-teal/40 bg-teal/10 text-teal">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className="relative py-24">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-teal">Packages</div>
              <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl text-balance">Uncapped, honestly priced.</h2>
              <p className="mt-3 max-w-xl text-muted-foreground">From 2 Mbps up to 10 Mbps. No surprises, no throttling, no fine print buried at the bottom.</p>
            </div>
            <div className="flex gap-2">
              <Button variant="glass">For home</Button>
              <Button variant="glass" className="opacity-70">For business</Button>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {homePackages.map((p) => <PackageCard key={p.name} {...p} />)}
          </div>

          <p className="mt-8 text-xs text-muted-foreground">
            *No DSTV decoder required for media packages. 12-month minimum contract and media device required (unless you have a Smart TV).
          </p>
        </div>
      </section>

      {/* BUSINESS BANNER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-surface to-background p-10 lg:p-14">
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-secondary/20 blur-[100px]" />
          <div className="absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-primary/20 blur-[100px]" />
          <div className="relative grid gap-8 lg:grid-cols-[2fr_1fr] lg:items-center">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-teal">For business</div>
              <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl text-balance">
                Connect your business — cost-effective, efficient, always on.
              </h2>
              <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
                Your business deserves nothing but the best, affordable internet solution. Same uncapped tiers, with SLAs tuned for offices, retail, and field sites.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Button variant="orange" size="lg">Talk to sales</Button>
              <Button variant="glass" size="lg">See SLAs</Button>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-teal">About us</div>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl text-balance">
              Born in the township. Built for every home.
            </h2>
            <p className="mt-5 text-sm text-muted-foreground">
              MLR Wireless is the brainchild of MLR Broadband Services, established in 2017. We started because too many people in the township needed reliable internet at home — and nobody was delivering.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-border/60 bg-surface/40 p-5">
                <div className="flex items-center gap-2 text-teal text-xs uppercase tracking-widest"><Gauge className="h-4 w-4" /> Mission</div>
                <p className="mt-2 text-sm">The wireless provider that takes the pain away and brings the sweet spot closer to our customers.</p>
              </div>
              <div className="rounded-2xl border border-border/60 bg-surface/40 p-5">
                <div className="flex items-center gap-2 text-teal text-xs uppercase tracking-widest"><MapPin className="h-4 w-4" /> Vision</div>
                <p className="mt-2 text-sm">Every household connected — regardless of income status. Internet is no longer a luxury, it's a utility.</p>
              </div>
            </div>
          </div>

          <div className="grid gap-5 content-start">
            {[
              {
                quote: "A few days ago I posted looking for someone to install Wi-Fi at our offices. I met Rudzani from MLR Wireless. What awesome service and professionalism — I'm already connected and writing this post on it.",
                name: "Juliet Kekana",
                role: "MD, De-novo HSE — Training & Consulting",
              },
              {
                quote: "We required consistent internet for our home. MLR Wireless has delivered on their promises and has gone the extra mile for us.",
                name: "Tshepo Mokoena",
                role: "TS Mobile",
              },
            ].map((t) => (
              <figure key={t.name} className="rounded-3xl border border-border/60 bg-surface/40 p-6 backdrop-blur">
                <Quote className="h-6 w-6 text-primary" />
                <blockquote className="mt-3 text-sm text-foreground/90">"{t.quote}"</blockquote>
                <figcaption className="mt-4 text-sm">
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-muted-foreground">{t.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-cta p-12 text-center shadow-glow">
          <Tv className="absolute -right-4 -top-4 h-32 w-32 text-white/10" />
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl text-balance">Ready to stop buffering?</h2>
          <p className="mt-3 text-white/85">Sign up today. Installation in 48 hours where coverage permits.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button variant="glass" size="xl" className="bg-white text-foreground hover:bg-white/90">Sign Up</Button>
            <Link to="/dashboard"><Button variant="glass" size="xl">Open dashboard demo</Button></Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
