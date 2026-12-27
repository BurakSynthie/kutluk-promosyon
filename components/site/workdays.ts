/* Public holidays in Turkey, so the shipping date is honest. Fixed ones every year, religious ones by date. */
const FIXED = ["01-01", "04-23", "05-01", "05-19", "07-15", "08-30", "10-29"];
const MOVING = ["2027-03-09", "2027-03-10", "2027-03-11", "2027-05-16", "2027-05-17", "2027-05-18", "2027-05-19"];

/** The day that is `n` working days after `from`. */
export function addWorkdays(from: Date, n: number) {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  while (n > 0) {
    d.setDate(d.getDate() + 1);
    const md = `${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if (d.getDay() % 6 && !FIXED.includes(md) && !MOVING.includes(`${d.getFullYear()}-${md}`)) n--;
  }
  return d;
}
