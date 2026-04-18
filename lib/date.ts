export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const m = d.getMonth() + 1;
  const day = d.getDate();
  return `${d.getFullYear()}.${String(m).padStart(2, "0")}.${String(day).padStart(2, "0")}`;
}

export function formatDateRange(start: string, end: string): string {
  if (!start) return "";
  if (!end || start === end) return formatDate(start);
  const s = new Date(start);
  const e = new Date(end);
  if (s.getFullYear() === e.getFullYear()) {
    const sameMonth = s.getMonth() === e.getMonth();
    const tail = sameMonth
      ? `${e.getDate()}일`
      : `${e.getMonth() + 1}.${String(e.getDate()).padStart(2, "0")}`;
    return `${formatDate(start)} - ${tail}`;
  }
  return `${formatDate(start)} - ${formatDate(end)}`;
}
