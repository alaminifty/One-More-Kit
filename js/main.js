(() => {
"use strict";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const use = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
$("#yr").textContent = new Date().getFullYear();

/* dialogs */
$$("dialog").forEach(d => d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-close]") || (d.matches(".drawer") && e.target.closest("a"))) d.close(); }));
$(".burger").addEventListener("click", () => $(".drawer").showModal());
matchMedia("(min-width:1000px)").addEventListener("change", e => e.matches && $(".drawer").close());

/* rail */
const bagArt = (last, has) => `<svg viewBox="0 0 280 400" fill="none" aria-hidden="true"><path d="M140 62V44a12 12 0 1 0-12-12" stroke="#1B1B30" stroke-width="4" stroke-linecap="round"/>${last ? `<path d="M140 62L40 104q-10 8 2 10h196q12-2 2-10z" stroke="currentColor" stroke-width="7" stroke-linejoin="round"/>` : `<path d="M140 60Q70 70 40 104q-14 14-14 40v216q0 18 18 18h192q18 0 18-18V144q0-26-14-40-30-34-100-44z" fill="${has ? "#fff" : "#CDCEE0"}" stroke="#8E90B5" stroke-width="2"/>${has ? "" : `<path d="M96 100l-44 26-4 64 26 4v138h132V194l26-4-4-64-44-26q-44 26-88 0z" fill="#8E90B5" opacity=".55"/><path d="M140 62v314" stroke="#6F719B" stroke-width="3" stroke-dasharray="5 4"/><rect x="134" y="66" width="12" height="26" rx="4" fill="#41436A"/><path d="M44 134q-6 90 4 210M232 120q10 90 0 180M70 100q-14 14-14 34" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`}`}</svg>`;
let KITS = [], kits = [];
const pics = {}, picture = s => pics[s] || (pics[s] = new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = s; }));
const made = PHOTOS.kits.length, real = (c) => PHOTOS.kits.filter(k => c === "all" || k.cat === c);
$("#tally").textContent = made ? `${made} photographed, ${COLLECTION_SIZE} on the rail` : `None photographed yet, ${COLLECTION_SIZE} waiting`;
function stock(cat) { // real shirts first, then zipped bags for the empty places
  KITS = real(cat); let n = Math.max(0, ...PHOTOS.kits.map(k => +k.no || 0));
  for (const [g, names] of Object.entries(EMPTY_BAGS)) for (let i = PHOTOS.kits.filter(k => k.cat === g).length; i < names.length; i++) { n++; if (cat === "all" || cat === g) KITS.push({ no: String(n).padStart(3, "0"), cat: g, team: names[i].name, logo: names[i].logo }); }
  const label = g => (GROUPS.find(x => x[0] === g) || [])[1] || "";
  $("#kits").innerHTML = KITS.map((k, i) => { const src = k.shots?.[0].src, name = [k.team, k.season].filter(Boolean).join(" "); return `<li class="kit${src ? " has" : ""}${SHIRTS[k.team] ? " shirt" : ""}"><button type="button" data-i="${i}" aria-label="${esc(src ? "Kit number " + k.no + ", " + name : (k.team || label(k.cat)) + ", photo coming")}"><span class="bag">${SHIRTS[k.team] ? `<img class="shirt2d" src="${esc(SHIRTS[k.team].front)}" alt="" loading="lazy" draggable="false">` : ""}${bagArt(false, src)}${src ? `<img src="${esc(src)}" alt="" loading="lazy" draggable="false">` : ""}${!src && k.logo ? `<img class="crest" src="${esc(k.logo)}" alt="" draggable="false">` : ""}${src ? `<span class="ticket">${esc(k.team || "No. " + k.no)}<small>${esc("No. " + k.no + (k.season ? " · " + k.season : ""))}</small></span>` : ""}</span></span></button></li>`; }).join("")
    + `<li class="kit last"><button type="button" data-i="-1" aria-label="An empty hanger for one more kit"><span class="bag">${bagArt(true)}<span class="ticket">One more<small>There’s always one</small></span></span></button></li>`;
  kits = $$(".kit"); $("#track").scrollLeft = 0; $$("#cats button").forEach(b => b.setAttribute("aria-pressed", b.dataset.c === cat));
}
$("#cats").innerHTML = GROUPS.map(([id, n]) => `<button type="button" data-c="${id}">${n}</button>`).join("");
$("#cats").addEventListener("click", e => { const b = e.target.closest("button"); if (b) stock(b.dataset.c); });
stock("all");
const track = $("#track");
$("#prev").onclick = () => track.scrollBy({ left: -innerWidth * .6, behavior: calm ? "auto" : "smooth" });
$("#next").onclick = () => track.scrollBy({ left: innerWidth * .6, behavior: calm ? "auto" : "smooth" });
let drag = null, moved = 0;
track.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && e.button === 0) { drag = { x: e.clientX, l: track.scrollLeft }; moved = 0; } });
addEventListener("pointermove", e => { if (!drag) return; const d = e.clientX - drag.x; moved = Math.max(moved, Math.abs(d)); if (moved > 5) { track.classList.add("drag"); track.scrollLeft = drag.l - d; } });
addEventListener("pointerup", () => { drag = null; track.classList.remove("drag"); });
const shotsNeeded = ["Front", "Back", "Crest", "Collar", "Fabric"], pop = $("#kitPop");
$("#kits").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; if (moved > 5 && e.detail) { moved = 0; return; }
  const k = KITS[b.dataset.i], x = `<button class="x" type="button" data-close aria-label="Close">${use("close")}</button>`;
  pop.innerHTML = !k ? `${x}<h2 id="popT">Told you</h2><p>This hanger is empty on purpose. It has been empty after every single “last one” so far.</p>`
    : k.shots ? `${x}<h2 id="popT">${esc(k.team)}</h2><p>${esc([k.season, k.version].filter(Boolean).join(", "))}${k.note ? "<br>" + esc(k.note) : ""}</p><ul class="shots">${k.shots.map(d => `<li class="full"><figure><img src="${esc(d.src)}" alt="${esc(k.team)} shirt, ${esc(d.label)}"><figcaption>${esc(d.label)}</figcaption></figure></li>`).join("")}</ul>`
    : `${x}<h2 id="popT">Kit No. ${esc(k.no)}</h2><p>Still zipped. This one goes up when I have photographed it myself, so there are no borrowed pictures and no guesses about what’s inside. These are the shots it’s waiting for:</p><ul class="shots">${shotsNeeded.map(s => `<li>${s}</li>`).join("")}</ul>`;
  pop.showModal();
});
if (!calm) { // hangers swing with the speed of the rail
  let last = 0, run = false;
  const tick = () => { const s = track.scrollLeft - last; last = track.scrollLeft; let live = false; kits.forEach((k, i) => { k.v = ((k.v || 0) - s * (.012 + i % 3 * .004) - (k.a || 0) * .05) * .93; k.a = Math.max(-16, Math.min(16, (k.a || 0) + k.v)); if (Math.abs(k.a) + Math.abs(k.v) > .02) live = true; k.style.transform = `rotate(${k.a.toFixed(2)}deg)`; }); if (live || Math.abs(s) > .5) requestAnimationFrame(tick); else run = false; };
  const wake = () => { if (!run) { run = true; requestAnimationFrame(tick); } };
  track.addEventListener("scroll", wake, { passive: true });
  track.addEventListener("pointerover", e => { const k = e.target.closest(".kit"); if (k && e.pointerType === "mouse" && !k.contains(e.relatedTarget)) { k.v = (k.v || 0) + .9; wake(); } });
}

