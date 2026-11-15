export interface TimeSlots {
  from: string;
  to: string;
  stepMinutes: number;
}

export const isoDate = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

export const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

export const buildTimeSlots = ({ from, to, stepMinutes }: TimeSlots) => {
  const slots: { value: string; label: string }[] = [];
  const start = toMinutes(from);
  // `to` past midnight (e.g. "00:30") is the next day, so wrap it forward.
  const end = toMinutes(to) < start ? toMinutes(to) + 24 * 60 : toMinutes(to);
  for (let minutes = start; minutes <= end; minutes += stepMinutes) {
    const h = Math.floor(minutes / 60) % 24;
    const m = minutes % 60;
    const period = h < 12 ? "AM" : "PM";
    const hour12 = ((h + 11) % 12) + 1;
    slots.push({
      value: `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`,
      label: `${hour12}:${String(m).padStart(2, "0")} ${period}`,
    });
  }
  return slots;
};

export const displayDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
};

// The visitor's date; the server snapshot is empty so the static HTML never bakes in the build date.
export const noop = () => () => {};
export const todaySnapshot = () => isoDate(new Date());
