/* Quiz shootout, dare game, and the two forms */
(() => {
"use strict";
const { $, $$, calm, esc, use, poster } = OMK, any = a => a[Math.random() * a.length | 0];

/* ---------- forms ---------- */
$$("form.mail").forEach(f => f.addEventListener("submit", async e => {
  e.preventDefault(); const d = Object.fromEntries(new FormData(f)), out = $("[data-out]", f), b = $("[type=submit]", f); if (d._honey) return;
  const subject = `One More Kit: ${f.dataset.kind} from ${d.name}`, body = `Name: ${d.name}\nContact: ${d.contact || "not given"}\n${f.dataset.kind === "New dare" ? "Dare" : "Never selling"}: ${d.message || "-"}`;
  b.disabled = true; out.textContent = "Sending…";
  try {
    const r = await fetch(MAILER + LINKS.email, { method: "POST", signal: AbortSignal.timeout(12000), headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ name: d.name, contact: d.contact, message: d.message, _subject: subject, _template: "table" }) });
    const j = await r.json(); if (!r.ok || String(j.success) !== "true") throw 0;
    out.textContent = f.dataset.kind === "New dare" ? "Delivered. He knows. He’s stretching." : "Signed. Welcome to the squad."; f.reset();
  } catch { out.innerHTML = `That didn’t go through. <a href="mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}">Send it from your own email</a> to ${LINKS.email} instead.`; }
  b.disabled = false;
}));

/* ---------- quiz shootout: five kicks, new questions every match ---------- */
const lens = $("#lens"), opts = $("#opts"), fact = $("#fact"), stamp = $("#stamp"), art = document.createElement("canvas"); art.width = 1000; art.height = 1120;
let match = [], round = 0, pens = [], anim = 0, seen = {};
const draw5 = (type, n) => { const pool = QUIZ[type]; seen[type] ||= []; if (pool.length - seen[type].length < n) seen[type] = []; const free = pool.map((_, i) => i).filter(i => !seen[type].includes(i)).sort(() => Math.random() - .5).slice(0, n); seen[type].push(...free); return free.map(i => ({ ...pool[i], type })); };
function look(z, [, px, py]) { const c = lens.getContext("2d"), S = lens.width; c.clearRect(0, 0, S, S); const w = S * .74 * z, h = w * 1.12, f = Math.min(1, (z - 1) / 2.6), cx = .5 + (px / 100 - .5) * f, cy = .5 + (py / 100 - .5) * f; c.drawImage(art, S / 2 - w * cx, S / 2 - h * cy, w, h); }
const score = () => pens.filter(Boolean).length;
function board() { $("#pens").innerHTML = match.map((_, i) => `<li class="${i in pens ? pens[i] ? "in" : "out" : ""}"><span class="sr">Kick ${i + 1}: ${i in pens ? pens[i] ? "scored" : "missed" : "to come"}</span></li>`).join(""); $("#mins").textContent = pens.length === 5 ? `${score()} of 5 scored` : `Kick ${round + 1} of 5`; }
function kickoff() { match = [...draw5("zoom", 2), ...draw5("number", 2), ...draw5("check", 1)]; match = [match[0], match[2], match[1], match[4], match[3]]; round = 0; pens = []; deal(); }
function deal() {
  const R = match[round]; cancelAnimationFrame(anim); stamp.className = "stamp"; Shirt.draw(art, R.d); look(R.type === "zoom" ? R.zoom[0] : 1.12, R.zoom || [1, 50, 50]);
  $("#h-zoom").textContent = { zoom: "Too close. Whose shirt?", number: "Name the number", check: "VAR check" }[R.type]; $("#ask").textContent = R.ask || "Name it from the pattern alone."; lens.setAttribute("aria-label", R.type === "zoom" ? "Close-up of a shirt pattern" : "Drawing of a football shirt");
  fact.innerHTML = ""; board(); opts.innerHTML = R.options.map((o, i) => `<button type="button" data-i="${i}">${esc(o)}</button>`).join("");
}
opts.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b || b.disabled) return; const R = match[round], ok = +b.dataset.i === R.answer; pens[round] = ok;
  $$("button", opts).forEach((x, i) => { x.disabled = true; if (i === R.answer) x.classList.add("yes"); }); if (!ok) b.classList.add("no"); board();
  stamp.textContent = ok ? "Goal" : "Saved"; stamp.className = "stamp on" + (ok ? "" : " bad");
  const end = round === 4, won = score() >= 3;
  fact.innerHTML = `<p><b>${ok ? "Goal." : "Saved."}</b> ${esc(R.fact)}</p>${end ? `<p><b>${won ? `${score()} from 5. The club would like a word.` : `${score()} from 5. The keeper is still laughing.`}</b></p>` : ""}<div class="acts">${end && won ? `<button class="btn" type="button" data-sign>Sign your contract</button>` : ""}<button class="btn${end && won ? " ghost" : ""}" type="button" data-next>${end ? "Five new kicks" : "Next kick"}</button></div>`;
  $("button", fact).focus({ preventScroll: true }); if (innerWidth < 900) fact.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
  if (R.type === "zoom") { const t0 = performance.now(); (function out(t) { const p = calm ? 1 : Math.min(1, Math.max(0, (t - t0) / 900)), q = 1 - (1 - p) ** 4; look(R.zoom[0] + (1 - R.zoom[0]) * q, R.zoom); if (p < 1) anim = requestAnimationFrame(out); })(t0); }
});
fact.addEventListener("click", e => { if (e.target.closest("[data-sign]")) sign(); else if (e.target.closest("[data-next]")) { if (round === 4) kickoff(); else { round++; deal(); } $("button", opts).focus({ preventScroll: true }); if (innerWidth < 900) $("#zoom").scrollIntoView({ behavior: calm ? "auto" : "smooth" }); } });
const mine = () => ({ p: "sash", a: "#41436A", b: "#F4446B", t: "#FFFFFF", ink: "#FFFFFF", name: $("#sn").value || "Your name", num: String(score() * 2 || 10) });
const sign = () => { Shirt.draw($("#signShirt"), mine()); $("#signPop").showModal(); };
$("#sn").addEventListener("input", () => Shirt.draw($("#signShirt"), mine())); $("#signPic").onclick = () => poster(mine(), "NEW SIGNING", "Won it on penalties at One More Kit");
kickoff(); document.addEventListener("omk:font", () => { if (!pens.length) deal(); });