/* LED */
$("#ledBtn").onclick = e => { const off = $(".led").classList.toggle("off"); e.target.textContent = off ? "Play" : "Pause"; e.target.setAttribute("aria-pressed", off); };


/* VAR */
const screen_ = $("#screen"), say = $("#say"), sub = $("#sub"); let checks = 0;
const calls = [["Kit given", "Clear and obvious need for another shirt."], ["Kit given", "Different season, different collar. Not a duplicate."], ["Kit given", "Wallet was offside. Wallet does not count."], ["Kit given", "The rail had room if you push."], ["Kit given", "Advantage played: it was the last one in your size."]];
$("#var").addEventListener("click", async e => {
  const b = e.currentTarget; if (b.disabled) return; b.disabled = true; screen_.className = "screen busy"; const wait = ms => new Promise(r => setTimeout(r, calm ? ms / 2 : ms));
  say.textContent = "Checking"; for (const t of ["Measuring wardrobe space", "Asking the bank balance. No response.", "Drawing lines on a hanger"]) { sub.textContent = t; await wait(850); }
  const [a, c] = calls[checks++ % calls.length]; screen_.className = "screen given"; say.textContent = a; sub.textContent = c; b.textContent = "Appeal the decision"; b.disabled = false; b.focus({ preventScroll: true });
});

