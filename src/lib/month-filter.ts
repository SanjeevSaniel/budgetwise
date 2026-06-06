/**
 * Parse ?month=YYYY-MM and return a Prisma `where` date filter.
 * If month is absent or invalid, returns {} (no filter → all data).
 */
export function monthFilter(monthParam: string | undefined | null) {
  if (!monthParam || !/^\d{4}-\d{2}$/.test(monthParam)) return {};

  const [year, month] = monthParam.split("-").map(Number);
  const start = new Date(year, month - 1, 1);
  const end   = new Date(year, month, 1); // exclusive

  return { date: { gte: start, lt: end } };
}

/** Human-readable label for a YYYY-MM string */
export function monthLabel(monthParam: string | null | undefined): string {
  if (!monthParam) return "All months";
  const [year, month] = monthParam.split("-").map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });
}