/* ---------- dare game ---------- */
const stage = $("#stage"), box = $("#targets"), cross = $("#cross"), shot = $("#shot"), panel = $("#panel"); let T = [], balls = 0, playing = false, busy = false, aim = [.5, .4], raf = 0, last = 0, dare = "";
const ballSvg = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#1B1B30" stroke-width="5"/><path d="M50 30l19 14-7 22H38l-7-22zM50 30V8M69 44l22-7M62 66l13 19M38 66L25 85M31 44L9 37" fill="#1B1B30" stroke="#1B1B30" stroke-width="5" stroke-linejoin="round"/></svg>`;
const loon = c => `<svg viewBox="0 0 100 150"><path d="M50 104q-10 18 0 26t0 20" fill="none" stroke="#fff" stroke-width="3"/><path d="M50 4C22 4 8 26 8 50s24 46 42 50c18-4 42-26 42-50S78 4 50 4zM42 108l8-9 8 9z" fill="${c}"/><path d="M26 44q2-18 16-24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".75"/><path d="M36 52h.1M62 52h.1" stroke="#1B1B30" stroke-width="10" stroke-linecap="round"/><path d="M38 72q12-10 24 0" fill="none" stroke="#1B1B30" stroke-width="5" stroke-linecap="round"/></svg>`;
shot.innerHTML = ballSvg;
const hud = () => { $("#shots3").innerHTML = playing ? `<span class="sr">${balls} shots left</span>${"<i></i>".repeat(balls)}` : ""; };
function spawn(i) { const W = stage.clientWidth, H = stage.clientHeight, foot = true, el = document.createElement("div"); el.className = "tg round-one"; el.innerHTML = ballSvg; box.append(el); const k = calm ? .3 : 1; return { el, foot, x: W * (.14 + .72 * Math.random()), y: foot ? H * .3 * Math.random() + 50 : H * (.35 + .5 * Math.random()), vx: (Math.random() > .5 ? 1 : -1) * (70 + Math.random() * 60) * k, vy: foot ? 0 : -(45 + Math.random() * 45) * k, s: Math.random() * 6 }; }
function place(t) { t.el.style.transform = `translate(${t.x - 36}px,${t.y - 36}px)`; }
function frame(now) {
  if (!playing) return; const dt = Math.min(.04, (now - last) / 1000 || 0), W = stage.clientWidth, H = stage.clientHeight, k = calm ? .1 : 1; last = now;
  T.forEach(t => { t.s += dt; if (t.foot) { t.vy += 520 * k * dt; t.x += t.vx * dt; t.y += t.vy * dt; if (t.y > H * .7) { t.y = H * .7; t.vy = -Math.sqrt(2 * 520 * k * H * .5); } } else { t.x += (t.vx * .5 + (calm ? 0 : Math.sin(t.s * 2) * 40)) * dt; t.y += t.vy * dt; if (t.y < -60) { t.y = H * .8; t.x = W * (.14 + .72 * Math.random()); } } if (t.x < 36) t.vx = Math.abs(t.vx); if (t.x > W - 36) t.vx = -Math.abs(t.vx); place(t); });
  raf = requestAnimationFrame(frame);
}
function start() { cancelAnimationFrame(raf); box.innerHTML = ""; T = [0, 1, 2, 3].map(spawn); T.forEach(place); balls = 3; playing = true; busy = false; panel.hidden = true; hud(); last = performance.now(); raf = requestAnimationFrame(frame); stage.focus({ preventScroll: true }); }
function finish(html) { playing = false; hud(); panel.innerHTML = html; panel.hidden = false; $("button", panel)?.focus({ preventScroll: true }); }
function fire(x, y) {
  if (!playing || busy) return; busy = true; balls--; hud(); const W = stage.clientWidth, H = stage.clientHeight, ms = calm ? 90 : 170;
  shot.animate([{ transform: `translate(${W / 2 - 26}px,${H - 60}px) scale(1.2)` }, { transform: `translate(${x - 26}px,${y - 26}px) scale(.7) rotate(300deg)` }], { duration: ms, easing: "ease-out" });
  setTimeout(() => {
    const hit = T.map(t => [Math.hypot(t.x - x, (t.foot ? t.y : t.y - 2) - y), t]).sort((a, b) => a[0] - b[0])[0];
    if (hit[0] < 50) { const t = hit[1]; t.el.remove(); T = T.filter(q => q !== t);
      if (!calm) for (let i = 0; i < 16; i++) { const p = document.createElement("i"); p.className = "bit"; p.style.background = any(["#fff", "#FFD23A", "#1B1B30", "#7CC4F0"]); box.append(p); const a = i / 16 * 6.28, r = 60 + Math.random() * 90; p.animate([{ transform: `translate(${t.x}px,${t.y}px)` }, { transform: `translate(${t.x + Math.cos(a) * r}px,${t.y + Math.sin(a) * r + 60}px) rotate(400deg)`, opacity: 0 }], { duration: 750, easing: "ease-out" }).onfinish = () => p.remove(); }
      dare = any(DARES.filter(d => d !== dare)); setTimeout(() => finish(`<div class="slip"><p>Until United win ${["", "one", "two", "three", "four", "five", "six"][WINS_NEEDED] || WINS_NEEDED} in a row, I must</p><strong>${esc(dare)}</strong></div><div class="acts"><button class="btn" type="button" data-send>Send it to him</button><button class="btn ghost" type="button" data-again>Another go</button></div>`), calm ? 0 : 420);
    } else if (!balls) setTimeout(() => finish(`<p>Three shots, nothing burst. United may have a contract for you.</p><button class="btn" type="button" data-again>Rematch</button>`), 300); else busy = false;
  }, ms);
}
stage.addEventListener("click", e => { if (e.target.closest("[data-again],#kick")) return start(); if (e.target.closest("[data-send]")) { $("#dm").value = dare; return $("#darePop").showModal(); } if (e.target.closest(".panel")) return; const r = stage.getBoundingClientRect(); stage.classList.remove("keys"); fire(e.clientX - r.left, e.clientY - r.top); });
stage.addEventListener("keydown", e => { if (!playing || e.target !== stage) return; const d = { ArrowLeft: [-.05, 0], ArrowRight: [.05, 0], ArrowUp: [0, -.06], ArrowDown: [0, .06] }[e.key]; if (d) aim = aim.map((v, i) => Math.max(.05, Math.min(.95, v + d[i]))); else if (e.key === " " || e.key === "Enter") fire(aim[0] * stage.clientWidth, aim[1] * stage.clientHeight); else return; e.preventDefault(); stage.classList.add("keys"); cross.style.left = aim[0] * 100 + "%"; cross.style.top = aim[1] * 100 + "%"; });
new IntersectionObserver(([e]) => { if (!playing) return; cancelAnimationFrame(raf); if (e.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(frame); } }).observe(stage);
window.OMK_GAME = { targets: () => T, state: () => ({ balls, playing, busy }), match: () => match };
})();