/* photo slots */
const frame = (src, cap, hint, rot) => `<div class="frame" style="transform:rotate(${rot}deg)">${src ? `<img src="${esc(src)}" alt="${esc(cap)}" loading="lazy">` : `<div>${hint}</div>`}<p>${esc(cap)}</p></div>`;
const wall = (id, list, empty) => { const tilt = [-4, 3, -2, 4]; $(id).innerHTML = [...list, ...empty.slice(list.length).map(c => ({ caption: c }))].map((p, i) => `<li>${frame(p.src, p.caption, "Photo goes here", tilt[i % 4])}</li>`).join(""); };
wall("#snaps", PHOTOS.matchday, ["the TV, mid-match", "the snacks, untouched since kick-off", "the face at full time"]);
wall("#wear", PHOTOS.wearing, ["the matchday one", "the never-washed one", "the one I shouldn’t have bought"]);
$("#pola").innerHTML = frame(PHOTOS.portrait, PHOTOS.portrait ? "Me" : "probably watching a match", "My photo goes here", 0);
$$("[data-logo]").forEach(s => { const src = s.dataset.logo ? PHOTOS.logoFull : PHOTOS.logo; if (!src) return; s.innerHTML = `<img src="${esc(src)}" alt="Me">`; s.closest("a").classList.add("logo"); });
$("#siteLink").href = LINKS.website; $("#fplLink").href = LINKS.fpl;

/* divided */
const dv = $("#div"), verdict = $("#verdict"); let said = "";
const lines = [[22, "Fully Argentina. The Brazil uncle has left the group chat."], [44, "Leaning Argentina. The flag on the roof gives it away."], [56, "Exactly in the middle. Suspicious, bhai."], [78, "Leaning Brazil. You still say “joga bonito” out loud."], [100, "Fully Brazil. The Argentina cousin is typing…"]];
const split = () => { $("#divided").style.setProperty("--x", dv.value + "%"); const t = lines.find(l => +dv.value <= l[0])[1]; if (t !== said) verdict.textContent = said = t; dv.setAttribute("aria-valuetext", t); };
dv.addEventListener("input", split); split();

/* care label tabs */
const syms = $("#syms"), tip = $("#tip");
syms.innerHTML = CARE.map((c, i) => `<button type="button" role="tab" id="t${i}" aria-controls="tip">${use(c.icon)}${c.name}</button>`).join("");
const pick = (i, f) => { $$("button", syms).forEach((b, k) => { b.setAttribute("aria-selected", k === i); b.tabIndex = k === i ? 0 : -1; if (k === i && f) b.focus(); }); tip.setAttribute("aria-labelledby", "t" + i); tip.innerHTML = `<h3>${esc(CARE[i].title)}</h3><p>${esc(CARE[i].text)}</p>`; };
syms.addEventListener("click", e => { const b = e.target.closest("button"); if (b) pick($$("button", syms).indexOf(b)); });
syms.addEventListener("keydown", e => { const i = $$("button", syms).indexOf(document.activeElement), n = CARE.length, k = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: n - 1 }[e.key]; if (k !== undefined) { e.preventDefault(); pick((k + n) % n, true); } });
pick(0);

