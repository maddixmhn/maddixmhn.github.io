/* Skyline: the GitHub history as a city. One building per day, height = contributions that day.
   Drawn on the page's single background canvas (scenes.js calls render) while #skyline is on screen. */
(function () {
  "use strict";
  const sec = document.getElementById("skyline");
  if (!sec) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s) => sec.querySelector(s);
  const DAY = 0.62, GAP = 11;
  let data = null, years = [], scene = null, shownYear = "", light = null;
  const clamp = (x) => Math.min(1, Math.max(0, x)), ease = (x) => x * x * (3 - 2 * x);

  function vh() { return window.innerHeight; }
  // Where the endless flight is, 0 to 1. Time drives it, not the scroll position.
  let clock = 0; const LOOP = 50; // seconds for one flight, then it starts again without a cut
  function progress() { return still ? 0.86 : (clock % LOOP) / LOOP; }
  // Which scene owns the canvas, and how far the hand-over fade is.
  function state() {
    const r = sec.getBoundingClientRect(), a = r.top / vh(), b = r.bottom / vh();
    const on = !!data && a < 0.5 && b > 0.45;
    return { on, fade: clamp(Math.min(Math.abs(a - 0.5), Math.abs(b - 0.45)) * 3.2) };
  }

  function build() {
    const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(46, 1, 0.1, 160);
    const total = years.reduce((n, y) => n + y.days.length, 0);
    const accent = new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#ffc62e");
    const uni = { uT: { value: 0 }, uP: { value: 0 }, uR: { value: 1 }, uC: { value: accent } };
    const geo = new THREE.BoxGeometry(1, 1, 1); geo.translate(0, 0.5, 0);
    const born = new Float32Array(total), heat = new Float32Array(total);
    const mat = new THREE.ShaderMaterial({
      uniforms: uni,
      vertexShader: `attribute float born; attribute float heat; uniform float uP; uniform float uR; varying vec3 vW; varying vec3 vN; varying float vH; varying float vTop; varying float vHeat; varying float vD; varying vec2 vId;
        void main(){ float g = smoothstep(born, born + 0.07, uP); g = max(g * g * (3.0 - 2.0 * g), uR);
          vec4 w = instanceMatrix * vec4(position, 1.0); vH = instanceMatrix[1][1]; w.y *= mix(0.02, 1.0, g);
          vW = w.xyz; vN = normal; vTop = position.y; vHeat = heat; vId = instanceMatrix[3].xz;
          vec4 v = modelViewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }`,
      fragmentShader: `uniform vec3 uC; uniform float uT; varying vec3 vW; varying vec3 vN; varying float vH; varying float vTop; varying float vHeat; varying float vD; varying vec2 vId;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 4375.5453); }
        void main(){
          float side = 1.0 - abs(vN.y); vec3 base = mix(vec3(0.030,0.034,0.046), vec3(0.055,0.060,0.078), vTop) * (vN.x > 0.5 ? 1.5 : vN.z > 0.5 ? 1.0 : 0.62);
          vec2 g = vec2(vN.x != 0.0 ? vW.z : vW.x, vW.y) * vec2(9.0, 6.5); vec2 c = floor(g + 0.001), f = fract(g);
          float win = step(0.22, f.x) * step(f.x, 0.78) * step(0.28, f.y) * step(f.y, 0.74);
          float r = h(mod(c, 97.0) + floor(vId * 4.0 + 0.5)), lit = step(1.0 - (0.22 + 0.6 * vHeat), r); lit *= 0.75 + 0.25 * sin(uT * 0.6 + r * 40.0);
          float far = smoothstep(9.0, 26.0, vD); float glow = mix(win * lit, (0.22 + 0.6 * vHeat) * 0.26, far) * side * step(0.3, vH);
          vec3 lamp = mix(uC, vec3(1.0, 0.95, 0.84), r * 0.55);
          vec3 col = base + lamp * glow * (0.55 + 0.75 * vHeat);
          col += uC * (1.0 - side) * step(0.5, vTop) * vHeat * 0.85;                      // roofs of busy days
          col += uC * side * smoothstep(0.93, 1.0, vTop) * vHeat * 0.9;                   // lit crown
          col += uC * 0.10 * exp(-vW.y * 1.3) * side;                                      // street light
          float fog = 1.0 - exp(-pow(vD * 0.026, 2.0)); gl_FragColor = vec4(mix(col, vec3(0.022,0.024,0.036) + uC * 0.105, fog), 1.0); }`
    });
    const mesh = new THREE.InstancedMesh(geo, mat, total), m = new THREE.Matrix4(); mesh.frustumCulled = false;
    let k = 0;
    years.forEach((y, yi) => {
      const first = new Date(Date.UTC(+y.name, 0, 1)).getUTCDay(), from = 0.17 + yi / years.length * 0.28;
      y.z = -yi * GAP; y.first = first;
      y.days.forEach((n, i) => {
        const w = Math.floor((i + first) / 7), d = (i + first) % 7, t = n ? 0.34 + Math.sqrt(n) * 0.5 : 0.05;
        const x = (w - 26) * DAY, z = y.z + (d - 3) * DAY, s = n ? 0.5 : 0.54;
        m.makeScale(s, t, s).setPosition(x, 0, z); mesh.setMatrixAt(k, m);
        heat[k] = Math.min(1, Math.sqrt(n / 60)); born[k] = (yi === years.length - 1 ? 0.42 + w / 53 * 0.24 : from + w / 53 * 0.04); k++;
      });
    });
    geo.setAttribute("born", new THREE.InstancedBufferAttribute(born, 1)); geo.setAttribute("heat", new THREE.InstancedBufferAttribute(heat, 1));
    S.add(mesh);
    const zMid = -(years.length - 1) * GAP / 2;
    // wet ground: faint grid and the accent colour bleeding from the streets
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), new THREE.ShaderMaterial({
      uniforms: { uC: uni.uC },
      vertexShader: "varying vec3 w; varying float d; void main(){ vec4 p = modelMatrix * vec4(position,1.0); w = p.xyz; vec4 v = viewMatrix * p; d = -v.z; gl_Position = projectionMatrix * v; }",
      fragmentShader: `uniform vec3 uC; varying vec3 w; varying float d; void main(){ vec2 g = abs(fract(w.xz / 1.24) - 0.5); float l = smoothstep(0.485, 0.5, max(g.x, g.y)) * (1.0 - smoothstep(8.0, 30.0, d));
        float road = exp(-pow((mod(w.z + ${(GAP / 2).toFixed(1)}, ${GAP.toFixed(1)}) - ${(GAP / 2).toFixed(1)}) * 0.32, 2.0)) * exp(-pow(w.x * 0.045, 2.0));
        vec3 c = vec3(0.012,0.013,0.020) + uC * (l * 0.10 + road * 0.075); float fog = 1.0 - exp(-pow(d * 0.026, 2.0)); gl_FragColor = vec4(mix(c, vec3(0.022,0.024,0.036) + uC * 0.105, fog), 1.0); }`
    }));
    ground.rotation.x = -Math.PI / 2; ground.position.z = zMid; S.add(ground);
    // night sky with a warm horizon
    S.add(new THREE.Mesh(new THREE.SphereGeometry(120, 32, 20), new THREE.ShaderMaterial({
      uniforms: { uC: uni.uC }, side: THREE.BackSide, depthWrite: false,
      vertexShader: "varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
      fragmentShader: "uniform vec3 uC; varying vec3 p; void main(){ float y = max(p.y, 0.0); vec3 c = mix(vec3(0.022,0.024,0.036) + uC * 0.105, vec3(0.006,0.008,0.018), pow(smoothstep(-0.02, 0.42, y), 0.55));  vec2 g = vec2(atan(p.x, p.z) * 90.0, p.y * 110.0); vec2 i = floor(g); float s = fract(sin(dot(i, vec2(12.98, 78.23))) * 43758.5); c += vec3(0.8) * step(0.994, s) * smoothstep(0.28, 0.0, length(fract(g) - 0.5)) * smoothstep(0.06, 0.3, y); gl_FragColor = vec4(c, 1.0); }"
    })));
    // cars of light between the districts
    const cars = [], cg = new THREE.BoxGeometry(1.5, 0.03, 0.03);
    for (let i = 0; i < 26; i++) { const c = new THREE.Mesh(cg, new THREE.MeshBasicMaterial({ color: i % 2 ? 0xfff1cf : accent })); c.userData = { v: (i % 2 ? 1 : -1) * (2.2 + (i * 7 % 5) * 0.5), o: i * 13.7 }; c.position.set(0, 0.07, -(i % years.length) * GAP + GAP / 2 + (i % 2 ? 0.35 : -0.35)); S.add(c); cars.push(c); }
    // beam over the busiest day
    const last = years[years.length - 1], bi = last.days.indexOf(Math.max(...last.days)), bw = Math.floor((bi + last.first) / 7), bd = (bi + last.first) % 7;
    const peak = new THREE.Vector3((bw - 26) * DAY, 0.34 + Math.sqrt(last.days[bi]) * 0.5, last.z + (bd - 3) * DAY);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.2, 40, 24, 1, true).translate(0, 20, 0), new THREE.ShaderMaterial({ uniforms: { uC: uni.uC, uA: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, vertexShader: "varying float y; varying float e; void main(){ y = position.y / 40.0; vec3 n = normalize(normalMatrix * normal); e = abs(n.z); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }", fragmentShader: "uniform vec3 uC; uniform float uA; varying float y; varying float e; void main(){ gl_FragColor = vec4(mix(uC, vec3(1.0), 0.35 * e), uA * pow(1.0 - y, 3.0) * pow(e, 3.0) * 0.42); }" }));
    beam.position.copy(peak); S.add(beam);

    // Camera flight: over the early years, low through the last year, then up for the whole skyline.
    const z = last.z, keys = [
      [0, [-9, 5.4, z + 17], [1, 3.4, z]], [0.08, [-6, 7, z + 21], [1, 3, z]], [0.19, [-11, 6.5, 12], [-4, 0.4, -4]], [0.3, [-2, 3.2, -9], [3, 0.6, -20]], [0.42, [-7, 3, z + 17], [-2, 1, z + 2]],
      [0.52, [-17, 1.5, z + 5.6], [-5, 2.2, z]], [0.68, [2, 1.7, z + 6.4], [9, 2.8, z - 0.5]], [0.79, [peak.x + 8, 4.4, z + 11], [peak.x + 1, 3.6, z]],
      [0.89, [1, 6.4, z + 19], [0, 3, z]], [0.95, [-6, 6.6, z + 20], [0, 3.2, z]], [1, [-9, 5.4, z + 17], [1, 3.4, z]]
    ];
    const pc = new THREE.CatmullRomCurve3(keys.map((q) => new THREE.Vector3(...q[1])), false, "centripetal"), lc = new THREE.CatmullRomCurve3(keys.map((q) => new THREE.Vector3(...q[2])), false, "centripetal");
    const eye = new THREE.Vector3(), aim = new THREE.Vector3(); let smooth = 0;
    return {
      S,
      frame(p, dt, w, h, view) {
        smooth = p;
        let i = 0; while (i < keys.length - 2 && smooth > keys[i + 1][0]) i++;
        const u = (i + clamp((smooth - keys[i][0]) / (keys[i + 1][0] - keys[i][0]))) / (keys.length - 1);
        pc.getPoint(u, eye); lc.getPoint(u, aim);
        cam.aspect = w / h; cam.fov = cam.aspect < 0.8 ? 68 : 46; cam.updateProjectionMatrix();
        cam.position.set(eye.x + view.mx * 0.5, eye.y + view.my * 0.25, eye.z); cam.lookAt(aim);
        uni.uT.value += dt; uni.uP.value = smooth + 0.02; uni.uR.value = 1 - ease(clamp((smooth - 0.07) / 0.1));
        beam.material.uniforms.uA.value = Math.max(ease(clamp((smooth - 0.68) / 0.1)), uni.uR.value);
        cars.forEach((c) => { c.position.x = ((c.userData.o + uni.uT.value * c.userData.v) % 40 + 40) % 40 - 20; });
        return cam;
      }
    };
  }

  function overlay(p) {
    // opening shot: the whole history; then a rewind to the first year
    const all = p < 0.1 || p > 0.97, i = all ? -1 : p >= 0.42 ? years.length - 1 : Math.min(years.length - 2, Math.floor(Math.max(0, p - 0.17) / 0.25 * (years.length - 1)));
    const y = all ? { name: String(years.reduce((a, b) => a + b.sum, 0)), sum: 0 } : years[i], fa = document.documentElement.lang === "fa", key = y.name + fa;
    sec.style.setProperty("--p", p.toFixed(4));
    sec.classList.toggle("is-peak", p > 0.74 && p < 0.97); sec.classList.toggle("is-open", all);
    if (key === shownYear) return; shownYear = key;
    const nf = new Intl.NumberFormat(fa ? "fa-IR" : "en-US"), last = years[years.length - 1], max = Math.max(...last.days);
    const day = new Date(Date.UTC(+last.name, 0, 1 + last.days.indexOf(max)));
    const dig = (t) => (fa ? t.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]) : t);
    $(".sky-year").textContent = all ? nf.format(+y.name) : dig(y.name);
    $(".sky-count").textContent = all ? (fa ? `مشارکت در گیت‌هاب از ${dig(years[0].name)}` : `GitHub contributions since ${years[0].name}`) : nf.format(y.sum) + (fa ? " مشارکت در گیت‌هاب" : " contributions");
    const date = new Intl.DateTimeFormat(fa ? "fa-IR-u-ca-gregory" : "en-GB", { day: "numeric", month: "long", timeZone: "UTC" }).format(day);
    $(".sky-peak").textContent = fa ? `بلندترین ساختمان: ${date}، ${nf.format(max)} مشارکت در یک روز` : `Tallest building: ${date}, ${nf.format(max)} contributions in one day`;
    sec.querySelectorAll(".sky-line li").forEach((li, n) => { li.classList.toggle("on", n === i); li.textContent = dig(years[n].name); });
  }

  window.MaddixCity = {
    state,
    render(renderer, w, h, dt, view) {
      clock += dt; const p = progress(); overlay(p);
      if (!scene) scene = build();
      renderer.render(scene.S, scene.frame(p, dt, w, h, view));
    },
    // Compile the shaders early, so arriving at the city never freezes the page.
    warm(renderer) {
      if (scene || !data) return; scene = build();
      const rt = new THREE.WebGLRenderTarget(8, 8); renderer.setRenderTarget(rt); renderer.render(scene.S, scene.frame(0, 0, 8, 8, { mx: 0, my: 0 })); renderer.setRenderTarget(null); rt.dispose();
    },
    // New theme or a lost GPU context: free it, the next frame builds it again in the new accent colour.
    reset() { if (scene) { scene.S.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); if (o.isInstancedMesh) o.dispose(); }); scene = null; } }
  };

  fetch("data/skyline.json").then((r) => { if (!r.ok) throw new Error("skyline " + r.status); return r.json(); }).then((d) => {
    years = Object.keys(d.years).sort().map((name) => ({ name, days: d.years[name], sum: d.years[name].reduce((a, b) => a + b, 0) })).filter((y) => y.sum);
    if (!years.length) return;
    $(".sky-line").replaceChildren(...years.map((y) => { const li = document.createElement("li"); li.textContent = y.name; return li; }));
    data = d; overlay(progress()); sec.classList.add("ready");
  }).catch((e) => { console.warn(e.message); sec.hidden = true; });
  window.addEventListener("languagechange", () => setTimeout(() => { shownYear = ""; if (data) overlay(progress()); }));
})();
