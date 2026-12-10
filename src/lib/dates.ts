const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function parts(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return { year, month, day: day ?? null };
}

export function formatMonthYear(iso: string) {
  const { year, month } = parts(iso);
  return `${MONTHS[month - 1]} ${year}`;
}

/**
 * Length of a finished role. Month-only dates count both the first and last month;
 * exact dates count completed months. Current roles return null so the value never
 * differs between the prerendered HTML and the browser.
 */
export function formatDuration(start: string, end: string | null) {
  if (!end) return null;
  const a = parts(start);
  const b = parts(end);
  let months = (b.year - a.year) * 12 + (b.month - a.month);
  if (a.day === null || b.day === null) months += 1;
  else if (b.day < a.day) months -= 1;
  if (months < 1) return "Less than a month";
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const y = years ? `${years} yr${years > 1 ? "s" : ""}` : "";
  const m = rest ? `${rest} mo${rest > 1 ? "s" : ""}` : "";
  return [y, m].filter(Boolean).join(" ");
}
