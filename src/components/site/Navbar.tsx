import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Menu, Radio } from "lucide-react";
import { useState } from "react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/#packages", label: "Packages" },
  { to: "/#coverage", label: "Coverage" },
  { to: "/#about", label: "About" },
  { to: "/dashboard", label: "Dashboard" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-purple shadow-glow">
            <Radio className="h-5 w-5 text-white" strokeWidth={2.5} />
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg font-bold tracking-tight">MLR<span className="text-teal">.</span></div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Wireless</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <a key={n.label} href={n.to} className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/login"><Button variant="purple" className="hidden sm:inline-flex h-10 px-5">Sign Up</Button></Link>
          <Link to="/login"><Button variant="orange" className="hidden md:inline-flex h-10 px-5">Client Login</Button></Link>
          <a href="mailto:support@mlrwireless.co.za"><Button variant="orange" className="hidden lg:inline-flex h-10 px-5">Email Support</Button></a>
          <button onClick={() => setOpen(!open)} className="lg:hidden grid h-10 w-10 place-items-center rounded-full border border-border/60">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-border/40 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {nav.map((n) => (
              <a key={n.label} href={n.to} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-white/5 hover:text-foreground">{n.label}</a>
            ))}
            <div className="mt-2 flex gap-2">
              <Link to="/login" className="flex-1" onClick={() => setOpen(false)}><Button variant="purple" className="w-full h-10">Sign Up</Button></Link>
              <Link to="/login" className="flex-1" onClick={() => setOpen(false)}><Button variant="orange" className="w-full h-10">Login</Button></Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
