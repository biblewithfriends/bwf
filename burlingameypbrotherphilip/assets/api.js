// ============================================================
//  Talks to the Google Apps Script (Google Sheet backend).
//  With no SCRIPT_URL it runs a pretend backend in this browser,
//  so every page can be previewed and clicked through.
// ============================================================
(() => {
  const CFG = window.QBOX_CONFIG || {};
  const DEMO = !CFG.SCRIPT_URL;

  // ---------- safe storage ----------
  const mem = {};
  const store = {
    get(k, d) {
      try { const v = localStorage.getItem(k); if (v != null) return JSON.parse(v); } catch (e) {}
      return k in mem ? mem[k] : d;
    },
    set(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  // ---------- dates (local time) ----------
  const pad = n => String(n).padStart(2, "0");
  const iso = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const parse = s => new Date(s + "T12:00:00");
  const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
  const today = () => iso(new Date());
  const monday = s => { const d = parse(s); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return iso(d); };
  const sunday = s => { const d = parse(s); d.setDate(d.getDate() - d.getDay()); return iso(d); };   // weeks start on Sunday
  const label = (s, o) => parse(s).toLocaleDateString(undefined, o || { weekday: "short", month: "numeric", day: "numeric" });
  window.DATES = { iso, parse, addDays, today, monday, sunday, label };

  // ---------- readings ----------
  function decorate(r) {
    const ch = r.chapter ? parseInt(r.chapter, 10) : "";
    return { ...r, chapter: ch, ref: (r.book + (ch ? " " + ch : "")).trim(), link: window.BIBLE ? window.BIBLE.link(r.book, ch) : "#" };
  }
  function week(readings, sun) {
    sun = sun || sunday(today());
    return Array.from({ length: 7 }, (_, i) => {
      const date = addDays(sun, i);
      return { date, readings: readings.filter(r => r.date === date) };
    });
  }

  // ---------- pretend backend ----------
  function seed() {
    const t = today(), mon = monday(t);
    const plan = [["Hebrews", 11], ["Hebrews", 12], ["Hebrews", 13], ["James", 1], ["James", 2]];
    return {
      questions: [
        { id: 2, time: "Oct 7, 2026 12:09 PM", name: "", question: "If a mime gets arrested, do they still have the right to remain silent?", status: "New", answer: "", answered: "" },
        { id: 3, time: "Oct 7, 2026 12:10 PM", name: "", question: "Does running water get tired?", status: "Approved", answer: "Ha! Never — it just keeps running laps. 🏃 (But YOU should rest. God made the Sabbath for a reason!)", answered: addDays(t, -6) },
        { id: 4, time: "Oct 7, 2026 12:10 PM", name: "Sample Name", question: "If you try to fail and succeed, which one did you actually do?", status: "Approved", answer: "Both?? This one broke our brains. 🧮 Russian math students — please submit a proof.", answered: addDays(t, -2) },
        { id: 5, time: "Oct 7, 2026 1:05 PM", name: "", question: "Is God fair? A person who did many bad things but got saved vs a very good person who is not saved?", status: "Approved", answer: "Great, deep question. Salvation is not a reward for being good — it's a free gift through Christ (Eph. 2:8). God's fairness is that the same gift is offered to everyone. Let's talk more at small group!", answered: addDays(t, -4) }
      ],
      readings: plan.map((p, i) => ({ date: addDays(mon, i), book: p[0], chapter: p[1], note: "" })),
      leaves: (() => {
        const L = [
          [0, true, "The serving ones", "🔥 Burning", "(Sample leaf) Hebrews 12:2 — “looking away unto Jesus.” When school and sports pile up, we can just turn and look at Him!", "Heb. 12:2"],
          [0, false, "", "😊 Joyful", "I finally finished reading Hebrews 11 and it was so good", ""],
          [1, false, "Grace", "🙏 Thankful", "Thankful for small group on Friday 🧋", ""],
          [1, false, "", "🌱 Growing", "Calling on the Lord before my volleyball game really helped", ""],
          [2, false, "J", "🔥 Burning", "By faith Abraham went out not knowing where he was going. That’s me with high school lol", "Heb. 11:8"],
          [3, true, "Brother Tim", "💧 Refreshed", "Singing hymns with all of you on Sunday refreshed me so much.", ""],
          [4, false, "", "🕊️ Peaceful", "God is a rewarder of those who diligently seek Him", "Heb. 11:6"],
          [5, false, "Mia", "💪 Strengthened", "Run with endurance the race!! 🏃‍♀️", "Heb. 12:1"],
          [9, false, "", "🤔 Pondering", "What does it mean that we have a cloud of witnesses?", ""],
          [12, true, "The serving ones", "🙏 Thankful", "We’re thankful for each one of you who came out on Friday!", "Heb. 11:6"]
        ];
        return L.map((x, i) => { const day = addDays(t, -x[0]); return { id: String(new Date(day + "T12:00:00").getTime() - i * 60000), day, so: x[1], name: x[2], feeling: x[3], message: x[4], verse: x[5], url: "", status: "Shown" }; });
      })(),
      quotes: ["(sample) Add real ones in the “YP Quotes” tab", "bro what 💀", "that’s lowkey so real", "I’m so cooked for the math test", "W", "fly high!", "can we get boba after?", "AMEN 🙌", "ok but hear me out"],
      scores: [
        { id: 1, game: "transformed", day: t, reading: "", name: "Fly High 🏐", score: 5, detail: "74" },
        { id: 2, game: "transformed", day: t, reading: "", name: "Matcha Monk", score: 6, detail: "51" },
        { id: 3, game: "overcomers", day: t, reading: "", name: "Boba Bandit", score: 2650, detail: "🌱💎🎈🌟🎈" },
        { id: 4, game: "overcomers", day: addDays(t, -1), reading: "", name: "Fly High 🏐", score: 3100, detail: "💎🌟🎈💎🎈" },
        { id: 5, game: "bubbles", day: t, reading: "", name: "Matcha Monk", score: 41, detail: "" },
        { id: 6, game: "bubbles", day: addDays(t, -2), reading: "", name: "Boba Bandit", score: 47, detail: "" }
      ]
    };
  }
  const DBK = "yp_demo_db_v7";
  const db = () => { let d = store.get(DBK, null); if (!d) { d = seed(); store.set(DBK, d); } return d; };
  const save = d => store.set(DBK, d);

  // reading files (PDFs) in preview mode
  const demoPdf = {};
  function filesOut(d, all) {
    const t = today();
    return d.files.map(f => {
      const st = f.status === "Hidden" ? "Hidden" : (f.until && f.until < t ? "Expired" : "Shown"), url = demoPdf[f.id] || "";
      return { ...f, view: url, preview: url, status: st };
    }).filter(f => all || f.status === "Shown").map(f => all ? f : { ...f, status: undefined }).reverse();
  }
  function mock(p) {
    const d = db();
    if (!d.files) d.files = [{ id: "sample", code: "sample-reading-abc123", title: "(Sample) Reading outline", note: "Each uploaded PDF gets its own link like this one.", until: addDays(today(), 30), kb: 0, day: today(), status: "Shown" }];
    switch (p.action) {
      case "public":
        return { ok: true, readings: d.readings, leaves: d.leaves.filter(l => l.status === "Shown").sort((a, b) => b.id - a.id), quotes: d.quotes,
          answers: d.questions.filter(q => q.status === "Approved" && q.answer).sort((a, b) => String(b.answered).localeCompare(String(a.answered)))
            .map(q => ({ id: q.id, question: q.question, answer: q.answer, answered: q.answered })),
          photos: (d.photos || []).filter(x => x.status === "Shown").slice().reverse().slice(0, 6), calShow: d.calShow || {} };
      case "scores": return { ok: true, scores: d.scores };
      case "readingFile": {
        const f = filesOut(d, false).find(x => x.code === String(p.f || "").toLowerCase());
        return f ? { ok: true, file: f } : { ok: false, error: "This link has ended or doesn’t exist" };
      }
      case "allFiles": return { ok: true, files: filesOut(d, true) };
      case "addFile": {
        if (!String(p.title || "").trim()) return { ok: false, error: "Give the file a title" };
        if (!/^data:application\/pdf;base64,/.test(p.file || "")) return { ok: false, error: "Pick a PDF file" };
        const id = "demo" + Date.now(), code = String(p.title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 32) + "-" + Math.random().toString(36).slice(2, 8);
        demoPdf[id] = p.file;                                // preview only: kept while this tab is open
        d.files.push({ id, title: String(p.title).trim().slice(0, 120), note: String(p.note || "").slice(0, 300), until: p.until || "", kb: Math.round(p.file.length * 0.75 / 1024), day: today(), status: "Shown", code });
        save(d); return { ok: true, code };
      }
      case "setFile": {
        const f = d.files.find(x => x.id === p.id); if (!f) return { ok: false, error: "File not found" };
        if (p.until != null) f.until = p.until;
        if (p.status) f.status = p.status === "Hidden" ? "Hidden" : "Shown";
        save(d); return { ok: true, files: filesOut(d, true) };
      }
      case "deleteFile": d.files = d.files.filter(f => f.id !== p.id); delete demoPdf[p.id]; save(d); return { ok: true };
      case "calSet": { d.calShow = d.calShow || {}; d.calShow[String(p.key)] = !!p.show; save(d); return { ok: true, calShow: d.calShow }; }
      case "ask": {
        if (!String(p.question || "").trim()) return { ok: false, error: "Type a question first" };
        const id = Math.max(1, ...d.questions.map(q => q.id)) + 1;
        d.questions.push({ id, time: new Date().toLocaleString(), name: p.anonymous === false ? String(p.name || "").slice(0, 60) : "", question: String(p.question).slice(0, 2000), status: "New", answer: "", answered: "" });
        save(d); return { ok: true };
      }
      case "score": {
        const key = String(p.name).trim().toLowerCase();
        const old = d.scores.find(s => s.game === p.game && s.day === p.day && s.name.toLowerCase() === key);
        const better = !old || (p.game === "transformed" ? (p.score < old.score || (p.score === old.score && +p.detail < +old.detail)) : p.score > old.score);
        if (old && better) Object.assign(old, { score: p.score, detail: p.detail, reading: p.reading });
        if (!old) d.scores.push({ id: Date.now(), game: p.game, day: p.day, reading: p.reading, name: String(p.name).trim().slice(0, 20), score: p.score, detail: p.detail });
        save(d); return { ok: true, improved: better };
      }
      case "list": return { ok: true, items: d.questions.slice().sort((a, b) => b.id - a.id) };
      case "update": {
        const q = d.questions.find(x => x.id === p.id); if (!q) return { ok: false, error: "Not found" };
        q.status = p.status; q.answer = p.answer; if (p.status === "Approved") q.answered = today();
        save(d); return { ok: true };
      }
      case "setReadings":
        d.readings = d.readings.filter(r => !p.dates.includes(r.date)).concat(p.items);
        save(d); return { ok: true };
      case "leaf": case "addLeaf": {
        if (!String(p.message || "").trim()) return { ok: false, error: "Write your enjoyment first" };
        const so = p.action === "addLeaf";
        d.leaves.push({ id: String(Date.now()), day: today(), so, name: String(p.name || "").slice(0, so ? 60 : 30), feeling: p.feeling || "",
          message: String(p.message).slice(0, so ? 3000 : 600), verse: p.verse || "", url: so ? (p.image || "") : "", status: "Shown" });
        save(d); return { ok: true };
      }
      case "allLeaves": return { ok: true, leaves: d.leaves.slice().sort((a, b) => b.id - a.id) };
      case "setLeaf": { const l = d.leaves.find(x => x.id === p.id); if (l) l.status = p.status; save(d); return { ok: true }; }
      case "deleteLeaf": d.leaves = d.leaves.filter(l => l.id !== p.id); save(d); return { ok: true };
      case "deleteScore": d.scores = d.scores.filter(s => s.id !== p.id); save(d); return { ok: true };
      case "servingOnes": return { ok: true, names: ["Sample Serving One", "Another Serving One"] };
      case "allQuotes": return { ok: true, quotes: d.quotes.map((q, i) => ({ row: i + 2, quote: q, show: true })).reverse() };
      case "addQuote": d.quotes.push(String(p.quote).slice(0, 140)); save(d); return { ok: true };
      case "setQuote": return { ok: true };
      case "deleteQuote": d.quotes = d.quotes.filter(q => q !== p.quote); save(d); return { ok: true };
      case "allPhotos": return { ok: true, photos: (d.photos || []).slice().reverse() };
      case "addPhoto": (d.photos = d.photos || []).push({ id: String(Date.now()), url: p.image, caption: p.caption || "", day: today(), status: "Shown" }); save(d); return { ok: true };
      case "setPhoto": { const ph = (d.photos || []).find(x => x.id === p.id); if (ph) ph.status = p.status; save(d); return { ok: true }; }
      case "fuList": case "fuAdd": case "fuUpdate": case "fuDelete": {
        const t = today();
        d.followups = d.followups || [
          { id: "1", section: "cherish", title: "(Sample) Plan a YP outing", details: "Every quarter or every semester?", raised: t, status: "No Response", updates: [] },
          { id: "2", section: "nourish", title: "(Sample) 4 or 5 chapters a week", details: "Ask the YP which they prefer.", raised: t, status: "Burden to follow up on",
            updates: [{ who: "Sample Serving One", when: t, text: "Asked a few YP on Saturday.", status: "Burden to follow up on" }] },
          { id: "3", section: "so", title: "(Sample) Set the next SO fellowship", details: "", raised: t, status: "Done", updates: [] }
        ];
        const F = d.followups;
        if (p.action === "fuAdd") F.push({ id: String(Date.now()), section: p.section, title: String(p.title).slice(0, 200), details: String(p.details || "").slice(0, 1000), raised: t, status: "No Response", updates: [{ who: p.who || "Someone", when: t, text: "Added this item.", status: "" }] });
        if (p.action === "fuUpdate") { const it = F.find(x => x.id === p.id); if (it) { it.updates.push({ who: p.who, when: t, text: p.text || "Status changed.", status: p.status !== it.status ? p.status : "" }); it.status = p.status; } }
        if (p.action === "fuDelete") d.followups = F.filter(x => x.id !== p.id);
        save(d); return { ok: true, items: d.followups };
      }
      case "rosterGet": case "rosterSet": case "rosterAddRow": case "rosterDeleteRow": {
        const lk = rows => rows.map(r => r.map(() => 0));
        d.roster = d.roster || [
          { name: "YP SOs", id: 1, rows: [["Group Number", "Name", "Floater (*)"], ["1", "Anna", ""], ["1", "Ben", "*"], ["2", "Chloe", ""], ["2", "Dan", ""], ["3", "Eli", ""], ["3", "Faith", ""], ["4", "Grace", ""], ["4", "Ben", "*"]] },
          { name: "YP Schedule", id: 2, rows: [["Date", "Group Number", "Who will be out of town or unavailable?"], ["12/19/2026", "3", ""], ["12/26/2026", "4", ""], ["1/2/2027", "1", ""], ["1/9/2027", "2", "Chloe"], ["1/16/2027", "3", ""], ["1/23/2027", "4", ""]] },
          { name: "YP and 1-1 Shepherding", id: 3, rows: [["Name", "Grade", "Expected Graduation Date", "1-1 Shepherding", "Parents", "Weekly Reading with Serving One", "YP Bible Reading"], ["Sample YP 1", "10", "2029", "Sample SO A", "Sample parents", "yes", "Regularly"], ["Sample YP 2", "12", "2027", "Sample SO B\nSample SO D", "Sample parents", "", ""]] },
          { name: "Future YP", id: 4, rows: [["Future YP:", "Grade"], ["Sample child", "6"]] },
          { name: "YP Q&A", id: 6, rows: [["YP Questions", "SO Answers", "Answered? (YES OR NO)"], ["(Sample) question", "", ""]] },
          { name: "2027 NorCal YP Events", id: 5, rows: [["https://biblewfriends.org/burlingameypbrotherphilip/calendar.html"]] }
        ];
        const R = d.roster, sh = R.find(x => x.id === Number(p.sheet));
        if (p.action === "rosterSet" && sh) { (sh.rows[p.r - 1] = sh.rows[p.r - 1] || [])[p.c - 1] = String(p.value); }
        if (p.action === "rosterAddRow" && sh) sh.rows.push(p.values.map(String));
        if (p.action === "rosterDeleteRow" && sh) sh.rows.splice(p.r - 1, 1);
        R.forEach(x => { const w = Math.max(...x.rows.map(r => r.length)); x.rows = x.rows.map(r => Array.from({ length: w }, (_, i) => r[i] == null ? "" : r[i])); x.locked = lk(x.rows); });
        save(d); return { ok: true, url: "#", title: "(Sample) Roster", sheets: R };
      }
      case "minutesGet": case "minutesAddLine": case "minutesEditLine": case "minutesDeleteLine": case "minutesAddMeeting": {
        const L = (t, lv, b) => ({ t, lv, li: 1, b: b ? 1 : 0 });
        d.minutes = d.minutes || [
          { row: 1, date: "09/27/2026", lines: [L("(Sample) New SOs officially joining", 0), L("Shepherding the YP", 0), L("Cherishing the YP during and outside the meetings", 1), L("Schedule more YP outings", 2), L("Mutual shepherding", 2), L("One on one shepherding between SO and YP", 3), L("Nourishing the YP through meeting content", 1), L("Meeting format", 2), L("Let the YP lead the meeting", 3), L("SOs blend with YP during dinner", 4), L("Next meeting: after the Lord’s table", 0)] },
          { row: 2, date: "11/15/2026", lines: [L("(Sample) Agenda", 0, 1), L("YP outings: how often?", 1), L("Every quarter or semester", 2)] }
        ];
        const M = d.minutes, m = M.find(x => x.row === Number(p.row));
        if (p.action === "minutesAddLine" && m) { const at = p.after >= 0 ? p.after + 1 : m.lines.length; m.lines.splice(at, 0, L(String(p.text), Number(p.lv) || 0)); }
        if (p.action === "minutesEditLine" && m && m.lines[p.i]) { m.lines[p.i].t = String(p.text); if (p.lv != null) m.lines[p.i].lv = Number(p.lv); }
        if (p.action === "minutesDeleteLine" && m) m.lines.splice(p.i, 1);
        if (p.action === "minutesAddMeeting") M.push({ row: M.length + 1, date: String(p.date), lines: p.text ? [{ t: String(p.text), lv: 0, li: 0, b: 0 }] : [] });
        M.forEach(x => x.lines.forEach((l, i) => l.i = i));
        save(d); return { ok: true, url: "#", title: "(Sample) Minutes", meetings: M };
      }
      case "deletePhoto": d.photos = (d.photos || []).filter(x => x.id !== p.id); save(d); return { ok: true };
      default: return { ok: false, error: "Unknown action" };
    }
  }

  async function call(p, isGet) {
    if (DEMO) {
      await new Promise(r => setTimeout(r, 120));
      const res = mock(JSON.parse(JSON.stringify(p)));
      if (!res.ok) throw new Error(res.error);
      return res;
    }
    const res = isGet
      ? await fetch(CFG.SCRIPT_URL + "?" + Object.keys(p).map(k => k + "=" + encodeURIComponent(p[k])).join("&") + "&t=" + Date.now())
      : await fetch(CFG.SCRIPT_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(p) });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "Something went wrong");
    return data;
  }

  // The YP SO Apps Script (its own project: roster sheet, minutes doc, follow-ups, YP calendar).
  // Empty SO_SCRIPT_URL: sample data in preview mode, "not connected yet" on the live site.
  async function soCall(p) {
    if (!CFG.SO_SCRIPT_URL) { if (DEMO) return call(p, false); throw new Error("Unknown action: the YP SO script isn't connected yet"); }
    const res = await fetch(CFG.SO_SCRIPT_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(p) });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "Something went wrong");
    return data;
  }

  window.API = {
    so: soCall,
    demo: DEMO, store,
    async public() { const d = await call({ action: "public" }, true); d.readings = (d.readings || []).map(decorate).sort((a, b) => a.date.localeCompare(b.date)); return d; },
    scores: () => call({ action: "scores" }, true),
    file: f => call({ action: "readingFile", f }, true),
    post: p => call(p, false),
    week, decorate,
    // the reading(s) for a given day
    readingsFor: (readings, date) => readings.filter(r => r.date === date)
  };
})();
