/* 2027 NorCal YP Event Calendar (from the "2027 NorCal YP Event Calendar" doc).
   yp: the default for "On YP page" (every event except the Serving Ones fellowship). Serving ones can
   check or uncheck any event on the Serving Ones Calendar tab; those choices are saved in the "Calendar" tab
   of the CiB YP Website sheet and override this default. Every event shows on the Serving Ones calendar.
   Dates: "2027-01-09" or a range with end. A month that isn't set yet: month "2027-10" and no start. */
/* Public ID of the separate "Burlingame YP" Google Calendar (not the Bible with Friends calendar). Empty = no embed. */
window.YP_GCAL_ID = "dea588e1ad75e1c1ba50fad56106c271f6445fcd207acf990fdbbee3ac208987@group.calendar.google.com";

window.YP_EVENTS = [
  { start: "2027-01-09", end: "2027-01-10", org: "Bay Area YP", title: "SoCal Blending Conference", place: "MCC", yp: true },
  { start: "2027-01-23", org: "Bay Area YP", title: "YP Serving Ones Fellowship", time: "10 AM – 2 PM", place: "FSCC, Fremont", yp: false },
  { start: "2027-02-06", org: "Bay Area YP", title: "Monthly Blending", place: "FSCC, Fremont", yp: true },
  { start: "2027-02-20", end: "2027-02-21", org: "LSM", title: "International Chinese-Speaking Conference", place: "Taipei, Taiwan", yp: true },
  { start: "2027-02-26", end: "2027-02-28", org: "NorCal", title: "Spring College Conference", place: "TBD", yp: true },
  { start: "2027-03-26", end: "2027-03-28", org: "NorCal YP", title: "Spring Conference", place: "FSCC, Fremont", yp: true },
  { start: "2027-04-09", end: "2027-04-11", org: "LSM", title: "April ITERO", place: "Anaheim, CA", yp: true },
  { start: "2027-04-24", org: "Bay Area YP", title: "Monthly Blending", place: "FSCC, Fremont", yp: true },
  { start: "2027-04-30", end: "2027-05-02", org: "NorCal YP", title: "6th Grade Conference", place: "FSCC, Fremont", yp: true },
  { start: "2027-05-22", org: "Bay Area YP", title: "Monthly Blending", place: "FSCC, Fremont", yp: true },
  { start: "2027-05-28", end: "2027-05-31", org: "LSM", title: "International Memorial Day Blending Conference", place: "Bellevue, WA", yp: true },
  { start: "2027-06-14", end: "2027-06-18", org: "NorCal", title: "Bay Area Bible Camp", place: "FSCC, Fremont", yp: true },
  { start: "2027-06-22", end: "2027-06-27", org: "NorCal YP", title: "SST: Summer School of Truth", place: "Rohnert Park, CA", yp: true },
  { start: "2027-07-05", end: "2027-07-10", org: "LSM", title: "July Semiannual Training", place: "Anaheim, CA", yp: true },
  { start: "2027-07-18", end: "2027-07-24", org: "North America", title: "College Training", place: "Purdue University", yp: true, note: "Rising juniors, seniors and graduated seniors are encouraged to attend." },
  { start: "2027-07-31", org: "Bay Area YP", title: "Monthly Blending", place: "FSCC, Fremont", yp: true },
  { start: "2027-08-01", end: "2027-08-07", org: "EYP", title: "Poland Conference", place: "Małe Ciche, Poland", yp: true },
  { start: "2027-09-03", end: "2027-09-05", org: "NorCal", title: "Labor Day Conference (churches & YP)", place: "Burlingame, CA", yp: true, note: "Here in Burlingame!" },
  { start: "2027-09-25", org: "Bay Area YP", title: "Monthly Blending", place: "FSCC, Fremont", yp: true, tentative: true },
  { start: "2027-09-30", end: "2027-10-02", org: "LSM", title: "September ITERO", place: "Bangkok, Thailand", yp: true },
  { start: "2027-10-23", end: "2027-10-25", org: "NorCal YP", title: "Fall Conference", place: "FSCC, Fremont", yp: true, tentative: true },
  { month: "2027-10", org: "NorCal", title: "Fall College Conference", place: "TBD", yp: true },
  { month: "2027-11", org: "NorCal", title: "November Conference with James Lee", place: "FSCC, Fremont", yp: true },
  { start: "2027-11-25", end: "2027-11-28", org: "LSM", title: "International Thanksgiving Blending Conference", place: "TBD", yp: true },
  { start: "2027-12-11", org: "Bay Area YP", title: "Monthly Blending", place: "FSCC, Fremont", yp: true, tentative: true },
  { start: "2027-12-20", end: "2027-12-25", org: "LSM", title: "December Semiannual Training", place: "Anaheim, CA", yp: true }
];

