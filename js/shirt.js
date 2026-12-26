/* Draws an unbranded shirt on a 2D canvas, and hangs it as live cloth in WebGL. No libraries. */
const Shirt = (() => {
  const RATIO = 1.12;
  function outline(c, w, h) {
    const p = (x, y) => [x * w, y * h];
    c.beginPath();
    c.moveTo(...p(.385, .055)); c.quadraticCurveTo(...p(.5, .105), ...p(.615, .055));
    c.quadraticCurveTo(...p(.72, .075), ...p(.80, .115)); c.quadraticCurveTo(...p(.87, .16), ...p(.985, .375));
    c.lineTo(...p(.845, .445)); c.lineTo(...p(.782, .33));
    c.quadraticCurveTo(...p(.775, .65), ...p(.795, .965)); c.quadraticCurveTo(...p(.5, .992), ...p(.205, .965));
    c.quadraticCurveTo(...p(.225, .65), ...p(.218, .33)); c.lineTo(...p(.155, .445)); c.lineTo(...p(.015, .375));
    c.quadraticCurveTo(...p(.13, .16), ...p(.20, .115)); c.quadraticCurveTo(...p(.28, .075), ...p(.385, .055)); c.closePath();
  }
  const lum = h => { const n = parseInt(h.slice(1), 16); return (.3 * (n >> 16) + .59 * (n >> 8 & 255) + .11 * (n & 255)) / 255; };
  const mix = (a, b, t) => { const f = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), x = f(a), y = f(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t))})`; };
  const patterns = {
    plain() {},
    sleeves(c, w, h, d) { c.fillStyle = d.b; c.beginPath(); for (const s of [0, 1]) { const X = x => (s ? 1 - x : x) * w; c.moveTo(X(0), 0); c.lineTo(X(.215), 0); c.lineTo(X(.245), h * .2); c.lineTo(X(.216), h * .335); c.lineTo(X(.15), h * .46); c.lineTo(X(0), h * .46); } c.fill(); },
    stripes(c, w, h, d) { c.fillStyle = d.b; for (let i = 0; i < 7; i++) c.fillRect(w * (.04 + i * .1428) , 0, w * .0714, h); },
    hoops(c, w, h, d) { c.fillStyle = d.b; for (let i = 0; i < 6; i++) c.fillRect(0, h * (.17 + i * .15), w, h * .075); },
    sash(c, w, h, d) { c.fillStyle = d.b; c.beginPath(); c.moveTo(w * .60, 0); c.lineTo(w * .86, 0); c.lineTo(w * .36, h); c.lineTo(w * .10, h); c.fill(); },
    halves(c, w, h, d) { c.fillStyle = d.b; c.fillRect(w / 2, 0, w / 2, h); c.fillStyle = mix(d.a, d.b, .45); for (let i = 0; i < 9; i++) { c.fillRect(w * (.03 + i * .055), 0, w * .006, h); } c.fillStyle = mix(d.b, d.a, .6); for (let i = 0; i < 9; i++) c.fillRect(w * (.53 + i * .055), 0, w * .006, h); },
    checks(c, w, h, d) { c.fillStyle = d.b; const s = w / 8; for (let y = 0; y < 10; y++) for (let x = 0; x < 8; x++) if ((x + y) % 2) c.fillRect(x * s, y * s, s + .5, s + .5); },
    chevrons(c, w, h, d) { c.strokeStyle = d.b; c.lineWidth = h * .028; c.lineJoin = "miter"; for (let y = -1; y < 14; y++) { c.beginPath(); for (let i = 0; i <= 12; i++) c.lineTo(w * i / 12, h * (y * .085 + (i % 2 ? .05 : 0))); c.stroke(); } },
    band(c, w, h) { [["#141414", 0], ["#D81E2C", .055], ["#F2B51D", .11]].forEach(([k, o]) => { c.strokeStyle = k; c.lineWidth = h * .05; c.beginPath(); c.moveTo(0, h * (.30 + o)); c.lineTo(w * .36, h * (.36 + o)); c.lineTo(w * .52, h * (.30 + o)); c.lineTo(w * .68, h * (.26 + o)); c.lineTo(w, h * (.34 + o)); c.stroke(); }); },
    geo(c, w, h, d) { const s = w / 9; let k = 7; const r = () => (k = k * 16807 % 2147483647) / 2147483647; for (let y = -1; y < 12; y++) for (let x = -1; x < 10; x++) { const X = x * s + (y % 2) * s / 2, Y = y * s * .95; for (const f of [0, 1]) { c.fillStyle = mix(d.a, d.b, [0, .22, .5, .85][r() * 4 | 0]); c.beginPath(); if (f) { c.moveTo(X, Y); c.lineTo(X + s, Y); c.lineTo(X + s / 2, Y + s); } else { c.moveTo(X + s, Y); c.lineTo(X + s * 1.5, Y + s); c.lineTo(X + s / 2, Y + s); } c.fill(); } } }
  };
  function draw(cv, d) {
    const w = cv.width, h = cv.height, c = cv.getContext("2d");
    c.clearRect(0, 0, w, h); c.save(); outline(c, w, h); c.clip();
    if (d.img) { // a real photo: fit it into the shirt shape, keeping its own colours, trims and print
      const iw = d.img.naturalWidth || d.img.width, ih = d.img.naturalHeight || d.img.height, k = Math.min(w / iw, h / ih) * .98;
      c.drawImage(d.img, (w - iw * k) / 2, (h - ih * k) / 2, iw * k, ih * k); c.restore(); return;
    }
    c.fillStyle = d.a; c.fillRect(0, 0, w, h); (patterns[d.p] || patterns.plain)(c, w, h, d);
    // trims, seams
    c.lineJoin = "round";
    c.strokeStyle = d.t; c.lineWidth = w * .045; for (const s of [1, -1]) { const X = x => (s > 0 ? x : 1 - x) * w; c.beginPath(); c.moveTo(X(.985), h * .375); c.lineTo(X(.845), h * .445); c.stroke(); }
    c.lineWidth = w * .05; c.beginPath(); c.moveTo(.385 * w, .055 * h); c.quadraticCurveTo(.5 * w, .105 * h, .615 * w, .055 * h); c.stroke();
    c.strokeStyle = "rgba(0,0,0,.16)"; c.lineWidth = w * .004; for (const s of [1, -1]) { const X = x => (s > 0 ? x : 1 - x) * w; c.beginPath(); c.moveTo(X(.79), h * .112); c.quadraticCurveTo(X(.755), h * .2, X(.784), h * .335); c.stroke(); }
    c.setLineDash([w * .008, w * .006]); c.beginPath(); c.moveTo(.2 * w, .945 * h); c.quadraticCurveTo(.5 * w, .972 * h, .8 * w, .945 * h); c.stroke(); c.setLineDash([]);
    if (d.name || d.num) {
      const light = d.ink ? lum(d.ink) > .5 : (lum(d.a) + (d.p === "plain" ? lum(d.a) : lum(d.b))) / 2 < .55, ink = d.ink || (light ? "#FFFFFF" : "#1B1B30"), edge = light ? "#1B1B30" : "#FFFFFF";
      c.textAlign = "center"; c.textBaseline = "alphabetic"; c.lineJoin = "round";
      const put = (t, y, size, max) => { c.font = `900 ${size}px "Big Shoulders",Impact,sans-serif`; const m = c.measureText(t).width; if (m > max) { size *= max / m; c.font = `900 ${size}px "Big Shoulders",Impact,sans-serif`; } if (d.p !== "plain") { c.strokeStyle = edge; c.lineWidth = size * .11; c.strokeText(t, w / 2, y); } c.fillStyle = ink; c.fillText(t, w / 2, y); };
      if (d.name) put(d.name.toUpperCase(), h * .27, h * .095, w * .44);
      if (d.num) put(String(d.num), h * .66, h * .41, w * .48);
    }
    c.restore();
  }

  /* ---------- Cloth ---------- */
  const NX = 34, NY = 40, WORLD = 1.5, OX = .25, OY = .19;
  class Cloth {
    constructor(canvas, hanger, design, { still = false } = {}) {
      Object.assign(this, { cv: canvas, hanger, still, ang: 0, av: 0, t: 0, ptr: null, on: false });
      this.tex = document.createElement("canvas"); this.tex.width = 1024; this.tex.height = 1024 * RATIO | 0;
      this.gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true });
      this.design = design; draw(this.tex, design);
      if (!this.gl) { this.flat(); return; }
      this.mesh(); this.program(); this.upload(); this.size();
      for (let i = 0; i < 160; i++) this.step(1 / 60, true);
      this.render();
      new ResizeObserver(() => { this.size(); this.render(); }).observe(canvas);
      canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); this.on = false; });
      if (still) return;
      const move = e => { const r = canvas.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * WORLD, y = (e.clientY - r.top) / r.height * WORLD; this.ptr = { x, y, vx: this.ptr ? x - this.ptr.x : 0, vy: this.ptr ? y - this.ptr.y : 0, hot: 1 }; };
      canvas.addEventListener("pointermove", move, { passive: true }); canvas.addEventListener("pointerdown", e => { move(e); this.punch(); });
      canvas.addEventListener("pointerleave", () => this.ptr = null);
      const go = () => { const want = this.seen && !document.hidden; if (want && !this.on) { this.on = true; this.last = performance.now(); requestAnimationFrame(this.loop); } else if (!want) this.on = false; };
      new IntersectionObserver(([e]) => { this.seen = e.isIntersecting; go(); }).observe(canvas); document.addEventListener("visibilitychange", go);
    }
    flat() { const c = this.cv.getContext("2d"), n = this.cv.width = this.cv.height = 1024; c.clearRect(0, 0, n, n); c.drawImage(this.tex, n * OX / WORLD, n * OY / WORLD, n / WORLD, n * RATIO / WORLD); }
    set(d) { this.design = d; draw(this.tex, d); if (!this.gl) return this.flat(); this.upload(); this.still ? this.render() : this.punch(); }
    punch() { if (!this.p) return; const q = this.ptr || { x: .75, y: .85 }; for (let i = 0; i < this.n; i++) { const k = i * 3, f = Math.exp(-((this.p[k] - q.x) ** 2 + (this.p[k + 1] - q.y) ** 2) * 22); this._px[k + 2] += f * .055; } this.av += .012 * (Math.random() > .5 ? 1 : -1); }
    kick(v) { this.av += Math.max(-.012, Math.min(.012, v)); }
    mesh() {
      const n = this.n = NX * NY, probe = document.createElement("canvas"); probe.width = 200; probe.height = 224; const pc = probe.getContext("2d");
      this.p = new Float32Array(n * 3); this.o = new Float32Array(n * 3); this.nrm = new Float32Array(n * 3); const uv = new Float32Array(n * 2); this.pin = [];
      const live = new Uint8Array(n), id = (x, y) => y * NX + x; outline(pc, 200, 224); pc.lineWidth = 15;
      for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) {
        const i = id(x, y), u = x / (NX - 1), v = y / (NY - 1); uv[i * 2] = u; uv[i * 2 + 1] = v;
        this.p.set([OX + u, OY + v * RATIO, Math.sin(u * 19) * .012], i * 3); live[i] = pc.isPointInPath(u * 200, v * 224) || pc.isPointInStroke(u * 200, v * 224);
      }
      this.o.set(this.p); this.live = live;
      for (let x = 0; x < NX; x++) { const u = x / (NX - 1), a = Math.abs(u - .5); if (a < .1 || a > .29) continue; const v = .055 + (a - .1) * .27; const y = Math.round(v * (NY - 1)); for (let k = 0; k <= y; k++) if (live[id(x, k)]) this.pin.push([id(x, k), OX + u, OY + k / (NY - 1) * RATIO]); }
      const C = [], add = (a, b, s) => { if (!live[a] || !live[b]) return; const d = Math.hypot(this.p[a * 3] - this.p[b * 3], this.p[a * 3 + 1] - this.p[b * 3 + 1]); C.push(a, b, d, s); };
      for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { const i = id(x, y); if (x + 1 < NX) add(i, id(x + 1, y), 1); if (y + 1 < NY) add(i, id(x, y + 1), 1); if (x + 1 < NX && y + 1 < NY) { add(i, id(x + 1, y + 1), .6); add(id(x + 1, y), id(x, y + 1), .6); } if (x + 3 < NX) add(i, id(x + 3, y), .25); if (y + 3 < NY) add(i, id(x, y + 3), .18); }
      this.C = new Float32Array(C); const T = [];
      for (let y = 0; y < NY - 1; y++) for (let x = 0; x < NX - 1; x++) { const q = [id(x, y), id(x + 1, y), id(x, y + 1), id(x + 1, y + 1)]; if (q.every(i => live[i])) T.push(q[0], q[2], q[1], q[1], q[2], q[3]); }
      this.T = new Uint16Array(T); this.uv = uv;
    }
    step(dt, quiet) {
      const { p, o, C, live, n } = this, g = 1.5 * dt * dt; this.t += dt;
      this.av += -this.ang * .012; this.av *= .975; this.ang += this.av;
      const q = this.ptr, t = this.t;
      for (let i = 0; i < n; i++) {
        if (!live[i]) continue; const k = i * 3, x = p[k], y = p[k + 1], z = p[k + 2];
        let ax = 0, ay = g, az = quiet ? 0 : (Math.sin(t * 1.1 + x * 5 + y * 2.2) + Math.sin(t * 2.3 - x * 7)) * .00004 * (y - OY);
        if (q) { const dx = x - q.x, dy = y - q.y, f = Math.exp(-(dx * dx + dy * dy) * 55); const m = Math.min(.05, Math.hypot(q.vx, q.vy)); az -= f * (.0009 + m * .03); ax += f * q.vx * .07; ay += f * q.vy * .035; }
        o[k] = x; o[k + 1] = y; o[k + 2] = z; const D = .982;
        p[k] = x + (x - this._px[k]) * D + ax; p[k + 1] = y + (y - this._px[k + 1]) * D + ay; p[k + 2] = z + (z - this._px[k + 2]) * D + az - z * .0012;
      }
      if (q) { q.vx *= .8; q.vy *= .8; }
      this._px.set(o);
      const s = Math.sin(this.ang), c = Math.cos(this.ang), hx = .75, hy = .03;
      for (let r = 0; r < 7; r++) {
        for (let i = 0; i < C.length; i += 4) { const a = C[i] * 3, b = C[i + 1] * 3, x = p[b] - p[a], y = p[b + 1] - p[a + 1], z = p[b + 2] - p[a + 2], l = Math.sqrt(x * x + y * y + z * z) || 1e-6, f = (l - C[i + 2]) / l * .5 * C[i + 3]; p[a] += x * f; p[a + 1] += y * f; p[a + 2] += z * f; p[b] -= x * f; p[b + 1] -= y * f; p[b + 2] -= z * f; }
        for (const [i, x, y] of this.pin) { const k = i * 3, X = x - hx, Y = y - hy; p[k] = hx + X * c - Y * s; p[k + 1] = hy + X * s + Y * c; p[k + 2] = Math.sin(x * 26) * .004; }
      }
    }
    get _px() { return this.__p || (this.__p = new Float32Array(this.p)); }
    program() {
      const g = this.gl, sh = (t, s) => { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); return o; }, P = this.P = g.createProgram();
      g.attachShader(P, sh(g.VERTEX_SHADER, `attribute vec3 p,n;attribute vec2 u;varying vec2 v;varying vec3 N;void main(){v=u;N=n;float k=1./(1.-p.z*.35);vec2 q=(p.xy/${WORLD.toFixed(1)}*2.-1.)*k;gl_Position=vec4(q.x,-q.y,-p.z,1.);}`));
      g.attachShader(P, sh(g.FRAGMENT_SHADER, `precision mediump float;varying vec2 v;varying vec3 N;uniform sampler2D s;void main(){vec4 c=texture2D(s,v);if(c.a<.02)discard;vec3 n=normalize(N);if(n.z<0.)n=-n;float d=dot(n,normalize(vec3(-.55,-.5,.75)));float fold=1.-abs(n.z);float sh=(.36+.74*max(d,0.))*(1.-.42*fold*fold);float knit=.965+.035*sin(v.x*900.)*sin(v.y*980.);float sp=pow(max(dot(n,normalize(vec3(-.3,-.3,1.))),0.),26.)*.09;gl_FragColor=vec4(min(c.rgb*sh*knit+sp*c.a,c.a),c.a);}`));
      g.linkProgram(P); g.useProgram(P); g.enable(g.DEPTH_TEST); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
      const buf = (name, data, size, usage) => { const b = g.createBuffer(), l = g.getAttribLocation(P, name); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, data, usage); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, size, g.FLOAT, false, 0, 0); return b; };
      buf("u", this.uv, 2, g.STATIC_DRAW); this.bp = buf("p", this.p, 3, g.DYNAMIC_DRAW); this.bn = buf("n", this.nrm, 3, g.DYNAMIC_DRAW);
      g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ELEMENT_ARRAY_BUFFER, this.T, g.STATIC_DRAW); this.tx = g.createTexture();
    }
    upload() { const g = this.gl; g.bindTexture(g.TEXTURE_2D, this.tx); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, this.tex); for (const k of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, k, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); }
    size() { const d = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.6 : 2), s = Math.round(this.cv.clientWidth * d) || 600; if (this.cv.width !== s) { this.cv.width = this.cv.height = s; } this.gl.viewport(0, 0, s, s); }
    render() {
      const { p, nrm, T, gl: g } = this; nrm.fill(0);
      for (let i = 0; i < T.length; i += 3) { const a = T[i] * 3, b = T[i + 1] * 3, c = T[i + 2] * 3, ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2], x = vy * uz - vz * uy, y = vz * ux - vx * uz, z = vx * uy - vy * ux; for (const k of [a, b, c]) { nrm[k] += x; nrm[k + 1] += y; nrm[k + 2] += z; } }
      g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
      g.bindBuffer(g.ARRAY_BUFFER, this.bp); g.bufferSubData(g.ARRAY_BUFFER, 0, p); g.bindBuffer(g.ARRAY_BUFFER, this.bn); g.bufferSubData(g.ARRAY_BUFFER, 0, nrm);
      g.drawElements(g.TRIANGLES, T.length, g.UNSIGNED_SHORT, 0);
      if (this.hanger) this.hanger.style.transform = `rotate(${this.ang}rad)`;
    }
    loop = now => { if (!this.on) return; let n = Math.min(3, Math.max(1, Math.round((now - this.last) / 16.7))); this.last = now; while (n--) this.step(1 / 60); this.render(); requestAnimationFrame(this.loop); };
  }
  return { draw, Cloth, RATIO, patterns: Object.keys(patterns) };
})();
