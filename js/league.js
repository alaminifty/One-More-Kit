/* Premier League: washing-line table, fixtures, FPL card, United streak. Data comes from data/league.js. */
(() => {
"use strict";
const { $, $$, calm, esc } = OMK, K = "#17171C", W = "#FFFFFF";
const LOOK = { ARS: ["sleeves", "#E01A2B", W, W], AVL: ["sleeves", "#7A1230", "#8FC6EE", "#8FC6EE"], BOU: ["stripes", "#D71A21", K, K], BRE: ["stripes", W, "#D8202B", K], BHA: ["stripes", W, "#1C5CC8", "#1C5CC8"], CHE: ["plain", "#1450B8", W, W], COV: ["plain", "#8CCBF2", W, "#1B2450"], CRY: ["stripes", "#1B458F", "#C4122E", "#1B458F"], EVE: ["plain", "#1B4FB0", W, W], FUL: ["plain", W, K, K], HUL: ["stripes", "#F5A12D", K, K], IPS: ["sleeves", "#1F5BC4", W, W], LEE: ["plain", W, W, "#F2C21B"], LIV: ["plain", "#C8102E", W, "#A00C22"], MCI: ["plain", "#7CC4F0", W, W], MUN: ["plain", "#D01020", W, K], NEW: ["stripes", W, K, K], NFO: ["plain", "#DD1A22", W, W], SUN: ["stripes", W, "#DB1B2B", K], TOT: ["plain", W, W, "#1B2450"] };
const mini = (c, t, w) => { c.width = w; c.height = w * 1.12 | 0; const l = LOOK[t] || ["plain", "#8E90B5", W, W]; Shirt.draw(c, { p: l[0], a: l[1], b: l[2], t: l[3] }); };
const paint = root => $$("canvas[data-t]", root).forEach(c => mini(c, c.dataset.t, +c.dataset.w));
const ord = n => n + (n % 100 > 10 && n % 100 < 14 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th"), name = t => LEAGUE.teams[t] || t;
const when = (u, o) => new Intl.DateTimeFormat("en-GB", o).format(new Date(u)), day = u => when(u, { weekday: "short", day: "numeric", month: "short" }), time = u => when(u, { hour: "numeric", minute: "2-digit", hour12: true });
let G = LEAGUE.games.slice().sort((a, b) => a.utc.localeCompare(b.utc)), md = 1, picked = "MUN";
function standings() {
  const t = {}; Object.keys(LEAGUE.teams).forEach(k => t[k] = { t: k, p: 0, w: 0, d: 0, l: 0, f: 0, a: 0, pts: 0 });
  G.filter(g => g.ft).forEach(g => [[g.h, g.hs, g.as], [g.a, g.as, g.hs]].forEach(([k, f, a]) => { const r = t[k]; r.p++; r.f += f; r.a += a; if (f > a) { r.w++; r.pts += 3; } else if (f === a) { r.d++; r.pts++; } else r.l++; }));
  return Object.values(t).sort((x, y) => y.pts - x.pts || (y.f - y.a) - (x.f - x.a) || y.f - x.f || name(x.t).localeCompare(name(y.t)));
}
const nextOf = t => G.find(g => !g.ft && (g.h === t || g.a === t) && Date.parse(g.utc) > Date.now() - 72e5);
const nextText = (t, g = nextOf(t)) => g ? `${name(g.h === t ? g.a : g.h)} ${g.h === t ? "at home" : "away"}, ${day(g.utc)}, ${time(g.utc)}` : "nothing scheduled";
function club(T, known) { return; /* club card removed from the page */
  const i = T.findIndex(r => r.t === picked), r = T[i]; $$("#line button").forEach(b => b.setAttribute("aria-pressed", b.dataset.t === picked));
  const joke = !known ? "" : picked === "MUN" ? (i > 16 ? "We don’t talk about it. We just wash it again." : "Climbing. Don’t say anything. You’ll jinx it.") : i === 0 ? "Bone dry. Insufferable." : i < 4 ? "Smells of Champions League nights." : i > 16 ? "Needs a second wash and a new manager." : i < 10 ? "Dry enough to wear, damp enough to moan." : "Mid-table. Folded and forgotten.";
  $("#club").innerHTML = `<canvas data-t="${picked}" data-w="220"></canvas><div><h3>${esc(name(picked))}</h3>${known ? `<p class="nums"><b>${ord(i + 1)}</b> <span>${r.pts} points from ${r.p}</span> <span>${r.w} won, ${r.d} drawn, ${r.l} lost</span> <span>${r.f} scored, ${r.a} let in</span></p>` : ""}<p>${joke ? joke + " " : ""}Next: ${esc(nextText(picked))}.</p></div>`; paint($("#club"));
}
function hang() {
  const T = standings(), known = G.some(g => g.ft), y = i => 14 + i * 4.2 + Math.sin(i / 19 * Math.PI) * 26;
  $("#line").innerHTML = T.map((r, i) => `<li class="${known && i > 16 ? "mud" : ""}${r.t === "MUN" ? " us" : ""}" style="--y:${y(i).toFixed(1)}px"><button type="button" data-t="${r.t}" aria-label="${known ? ord(i + 1) + ", " : ""}${esc(name(r.t))}${known ? ", " + r.pts + " points" : ""}"><i></i><canvas data-t="${r.t}" data-w="150"></canvas>${known ? `<b>${i + 1}</b><small>${esc(r.t)} ${r.pts}</small>` : `<small>${esc(r.t)}</small>`}</button></li>`).join("")
    + `<svg viewBox="0 0 2000 150" preserveAspectRatio="none" aria-hidden="true"><polyline points="${T.map((_, i) => `${i * 100 + 50},${y(i)}`).join(" ").replace(/^/, "0,8 ")} 2000,${y(19) - 6}" fill="none" stroke="#fff" stroke-width="4" vector-effect="non-scaling-stroke"/></svg>`;
  paint($("#line")); club(T, known);
  $("#plNote").textContent = known ? `Updated ${day(LEAGUE.updated)}, ${time(LEAGUE.updated)}.` : "The points arrive once the site is online, so for now it’s in alphabetical order.";
  const pos = T.findIndex(r => r.t === "MUN") + 1;
  if (known) { $("#h-utd").textContent = pos === 1 ? "Top. Act normal." : pos === 20 ? "Twentieth. Still singing." : `${ord(pos)}. Still singing.`; $("#utdLine").textContent = `${pos > 17 ? "The table says relegation zone. The heart says two good weeks and we’re back." : "The table is looking better. The heart never checked it anyway."} Glory, glory, Man United. GGMU.`; }
  let run = 0; for (const g of G.filter(g => g.ft && (g.h === "MUN" || g.a === "MUN")).reverse()) { if (g.h === "MUN" ? g.hs > g.as : g.as > g.hs) run++; else break; }
  const show = Math.min(run, WINS_NEEDED);
  $("#streakT").innerHTML = known ? `<b>${show} of ${WINS_NEEDED}</b> wins in a row. ${show === WINS_NEEDED ? "All dares are cancelled. Parade details to follow." : show ? "It’s happening." : "The dares continue."} Next chance: ${esc(nextText("MUN"))}.` : `<b>${WINS_NEEDED} wins in a row</b> ends every dare. Next chance: ${esc(nextText("MUN"))}.`;
  $("#streak").innerHTML = Array.from({ length: WINS_NEEDED }, (_, i) => `<li class="${i < show ? "on" : ""}"><canvas data-t="MUN" data-w="150"></canvas><span class="sr">Win ${i + 1}: ${i < show ? "done" : "still needed"}</span></li>`).join(""); paint($("#streak"));
}
function fixtures() {
  const list = G.filter(g => g.md === md), last = Math.max(...G.map(g => g.md)); $("#mdName").textContent = "Matchday " + md; $("#mdPrev").disabled = md <= 1; $("#mdNext").disabled = md >= last;
  $("#fix").innerHTML = list.map(g => { const live = !g.ft && g.hs != null; return `<li class="${g.h === "MUN" || g.a === "MUN" ? "us" : ""}"><span class="t"><canvas data-t="${g.h}" data-w="90"></canvas>${esc(name(g.h))}</span><span class="m">${g.hs != null ? `<b>${g.hs}<span class="sr"> to </span><i aria-hidden="true">-</i>${g.as}</b><small>${live ? "Live" : "Full time"}</small>` : `<b>${time(g.utc)}</b><small>${day(g.utc)}</small>`}</span><span class="t a">${esc(name(g.a))}<canvas data-t="${g.a}" data-w="90"></canvas></span></li>`; }).join(""); paint($("#fix"));
}
function countdown() { const g = G.find(g => Date.parse(g.utc) > Date.now()); if (!g) { $("#count").textContent = ""; return; } const m = Math.floor((Date.parse(g.utc) - Date.now()) / 6e4), d = Math.floor(m / 1440), h = Math.floor(m / 60) % 24; $("#count").textContent = `Next kick-off in ${d ? d + "d " : ""}${h}h ${m % 60}m: ${name(g.h)} v ${name(g.a)}`; }
async function fpl() {
  const box = $("#fplStats"), shirt = code => `https://fantasy.premierleague.com/dist/img/shirts/standard/shirt_${code}-110.png`, N = x => Number(x).toLocaleString("en-GB");
  try {
    const r = await fetch("https://fantasy.premierleague.com/api/bootstrap-static/", { signal: AbortSignal.timeout(9000) });
    if (!r.ok) throw new Error("fpl");
    const d = await r.json(), teams = Object.fromEntries(d.teams.map(t => [t.id, t]));
    const top = d.elements.slice().sort((a, b) => b.goals_scored - a.goals_scored || b.total_points - a.total_points)[0];
    const pick = d.elements.slice().sort((a, b) => parseFloat(b.selected_by_percent) - parseFloat(a.selected_by_percent))[0];
    const done = d.events.filter(e => e.finished).pop(), next = d.events.find(e => e.is_current) || d.events.find(e => e.is_next);
    const card = (label, p, big, text) => `<div class="fc"><img src="${shirt(teams[p.team].code)}" alt="" loading="lazy"><div><span>${label}</span><b>${esc(p.web_name)}</b><small>${big}</small><p>${esc(text)}</p></div></div>`;
    box.innerHTML = card("Most picked", pick, `${esc(pick.selected_by_percent)}% of managers own them`, teams[pick.team].name + ". A safe place to start.")
      + card("Top scorer so far", top, `${top.goals_scored} goals`, teams[top.team].name + " this season.")
      + (done ? `<div class="fc fc-gw"><div><span>Gameweek ${done.id}</span><b>${N(done.average_entry_score)}</b><small>average manager score</small><p>Best single score: ${N(done.highest_score)}.</p></div></div>` : "")
      + (next ? `<p class="fnote">${next.is_current ? "Gameweek " + next.id + " is live now." : "Next deadline: " + new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }).format(new Date(next.deadline_time)) + ", your time."}</p>` : "");
  } catch { box.innerHTML = ''; return; /* */ box.innerHTML = '<div class="fc"><div><span>Free to play</span><b>No money</b><small>Just a squad and a bit of bragging rights</small></div></div><div class="fc"><div><span>Your budget</span><b>£100m</b><small>15 players, no more, no less</small></div></div><div class="fc fc-gw"><div><span>The captain</span><b>Double</b><small>Your captain scores double points</small></div></div>'; }
}
function render() { hang(); }
md = (G.find(g => !g.ft && Date.parse(g.utc) > Date.now() - 72e5) || G[G.length - 1]).md; render(); fpl(); 
$("#line").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { picked = b.dataset.t; club(standings(), G.some(g => g.ft)); } });
/* Live scores: asks only for days that have started but unfinished games. If it fails, the saved data stays. */
const FIX = { MNC: "MCI", MAN: "MUN" }, code = t => FIX[t] || t;
async function live() {
  const now = Date.now(), days = [...new Set(G.filter(g => !g.ft && Date.parse(g.utc) < now).map(g => g.utc.slice(0, 10).replace(/-/g, "")))].slice(-6); if (!days.length) return;
  let changed = false;
  await Promise.all(days.map(async d => { try {
    const r = await fetch("https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/scoreboard?dates=" + d, { signal: AbortSignal.timeout(9000) }); if (!r.ok) return;
    for (const e of (await r.json()).events || []) { const c = e.competitions[0].competitors, h = c.find(x => x.homeAway === "home"), a = c.find(x => x.homeAway === "away"), st = e.status.type, g = G.find(g => g.h === code(h.team.abbreviation) && g.a === code(a.team.abbreviation));
      if (!g || g.ft || !["in", "post"].includes(st.state) || (st.state === "post" && st.name !== "STATUS_FULL_TIME")) continue; const hs = +h.score, as = +a.score; if (!Number.isInteger(hs) || !Number.isInteger(as)) continue; Object.assign(g, { hs, as, ft: st.name === "STATUS_FULL_TIME" }); changed = true; }
  } catch {} }));
  if (changed) { LEAGUE.updated = new Date().toISOString(); render(); }
}
live(); setInterval(() => document.hidden || live(), 90000);
/* Find United: scroll the washing line so United (20th, the mud) is in view */
$("#toUtd").onclick = () => { const b = $('#line [data-t="MUN"]'); picked = "MUN"; const x = $("#lineBox"); x.scrollTo({ left: b.parentNode.offsetLeft - x.clientWidth / 2 + 45, behavior: calm ? "auto" : "smooth" }); b.focus({ preventScroll: true }); };
paint($("#fplShirts"));
})();