/* shared helpers for both calendars */
window.CAL = (() => {
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const d = s => { const [y, m, dd] = s.split("-").map(Number); return new Date(y, m - 1, dd || 1); };
  const iso = x => x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0");
  const today = () => iso(new Date());
  const monthKey = e => e.month || e.start.slice(0, 7);
  const endOf = e => e.end || e.start || (e.month + "-28");
  function when(e) {
    if (!e.start) return MONTH[+e.month.slice(5) - 1] + " · date TBD";
    const a = d(e.start), b = e.end ? d(e.end) : null;
    if (!b) return DOW[a.getDay()] + ", " + MON[a.getMonth()] + " " + a.getDate();
    if (a.getMonth() === b.getMonth()) return DOW[a.getDay()] + "–" + DOW[b.getDay()] + ", " + MON[a.getMonth()] + " " + a.getDate() + "–" + b.getDate();
    return MON[a.getMonth()] + " " + a.getDate() + " – " + MON[b.getMonth()] + " " + b.getDate();
  }
  function daysUntil(e) { if (!e.start) return null; return Math.round((d(e.start) - d(today())) / 864e5); }
  function untilText(e) {
    const n = daysUntil(e); if (n === null) return "";
    if (e.start <= today() && endOf(e) >= today()) return "Happening now";
    if (n === 1) return "Tomorrow"; if (n < 0) return ""; if (n < 7) return "In " + n + " days";
    if (n < 60) return "In " + Math.round(n / 7) + " week" + (Math.round(n / 7) > 1 ? "s" : "");
    return "In " + Math.round(n / 30.4) + " months";
  }
  const sorted = list => list.slice().sort((a, b) => (a.start || a.month + "-31").localeCompare(b.start || b.month + "-31"));
  const upcoming = list => sorted(list).filter(e => endOf(e) >= today());
  function ics(list, name) {
    const esc = s => String(s || "").replace(/[\\;,]/g, m => "\\" + m).replace(/\n/g, "\\n");
    const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Burlingame YP//Calendar//EN", "CALSCALE:GREGORIAN", "X-WR-CALNAME:" + esc(name)];
    list.filter(e => e.start).forEach((e, i) => {
      const s = e.start.replace(/-/g, ""), x = d(endOf(e)); x.setDate(x.getDate() + 1);
      lines.push("BEGIN:VEVENT", "UID:" + s + "-" + i + "-" + e.title.replace(/\W+/g, "").slice(0, 20) + "@biblewfriends.org", "DTSTAMP:" + stamp,
        "DTSTART;VALUE=DATE:" + s, "DTEND;VALUE=DATE:" + iso(x).replace(/-/g, ""),
        "SUMMARY:" + esc(e.org + " · " + e.title + (e.tentative ? " (tentative)" : "")), "LOCATION:" + esc(e.place),
        "DESCRIPTION:" + esc([e.time, e.note].filter(Boolean).join(" · ")), "END:VEVENT");
    });
    lines.push("END:VCALENDAR");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/calendar" }));
    a.download = name.replace(/\W+/g, "-").replace(/-+$/, "") + ".ics"; document.body.appendChild(a); a.click(); a.remove();
  }
  // "On YP page": a serving one's saved choice (overrides, from the script) wins; otherwise the default above
  const key = e => (e.start || e.month) + "|" + e.org + "|" + e.title;
  const onYP = (e, ov) => ov && Object.prototype.hasOwnProperty.call(ov, key(e)) ? !!ov[key(e)] : e.yp !== false;
  const gtitle = e => e.org + " · " + e.title + (e.tentative ? " (tentative)" : "");   // title used on the YP Google Calendar
  return { MON, MONTH, DOW, d, iso, today, monthKey, endOf, when, daysUntil, untilText, sorted, upcoming, ics, key, onYP, gtitle };
})();
