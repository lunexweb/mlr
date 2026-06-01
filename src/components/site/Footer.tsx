import { Radio, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-surface/40 mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid gap-8 sm:gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-purple shadow-glow">
              <Radio className="h-5 w-5 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <div className="font-display text-lg font-bold">MLR Wireless</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Broadband made easy</div>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm text-muted-foreground">
            High-speed broadband internet for homes and businesses across Gauteng and the Eastern Cape. Over 80 active towers and 24/7 network monitoring.
          </p>
        </div>
        <div>
          <div className="text-sm font-semibold mb-4">Company</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#about" className="hover:text-foreground">About</a></li>
            <li><a href="#packages" className="hover:text-foreground">Packages</a></li>
            <li><a href="#coverage" className="hover:text-foreground">Coverage</a></li>
            <li><a href="/dashboard" className="hover:text-foreground">Client Dashboard</a></li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold mb-4">Contact</div>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-teal" /> support@mlrwireless.co.za</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-teal" /> 011 234 5678</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-teal" /> Gauteng · Eastern Cape</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} MLR Wireless. All rights reserved.</div>
          <div className="text-center sm:text-right">Services subject to availability · 12-month contract · Media device required (unless Smart TV)</div>
        </div>
      </div>
    </footer>
  );
}
