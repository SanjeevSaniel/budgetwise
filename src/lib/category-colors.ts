// Soothing, distinct color per category — used in icon bg, badge, and amount
export const CATEGORY_COLORS: Record<string, {
  bg: string;       // icon background
  text: string;     // icon / amount text
  badge: string;    // badge pill classes
  dot: string;      // inline dot color (Tailwind bg)
}> = {
  Salary:        { bg: "bg-emerald-100 dark:bg-emerald-900/30",  text: "text-emerald-700 dark:text-emerald-400",  badge: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:ring-emerald-800",  dot: "bg-emerald-500" },
  Freelance:     { bg: "bg-teal-100 dark:bg-teal-900/30",        text: "text-teal-700 dark:text-teal-400",        badge: "bg-teal-50 text-teal-700 ring-teal-200 dark:bg-teal-900/20 dark:text-teal-400 dark:ring-teal-800",                dot: "bg-teal-500" },
  Investment:    { bg: "bg-cyan-100 dark:bg-cyan-900/30",        text: "text-cyan-700 dark:text-cyan-400",        badge: "bg-cyan-50 text-cyan-700 ring-cyan-200 dark:bg-cyan-900/20 dark:text-cyan-400 dark:ring-cyan-800",                dot: "bg-cyan-500" },
  Business:      { bg: "bg-blue-100 dark:bg-blue-900/30",        text: "text-blue-700 dark:text-blue-400",        badge: "bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:ring-blue-800",                dot: "bg-blue-500" },
  Gift:          { bg: "bg-pink-100 dark:bg-pink-900/30",        text: "text-pink-700 dark:text-pink-400",        badge: "bg-pink-50 text-pink-700 ring-pink-200 dark:bg-pink-900/20 dark:text-pink-400 dark:ring-pink-800",                dot: "bg-pink-500" },
  Food:          { bg: "bg-orange-100 dark:bg-orange-900/30",    text: "text-orange-700 dark:text-orange-400",    badge: "bg-orange-50 text-orange-700 ring-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:ring-orange-800",    dot: "bg-orange-500" },
  Rent:          { bg: "bg-violet-100 dark:bg-violet-900/30",    text: "text-violet-700 dark:text-violet-400",    badge: "bg-violet-50 text-violet-700 ring-violet-200 dark:bg-violet-900/20 dark:text-violet-400 dark:ring-violet-800",    dot: "bg-violet-500" },
  Transport:     { bg: "bg-sky-100 dark:bg-sky-900/30",          text: "text-sky-700 dark:text-sky-400",          badge: "bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-900/20 dark:text-sky-400 dark:ring-sky-800",                    dot: "bg-sky-500" },
  Utilities:     { bg: "bg-yellow-100 dark:bg-yellow-900/30",    text: "text-yellow-700 dark:text-yellow-400",    badge: "bg-yellow-50 text-yellow-700 ring-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:ring-yellow-800",    dot: "bg-yellow-500" },
  Shopping:      { bg: "bg-fuchsia-100 dark:bg-fuchsia-900/30",  text: "text-fuchsia-700 dark:text-fuchsia-400",  badge: "bg-fuchsia-50 text-fuchsia-700 ring-fuchsia-200 dark:bg-fuchsia-900/20 dark:text-fuchsia-400 dark:ring-fuchsia-800", dot: "bg-fuchsia-500" },
  Healthcare:    { bg: "bg-rose-100 dark:bg-rose-900/30",        text: "text-rose-700 dark:text-rose-400",        badge: "bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-900/20 dark:text-rose-400 dark:ring-rose-800",                dot: "bg-rose-500" },
  Entertainment: { bg: "bg-indigo-100 dark:bg-indigo-900/30",    text: "text-indigo-700 dark:text-indigo-400",    badge: "bg-indigo-50 text-indigo-700 ring-indigo-200 dark:bg-indigo-900/20 dark:text-indigo-400 dark:ring-indigo-800",    dot: "bg-indigo-500" },
  Education:     { bg: "bg-amber-100 dark:bg-amber-900/30",      text: "text-amber-700 dark:text-amber-400",      badge: "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:ring-amber-800",          dot: "bg-amber-500" },
  Other:         { bg: "bg-slate-100 dark:bg-slate-800/50",      text: "text-slate-600 dark:text-slate-400",      badge: "bg-slate-50 text-slate-600 ring-slate-200 dark:bg-slate-800/30 dark:text-slate-400 dark:ring-slate-700",          dot: "bg-slate-400" },
};

export function getCategoryColor(category: string) {
  return CATEGORY_COLORS[category] ?? CATEGORY_COLORS["Other"];
}

// Income type always green, expense uses category color for icon/amount
export const INCOME_COLOR = {
  bg:    "bg-emerald-100 dark:bg-emerald-900/30",
  text:  "text-emerald-700 dark:text-emerald-400",
  badge: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:ring-emerald-800",
};