/* links */
$("#links").innerHTML = [["Facebook", LINKS.facebook, "Photos, matchday reactions and the long arguments", "Coming soon"], ["Instagram", LINKS.instagram, "Close-ups, collars and Zoom In rounds", "Coming soon"], ["YouTube", LINKS.youtube, "Rail tours and match talk", "Coming soon"]]
  .map(([n, u, t, s]) => `<li>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener"><b>${n}</b><span>${t}<span class="sr"> (opens in a new tab)</span></span></a>` : `<div><b>${n}</b><span>${t}</span><em>${s}</em></div>`}</li>`).join("");
if (LINKS.email) $("#mail").innerHTML = `<a href="mailto:${esc(LINKS.email)}">${esc(LINKS.email)}</a>`;

/* kit lab */
const COLS = [["Ink", "#1B1B30"], ["White", "#FFFFFF"], ["Coral", "#F4446B"], ["Indigo", "#41436A"], ["Yellow", "#FFD43A"], ["Green", "#12834A"], ["Sky", "#7CC4F0"], ["Orange", "#FF6A13"]], labels = { geo: "Geometry", band: "Tricolour band" };
const look2 = { p: "sash", a: "#1B1B30", b: "#FFD43A", t: "#FFD43A", name: "Adda FC", num: "12" }, form = $("#labForm"); let lab = null;
$("#pats").innerHTML = Shirt.patterns.map(p => `<button type="button" data-p="${p}" aria-label="${labels[p] || p[0].toUpperCase() + p.slice(1)}"><canvas width="110" height="123"></canvas></button>`).join("");
$$(".sw").forEach(s => s.innerHTML = COLS.map(([n, c]) => `<button type="button" data-c="${c}" style="background:${c}" aria-label="${n}"></button>`).join(""));
function dress() { $$("#pats button").forEach(b => { b.setAttribute("aria-pressed", b.dataset.p === look2.p); Shirt.draw($("canvas", b), { ...look2, p: b.dataset.p, name: "", num: "" }); }); $$(".sw").forEach(s => $$("button", s).forEach(b => b.setAttribute("aria-pressed", b.dataset.c === look2[s.dataset.k]))); lab?.set({ ...look2 }); }
form.addEventListener("submit", e => e.preventDefault());
form.addEventListener("click", e => { const b = e.target.closest("[data-p],[data-c]"); if (!b) return; if (b.dataset.p) look2.p = b.dataset.p; else look2[b.parentNode.dataset.k] = b.dataset.c; dress(); });
$("#nm").oninput = e => { look2.name = e.target.value; lab?.set({ ...look2 }); }; $("#no").oninput = e => { e.target.value = e.target.value.replace(/[^0-9+]/g, ""); look2.num = e.target.value; lab?.set({ ...look2 }); };
const names = ["Last one", "Ultras", "Sofa XI", "Offside", "Tea break", "No refund", "Pagol FC", "Bench"], any = a => a[Math.random() * a.length | 0];
$("#shuffle").onclick = () => { const c = COLS.map(x => x[1]).sort(() => Math.random() - .5); Object.assign(look2, { p: any(Shirt.patterns.filter(p => p !== "plain" && p !== look2.p)), a: c[0], b: c[1], t: c[2], name: any(names), num: String(1 + Math.random() * 98 | 0) }); $("#nm").value = look2.name; $("#no").value = look2.num; dress(); };
async function poster(design, title, foot) {
  const c = document.createElement("canvas"); c.width = 1080; c.height = 1350; const x = c.getContext("2d"), s = document.createElement("canvas"); s.width = 860; s.height = 963; Shirt.draw(s, design);
  const pink = design.a === "#F4446B"; x.fillStyle = pink ? "#2B2C4F" : "#F4446B"; x.fillRect(0, 0, 1080, 1350); x.fillStyle = pink ? "#fff" : "#1B1B30"; x.textAlign = "center"; x.font = '900 190px "Big Shoulders",Impact'; x.fillText(title, 540, 190, 1000);
  x.shadowColor = "rgba(27,27,48,.4)"; x.shadowBlur = 50; x.shadowOffsetY = 26; x.drawImage(s, 110, 215); x.shadowColor = "transparent"; x.fillStyle = "#41436A"; x.fillRect(0, 1190, 1080, 160);
  const im = $(".tag img"); let u; const words = () => { x.fillStyle = "#fff"; x.textAlign = "right"; x.font = "600 34px Onest,sans-serif"; x.fillText(foot, 1020, 1282); };
  words(); const bare = c.toDataURL("image/png"); try { await im.decode(); x.drawImage(im, 60, 1212, 196, 116); u = c.toDataURL("image/png"); } catch { u = bare; } // opened from disk, browsers refuse logos on canvases
  $("#picImg").src = u; $("#picDl").href = u; $("#picPop").showModal();
}
$("#save").onclick = () => poster(look2, "NEW KIT DROP", "Designed in the Kit Lab. Not a real kit.");
window.OMK = { $, $$, calm, esc, use, poster };

/* cloth, once the font is ready so the number prints correctly */
const heroLooks = [{ p: "plain", a: "#FFFFFF", b: "#F4446B", t: "#F4446B", ink: "#41436A", name: "One more", num: "150+" }, { p: "geo", a: "#FF6A13", b: "#FFC27A", t: "#1B1B30", name: "Last one", num: "99" }, { p: "hoops", a: "#FFFFFF", b: "#12834A", t: "#12834A", name: "Adda", num: "12" }, { p: "halves", a: "#FFD43A", b: "#1B1B30", t: "#FFFFFF", name: "Pagol", num: "9" }];
let hero, turn = 0;
Promise.race([document.fonts.load('900 40px "Big Shoulders"'), new Promise(r => setTimeout(r, 2500))]).finally(() => {
  hero = new Shirt.Cloth($("#heroShirt"), $("#heroHang .wire"), heroLooks[0], { still: calm });
  document.documentElement.classList.add("ready");
  new IntersectionObserver(([e], o) => { if (!e.isIntersecting) return; o.disconnect(); lab = new Shirt.Cloth($("#labShirt"), $(".lab .wire"), { ...look2 }, { still: calm }); }, { rootMargin: "600px" }).observe($("#labShirt"));
  $("#heroShirt").addEventListener("click", () => hero.set(heroLooks[++turn % heroLooks.length]));
  let y = scrollY; addEventListener("scroll", () => { hero.kick((scrollY - y) * .00005); lab?.kick((scrollY - y) * .00005); y = scrollY; }, { passive: true });
  dress(); document.dispatchEvent(new Event("omk:font"));
});
dress();

/* section nav */
const nav = $$(".nav a,.dock a"), spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) nav.forEach(a => a.setAttribute("aria-current", a.hash === "#" + e.target.id || (a.hash === "#dare" && e.target.id === "united"))); }), { rootMargin: "-45% 0px -50%" });
$$("main>section").forEach(s => spy.observe(s));
/* phones: header steps aside while reading, bottom bar follows along */
{ let y = 0; addEventListener("scroll", () => { const n = scrollY; if (Math.abs(n - y) > 8) { $(".head").classList.toggle("away", n > y && n > 200); y = n; } }, { passive: true });
  const field = "input:not([type=range]),textarea"; document.addEventListener("focusin", e => e.target.matches(field) && $(".dock").classList.add("away")); document.addEventListener("focusout", () => $(".dock").classList.remove("away")); }

/* motion: only adds to a page that already reads fine without it */
if (window.gsap && window.ScrollTrigger && !calm) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.from(".hero h1 b", { yPercent: 70, rotate: i => [-6, 4, -5][i], duration: .8, stagger: .08, ease: "back.out(1.6)" });
  gsap.from(".hero .hang", { yPercent: -45, duration: 1, ease: "bounce.out" });
  gsap.to(".hero h1 b", { x: i => [-90, 0, 90][i], ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: .5 } });
  gsap.from(".swing", { rotation: -14, duration: 1.8, ease: "elastic.out(1,.35)", scrollTrigger: { trigger: ".swing", start: "top 85%" } });
  gsap.from(".talk li", { scale: .6, opacity: 0, transformOrigin: "0 100%", stagger: .28, duration: .5, ease: "back.out(2)", scrollTrigger: { trigger: ".talk", start: "top 75%" } });
  gsap.from(".label", { yPercent: 14, rotation: 2.5, ease: "none", scrollTrigger: { trigger: ".care", start: "top 95%", end: "top 25%", scrub: .6 } });
  gsap.from("#snaps li", { y: 120, rotation: i => [-25, 14, 28][i % 3], opacity: 0, stagger: .12, duration: .7, ease: "back.out(1.4)", scrollTrigger: { trigger: "#snaps", start: "top 88%" } });
}
if (matchMedia("(hover:hover)").matches && !calm) $$(".round,.tag").forEach(b => { b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .22}px ${(e.clientY - r.top - r.height / 2) * .22}px`; }); b.addEventListener("pointerleave", () => b.style.translate = ""); });
})();
