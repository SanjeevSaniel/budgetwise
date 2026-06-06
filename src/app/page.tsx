// SSG — statically generated at build time
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  TrendingUp, BarChart3, ShieldCheck, Zap,
  ArrowRight, ArrowUpRight, ArrowDownRight,
  PiggyBank, LayoutDashboard,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export const dynamic = "force-static";

function MintyMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#0f172a" />
      <rect x="6"  y="8" width="4" height="16" rx="1.5" fill="#2dd4bf" />
      <rect x="22" y="8" width="4" height="16" rx="1.5" fill="#34d399" />
      <rect x="10" y="8" width="4" height="11" rx="1.5" fill="#67e8f9" transform="skewX(-4)" />
      <rect x="18" y="8" width="4" height="11" rx="1.5" fill="#38bdf8" transform="skewX(4)" />
      <rect x="12" y="16" width="8" height="4" rx="1.5" fill="#a78bfa" />
    </svg>
  );
}

const features = [
  { icon: TrendingUp,      title: "Track Everything",    desc: "Log income and expenses in seconds. Every rupee accounted for.",                              color: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400" },
  { icon: BarChart3,       title: "Visual Reports",      desc: "Area charts, donut charts, category breakdowns — your data, beautifully presented.",          color: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400" },
  { icon: ShieldCheck,     title: "Category Insights",   desc: "14 categories with distinct colours. Know exactly where your money goes.",                    color: "bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400" },
  { icon: Zap,             title: "Instant Actions",     desc: "Server Actions power every form — no loading screens, no round-trips.",                       color: "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400" },
  { icon: PiggyBank,       title: "Savings Health",      desc: "See your savings rate and get a clear Excellent / Good / Low health signal.",                 color: "bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400" },
  { icon: LayoutDashboard, title: "Live Dashboard",      desc: "SSR dashboard refreshes on every visit so your balance is always up to date.",               color: "bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400" },
];

const preview = [
  { title: "June Salary",    amount: "₹75,000", type: "income",  cat: "Salary",    color: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400" },
  { title: "Rent",           amount: "₹18,000", type: "expense", cat: "Rent",      color: "bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400" },
  { title: "Grocery Run",    amount: "₹3,200",  type: "expense", cat: "Food",      color: "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400" },
  { title: "Freelance Work", amount: "₹15,000", type: "income",  cat: "Freelance", color: "bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400" },
  { title: "Amazon",         amount: "₹2,400",  type: "expense", cat: "Shopping",  color: "bg-fuchsia-100 dark:bg-fuchsia-900/30 text-fuchsia-600 dark:text-fuchsia-400" },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">

      {/* ── Header — max-w centered ── */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2">
            <MintyMark size={26} />
            <span className="font-bold text-[15px] tracking-tight">
              Mint<span className="text-primary">ly</span>
            </span>
          </Link>
          <nav className="hidden sm:flex items-center gap-5 text-sm text-muted-foreground">
            <Link href="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link>
            <Link href="/transactions" className="hover:text-foreground transition-colors">Transactions</Link>
            <Link href="/reports" className="hover:text-foreground transition-colors">Reports</Link>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/dashboard">
              <Button size="sm" className="gap-1.5 h-8 text-xs px-4">
                Open App <ArrowRight className="h-3 w-3" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="mx-auto w-full max-w-5xl px-6 py-20 flex flex-col items-center text-center gap-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/8 px-4 py-1 text-xs font-medium text-primary">
          <TrendingUp className="h-3 w-3" />
          Personal Finance Tracker · Next.js 16
        </span>

        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight max-w-2xl">
          Your money,{" "}
          <span className="text-primary">finally</span>{" "}
          under control
        </h1>

        <p className="max-w-md text-base text-muted-foreground leading-relaxed">
          Track income and expenses, visualise spending by category, and monitor your savings rate — all in one clean dashboard.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/dashboard">
            <Button size="lg" className="gap-2 px-7">
              Open Dashboard <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/reports">
            <Button size="lg" variant="outline" className="px-7">View Reports</Button>
          </Link>
        </div>

        {/* App preview mockup */}
        <div className="mt-2 w-full max-w-2xl rounded-xl border border-border bg-card shadow-xl overflow-hidden text-left">
          <div className="flex items-center gap-2 border-b border-border px-4 py-2.5 bg-muted/40">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="text-[11px] text-muted-foreground ml-2 font-mono">mintly.app/transactions</span>
          </div>
          <div className="grid grid-cols-3 gap-px bg-border">
            {[
              { label: "Balance",  val: "₹65,450", cls: "text-primary" },
              { label: "Income",   val: "₹93,500", cls: "text-emerald-600 dark:text-emerald-400" },
              { label: "Expenses", val: "₹28,050", cls: "text-red-500 dark:text-red-400" },
            ].map((k) => (
              <div key={k.label} className="bg-card px-4 py-3">
                <p className="text-[10px] text-muted-foreground">{k.label}</p>
                <p className={`text-sm font-bold tabular-nums ${k.cls}`}>{k.val}</p>
              </div>
            ))}
          </div>
          <div className="divide-y divide-border/60">
            {preview.map((tx) => (
              <div key={tx.title} className="flex items-center gap-3 px-4 py-2.5">
                <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded ${tx.color}`}>
                  {tx.type === "income" ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                </div>
                <p className="flex-1 min-w-0 text-xs font-medium truncate">{tx.title}</p>
                <span className={`text-[11px] rounded px-1.5 py-0.5 ring-1 ring-inset font-medium ${tx.color}`}>{tx.cat}</span>
                <span className={`text-xs font-semibold tabular-nums ${tx.type === "income" ? "text-emerald-600 dark:text-emerald-400" : "text-red-500 dark:text-red-400"}`}>
                  {tx.type === "income" ? "+" : "−"}{tx.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="border-t border-border bg-muted/30 py-16">
        <div className="mx-auto max-w-5xl px-6">
          <p className="text-center text-[11px] font-semibold uppercase tracking-widest text-muted-foreground mb-10">
            What&apos;s inside
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <Card key={f.title} className="border-border/60">
                <CardContent className="p-5 flex gap-4">
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded ${f.color}`}>
                    <f.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm mb-0.5">{f.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="py-16 border-t border-border">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground mb-10">
            How it works
          </p>
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              { n: "01", icon: TrendingUp,   title: "Add transactions", desc: "Log income and expenses with category, date, and a note." },
              { n: "02", icon: BarChart3,    title: "Filter by month",  desc: "Pick any month from the header picker to scope all pages." },
              { n: "03", icon: PiggyBank,    title: "Track & improve",  desc: "Use Reports to spot patterns and improve your savings rate." },
            ].map((s) => (
              <div key={s.n} className="flex flex-col items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm">
                  {s.n}
                </div>
                <s.icon className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-semibold text-sm">{s.title}</p>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="border-t border-border bg-muted/30 py-16">
        <div className="mx-auto max-w-xl px-6 text-center space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">Ready to take control?</h2>
          <p className="text-sm text-muted-foreground">Open the dashboard and start tracking your finances today.</p>
          <Link href="/dashboard">
            <Button size="lg" className="gap-2 px-8 mt-2">
              Get Started <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* ── Footer — max-w centered, clean ── */}
      <footer className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2">
            <MintyMark size={22} />
            <span className="text-sm font-bold">Mint<span className="text-primary">ly</span></span>
          </Link>
          <p className="text-xs text-muted-foreground">
            © 2026 Mintly · Personal Finance Tracker
          </p>
          <a
            href="https://github.com/SanjeevSaniel"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" /></svg>
            SanjeevSaniel
          </a>
        </div>
      </footer>

    </div>
  );
}
