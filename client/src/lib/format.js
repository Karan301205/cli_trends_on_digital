const short = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
const long = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

const parse = (iso) => new Date(`${iso}T00:00:00`);

/** "2026-11-27" → { day: "27", month: "Nov", year: "2026" } */
export function dateParts(iso) {
  const [day, month, year] = short.format(parse(iso)).split(' ');
  return { day, month, year };
}

/** "2026-11-27" → "November 27, 2026" */
export const formatLongDate = (iso) => long.format(parse(iso));
