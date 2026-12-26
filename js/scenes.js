/* Background 3D scenes (three.js r128, global THREE). One renderer is shared;
 * changing theme disposes the old scene first. The list is SCENES, below. */
(function () {
  "use strict";

  const TAU = Math.PI * 2;
  const rand = (a, b) => a + Math.random() * (b - a);

  /* ---------- helpers ---------- */
  function canvasTexture(w, h, draw) {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    draw(c.getContext("2d"), w, h);
    return new THREE.CanvasTexture(c);
  }

  function dotTexture() {
    return canvasTexture(64, 64, (g) => {
      const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      r.addColorStop(0, "rgba(255,255,255,1)");
      r.addColorStop(0.35, "rgba(255,255,255,0.75)");
      r.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = r; g.fillRect(0, 0, 64, 64);
    });
  }

  function starField(count, near, far, palette, size, opacity, map) {
    const pos = new Float32Array(count * 3), col = new Float32Array(count * 3), c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const th = Math.random() * TAU, ph = Math.acos(2 * Math.random() - 1), r = rand(near, far);
      pos.set([Math.sin(ph) * Math.cos(th) * r, Math.cos(ph) * r, Math.sin(ph) * Math.sin(th) * r], i * 3);
      c.set(palette[(Math.random() * palette.length) | 0]).multiplyScalar(rand(0.35, 1));
      col.set([c.r, c.g, c.b], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return new THREE.Points(geo, new THREE.PointsMaterial({
      size, map, vertexColors: true, transparent: true, opacity,
      blending: THREE.AdditiveBlending, depthWrite: false
    }));
  }

  // Soft limb light: bright at the edge of the sphere, clear in the middle.
  function atmosphere(radius, color, power, strength) {
    return new THREE.Mesh(new THREE.SphereGeometry(radius, 64, 64), new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color(color) }, uPower: { value: power }, uStrength: { value: strength } },
      vertexShader: "varying vec3 vN; varying vec3 vV; void main(){ vec4 p = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-p.xyz); gl_Position = projectionMatrix * p; }",
      fragmentShader: "uniform vec3 uColor; uniform float uPower; uniform float uStrength; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(clamp(1.0 + dot(normalize(vN), normalize(vV)), 0.0, 1.0), uPower); float fade = smoothstep(0.0, 0.35, -dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(uColor, f * fade * uStrength); }",
      side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
    }));
  }

  /* ---------- light theme: ringed planet ---------- */
  function planetScene(q) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
    camera.position.set(0, 0, 11);
    const dot = dotTexture();
    const SUN = new THREE.Vector3(-0.62, 0.5, 0.6).normalize();
    const INNER = 1.62, OUTER = 3.05;

    // `system` holds the axial tilt and never spins, so rings and moons stay in
    // one plane. Only the planet and the ring grains turn, about that axis.
    const system = new THREE.Group();
    system.rotation.set(0.42, 0, -0.38);
    scene.add(system);

    const planet = new THREE.Mesh(new THREE.SphereGeometry(1.3, 96, 96), new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uSun: { value: SUN }, uPole: { value: new THREE.Vector3(0, 1, 0) }, uIn: { value: INNER / 1.3 }, uOut: { value: OUTER / 1.3 } },
      vertexShader: "varying vec3 vP; varying vec3 vW; varying vec3 vV; void main(){ vP = normalize(position); vW = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position,1.0); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",
      fragmentShader: `
        uniform float uTime; uniform vec3 uSun; uniform vec3 uPole; uniform float uIn; uniform float uOut;
        varying vec3 vP; varying vec3 vW; varying vec3 vV;
        float h(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7))) * 43758.5453); }
        float n(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
          return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
                     mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
        float fbm(vec3 p){ return 0.55*n(p)+0.28*n(p*2.1+3.1)+0.17*n(p*4.3+7.7); }
        void main(){
          float warp = fbm(vP * vec3(3.0, 9.0, 3.0) + vec3(uTime * 0.02, 0.0, 0.0)) - 0.5;
          float lat = vP.y + warp * 0.085;
          float bands = 0.5 + 0.28*sin(lat*19.0) + 0.16*sin(lat*41.0+1.3) + 0.09*sin(lat*83.0);
          vec3 deep = vec3(0.60,0.36,0.20), sand = vec3(0.88,0.66,0.40), cream = vec3(1.0,0.90,0.70);
          vec3 c = mix(deep, sand, smoothstep(0.12,0.5,bands));
          c = mix(c, cream, smoothstep(0.52,0.9,bands));
          c = mix(c, vec3(0.45,0.62,0.78), smoothstep(0.72,1.0,abs(vP.y)) * 0.65);
          c *= 0.9 + 0.2 * fbm(vP * vec3(10.0, 34.0, 10.0));
          vec3 N = normalize(vW);
          float d = dot(N, uSun);
          float light = smoothstep(-0.18, 0.9, d);
          // shadow of the rings: walk from the surface to the ring plane along the sun
          float k = -dot(N, uPole) / dot(uSun, uPole);
          float r = length(N + uSun * k);
          float sh = step(0.0, k) * smoothstep(uIn-0.03, uIn+0.03, r) * (1.0 - smoothstep(uOut-0.05, uOut, r));
          light *= 1.0 - 0.55 * sh;
          float rim = pow(1.0 - max(dot(N, normalize(vV)), 0.0), 3.0);
          vec3 col = c * (0.075 + 1.12 * light) + vec3(0.30,0.62,1.0) * rim * (0.12 + 0.6 * max(d, 0.0));
          gl_FragColor = vec4(col, 1.0);
        }`
    }));
    system.add(planet);
    scene.updateMatrixWorld(true);
    const pole = new THREE.Vector3(0, 1, 0).transformDirection(system.matrixWorld);
    planet.material.uniforms.uPole.value.copy(pole);

    const air = atmosphere(1.385, 0x5bb4ff, 1.6, 0.8);
    system.add(air);

    // Rings: radius drives colour and gaps, and the planet throws its shadow on them.
    const rings = new THREE.Mesh(new THREE.RingGeometry(INNER, OUTER, 200, 1), new THREE.ShaderMaterial({
      uniforms: { uSun: { value: SUN }, uIn: { value: INNER }, uOut: { value: OUTER }, uCenter: { value: new THREE.Vector3() }, uR: { value: 1.3 } },
      vertexShader: "varying vec2 vXY; varying vec3 vWorld; void main(){ vXY = position.xy; vec4 w = modelMatrix * vec4(position,1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
      fragmentShader: `
        uniform vec3 uSun; uniform float uIn; uniform float uOut; uniform vec3 uCenter; uniform float uR;
        varying vec2 vXY; varying vec3 vWorld;
        float h(float x){ return fract(sin(x * 91.345) * 47453.5453); }
        float n(float x){ float i=floor(x), f=fract(x); return mix(h(i),h(i+1.0),f*f*(3.0-2.0*f)); }
        void main(){
          float t = (length(vXY) - uIn) / (uOut - uIn);
          float grain = 0.45*n(t*34.0) + 0.33*n(t*92.0+5.0) + 0.22*n(t*230.0+9.0);
          float a = smoothstep(0.0,0.05,t) * (1.0 - smoothstep(0.95,1.0,t));
          a *= mix(0.35, 0.95, smoothstep(0.08,0.34,t));
          a *= 1.0 - 0.93 * smoothstep(0.620,0.635,t) * (1.0 - smoothstep(0.685,0.700,t));
          a *= 1.0 - 0.80 * smoothstep(0.880,0.885,t) * (1.0 - smoothstep(0.896,0.902,t));
          a *= 0.42 + 0.72 * grain;
          vec3 c = mix(vec3(0.80,0.60,0.40), vec3(1.0,0.90,0.74), smoothstep(0.05,0.5,t));
          c = mix(c, vec3(0.62,0.82,1.0), smoothstep(0.55,1.0,t) * 0.8);
          vec3 p = vWorld - uCenter;
          float along = dot(p, uSun);
          float off = length(p - uSun * along);
          float shadow = step(along, 0.0) * (1.0 - smoothstep(uR*0.93, uR*1.03, off));
          gl_FragColor = vec4(c * (0.72 + 0.5*grain) * (1.0 - 0.88*shadow), a * (1.0 - 0.35*shadow));
        }`,
      side: THREE.DoubleSide, transparent: true, depthWrite: false
    }));
    rings.rotation.x = -Math.PI / 2;
    system.add(rings);

    // Grains orbit at Kepler speed: the inner ones lap the outer ones.
    const gN = q.low ? 1400 : 5200;
    const gp = new Float32Array(gN * 3), gc = new Float32Array(gN * 3), gs = [], tint = new THREE.Color();
    for (let i = 0; i < gN; i++) {
      const r = rand(INNER, OUTER + 0.7);
      gs.push([r, Math.random() * TAU, 0.42 / Math.pow(r, 1.5), rand(-0.018, 0.018)]);
      tint.set(r > 2.5 ? 0x8fc9ff : 0xffdca6).multiplyScalar(rand(0.4, 1));
      gc.set([tint.r, tint.g, tint.b], i * 3);
    }
    const gGeo = new THREE.BufferGeometry();
    gGeo.setAttribute("position", new THREE.BufferAttribute(gp, 3));
    gGeo.setAttribute("color", new THREE.BufferAttribute(gc, 3));
    const grains = new THREE.Points(gGeo, new THREE.PointsMaterial({ size: 0.034, map: dot, vertexColors: true, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
    grains.frustumCulled = false;
    system.add(grains);

    // Moons share the ring plane, each with a faint orbit line.
    const moons = [[3.55, 0.075, 0xd9d2c4], [4.15, 0.12, 0xe2a86a], [4.9, 0.09, 0x8fb8dd], [5.7, 0.15, 0xc9b8e8]].map(([r, s, color], i) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(s, 24, 24), new THREE.MeshStandardMaterial({ color, roughness: 0.95 }));
      const pts = [];
      for (let k = 0; k <= 160; k++) pts.push(new THREE.Vector3(Math.cos(k / 160 * TAU) * r, 0, Math.sin(k / 160 * TAU) * r));
      system.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x7fc4ff, transparent: true, opacity: 0.13 })));
      system.add(m);
      return { m, r, a: i * 1.9, w: 0.42 / Math.pow(r, 1.5) * 2.2 };
    });

    const stars = starField(q.low ? 900 : 2600, 24, 80, [0xffffff, 0xbfe0ff, 0xffe2b8, 0xd5c8ff], 0.17, 0.85, dot);
    scene.add(stars);
    const sun = new THREE.DirectionalLight(0xfff1dc, 1.5);
    sun.position.copy(SUN).multiplyScalar(20);
    scene.add(sun, new THREE.AmbientLight(0x36507a, 0.55));

    return {
      render(renderer, w, h, dt, t, view) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        const wide = Math.min(1, w / 1100), s = view.scroll;
        // Sits low in the hero, then drifts aside so text stays readable.
        system.position.set((view.rtl ? -1 : 1) * (0.2 + s * 3.6) * wide, -2.35 + s * 2.9, -s * 2.2);
        system.scale.setScalar(0.62 + 0.38 * wide);
        planet.rotation.y += dt * 0.16;
        planet.material.uniforms.uTime.value = t;
        rings.material.uniforms.uCenter.value.copy(system.position);
        rings.material.uniforms.uR.value = 1.3 * system.scale.x;
        for (let i = 0; i < gN; i++) {
          const g = gs[i], a = g[1] - t * g[2];
          gp[i * 3] = Math.cos(a) * g[0]; gp[i * 3 + 1] = g[3]; gp[i * 3 + 2] = Math.sin(a) * g[0];
        }
        gGeo.attributes.position.needsUpdate = true;
        moons.forEach((o) => { const a = o.a - t * o.w; o.m.position.set(Math.cos(a) * o.r, 0, Math.sin(a) * o.r); });
        stars.rotation.y = t * 0.004;
        camera.position.x += (view.mx * 0.55 - camera.position.x) * 0.04;
        camera.position.y += (view.my * 0.35 - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
      },
      scenes: [scene]
    };
  }

  /* ---------- dark theme, left: live globe ---------- */
  const CITIES = [[35.7, 51.4], [52.5, 13.4], [-22.9, -43.2], [40.7, -74], [51.5, -0.1], [25.2, 55.3], [35.7, 139.7], [1.35, 103.8], [-33.9, 18.4], [37.8, -122.4], [41, 29], [-33.9, 151.2]];
  function onSphere(lat, lon, r) {
    const p = (90 - lat) * Math.PI / 180, t = (lon + 180) * Math.PI / 180;
    return new THREE.Vector3(-r * Math.sin(p) * Math.cos(t), r * Math.cos(p), r * Math.sin(p) * Math.sin(t));
  }

  function globeScene(q, dot) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 200);
    const R = 2;
    const tilt = new THREE.Group(); tilt.rotation.set(0.32, 0, 0.18); scene.add(tilt);
    const globe = new THREE.Group(); globe.rotation.y = -2.35; tilt.add(globe);
    globe.add(new THREE.Mesh(new THREE.SphereGeometry(R * 0.985, 64, 64), new THREE.MeshBasicMaterial({ color: 0x05070c })));
    tilt.add(atmosphere(R * 1.075, 0x5a86ff, 1.7, 0.75));

    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas"); c.width = img.width; c.height = img.height;
      const g = c.getContext("2d"); g.drawImage(img, 0, 0);
      const px = g.getImageData(0, 0, c.width, c.height).data;
      const N = q.low ? 16000 : 26000, pos = [], col = [], color = new THREE.Color();
      for (let i = 0; i < N; i++) {
        const y = 1 - (i + 0.5) / N * 2, lat = Math.asin(y) * 180 / Math.PI;
        const lon = ((i * 137.50776405) % 360) - 180;
        const X = Math.min(c.width - 1, ((lon + 180) / 360 * c.width) | 0), Y = Math.min(c.height - 1, ((90 - lat) / 180 * c.height) | 0);
        if (px[(Y * c.width + X) * 4] < 128) continue;
        const v = onSphere(lat, lon, R); pos.push(v.x, v.y, v.z);
        color.set(Math.random() < 0.06 ? 0xffffff : 0x9db8ff).multiplyScalar(rand(0.75, 1));
        col.push(color.r, color.g, color.b);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
      globe.add(new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.052, map: dot, vertexColors: true, transparent: true, depthWrite: false })));
    };
    img.src = "images/land-mask.png";

    // Routes leave Tehran; a bright packet runs along each one.
    const home = onSphere(CITIES[0][0], CITIES[0][1], R);
    const routes = CITIES.slice(1).map((c, i) => {
      const end = onSphere(c[0], c[1], R);
      const mid = home.clone().add(end).normalize().multiplyScalar(R + home.distanceTo(end) * 0.42);
      const curve = new THREE.QuadraticBezierCurve3(home, mid, end);
      globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(60)), new THREE.LineBasicMaterial({ color: 0x46d8e6, transparent: true, opacity: 0.3 })));
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: 0xc8fbff, blending: THREE.AdditiveBlending, depthWrite: false }));
      s.scale.setScalar(0.13); globe.add(s);
      const pin = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: 0x46d8e6, blending: THREE.AdditiveBlending, depthWrite: false }));
      pin.position.copy(end); globe.add(pin);
      return { curve, s, pin, o: i * 0.37, v: rand(0.09, 0.16) };
    });

    const sats = [0, 1, 2].map((i) => {
      const g = new THREE.Group(); g.rotation.set(0.5 + i * 0.9, i * 1.1, i * 0.6);
      const r = 2.55 + i * 0.22, pts = [];
      for (let k = 0; k <= 160; k++) pts.push(new THREE.Vector3(Math.cos(k / 160 * TAU) * r, 0, Math.sin(k / 160 * TAU) * r));
      g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x7d8fbf, transparent: true, opacity: 0.2 })));
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: 0xffffff, blending: THREE.AdditiveBlending, depthWrite: false }));
      s.scale.setScalar(0.12); g.add(s); tilt.add(g);
      return { s, r, w: 0.28 - i * 0.05 };
    });
    const stars = starField(q.low ? 500 : 1500, 20, 70, [0xffffff, 0xb8c8ff], 0.13, 0.7, dot);
    scene.add(stars);

    return {
      scene, camera,
      update(dt, t, w, h, view, panel) {
        camera.aspect = w / h; camera.updateProjectionMatrix();
        const fit = Math.max(1, 0.92 / camera.aspect);
        const s = panel ? 0 : view.scroll;
        tilt.position.set(panel ? 0 : (view.rtl ? -1 : 1) * 2.7 * Math.min(1, w / 1100), panel ? 0.75 : -0.3, 0);
        camera.position.set(view.mx * 0.3, view.my * 0.2, 7.4 * (panel ? fit : 1.05) + s * 0.6);
        camera.lookAt(0, 0, 0);
        globe.rotation.y += dt * 0.07;
        stars.rotation.y = t * 0.003;
        routes.forEach((r) => {
          const k = (t * r.v + r.o) % 1;
          r.s.position.copy(r.curve.getPoint(k)); r.s.material.opacity = Math.sin(k * Math.PI);
          r.pin.scale.setScalar(0.12 + 0.07 * (0.5 + 0.5 * Math.sin(t * 2.4 + r.o * 9)));
        });
        sats.forEach((o, i) => o.s.position.set(Math.cos(t * o.w + i * 2) * o.r, 0, Math.sin(t * o.w + i * 2) * o.r));
      }
    };
  }

  /* ---------- dark theme, right: lit block core ---------- */
  function coreScene(q, dot) {
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x08090d, 11, 27);
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    const root = new THREE.Group(); scene.add(root);
    const dummy = new THREE.Object3D();

    // Each block is a stack of thin plates with blue light showing through the gaps.
    const n = q.low ? 5 : 6, PL = 5, gap = 0.78, half = (n - 1) / 2, blocks = [];
    for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) for (let z = 0; z < n; z++) {
      const edge = Math.max(Math.abs(x - half), Math.abs(y - half), Math.abs(z - half));
      if (edge < half - 0.6 || Math.random() < 0.2) continue; // the hidden middle is not drawn
      const p = new THREE.Vector3(x - half, y - half, z - half).multiplyScalar(gap);
      blocks.push({ p, d: p.clone().normalize(), o: Math.random() * TAU, k: rand(0.05, 0.42), s: rand(0.8, 1) });
    }
    const plates = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.68, 0.68), new THREE.MeshStandardMaterial({ color: 0x767b88, metalness: 0.35, roughness: 0.42 }), blocks.length * PL);
    const cores = new THREE.InstancedMesh(new THREE.BoxGeometry(0.6, 0.56, 0.56), new THREE.MeshBasicMaterial({ color: 0x4a5cff }), blocks.length);
    plates.frustumCulled = cores.frustumCulled = false;
    root.add(plates, cores);
    const heart = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: 0x4d63ff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    heart.scale.setScalar(8.5); root.add(heart);

    // Satellite clusters joined by beams.
    const S = 8, sat = [], spots = [];
    for (let i = 0; i < S; i++) {
      const a = i / S * TAU + 0.2; spots.push(new THREE.Vector3(Math.cos(a) * 6.6, -0.6 + Math.sin(i * 2.1) * 0.5, Math.sin(a) * 6.6));
      for (let k = 0; k < (q.low ? 26 : 60); k++) sat.push({ c: i, p: new THREE.Vector3(rand(-0.75, 0.75), rand(-0.75, 0.75), rand(-0.75, 0.75)), s: rand(0.16, 0.36), o: Math.random() * TAU });
    }
    const bits = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0x6d7480, metalness: 0.3, roughness: 0.5 }), sat.length);
    bits.frustumCulled = false; root.add(bits);
    const beamMat = new THREE.MeshBasicMaterial({ color: 0x3fd6d9, transparent: true, opacity: 0.55 });
    const packets = [];
    const beam = (a, b) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.055, a.distanceTo(b)), beamMat);
      m.position.copy(a).add(b).multiplyScalar(0.5); m.lookAt(b); root.add(m);
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: 0xd4ffff, blending: THREE.AdditiveBlending, depthWrite: false }));
      s.scale.setScalar(0.34); root.add(s); packets.push({ a, b, s, o: Math.random(), v: rand(0.16, 0.3) });
    };
    spots.forEach((p, i) => { beam(p, spots[(i + 1) % S]); if (i % 2 === 0) beam(new THREE.Vector3(0, -0.4, 0), p); });

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(70, 70), new THREE.MeshStandardMaterial({ color: 0x23252c, roughness: 0.85, metalness: 0.1 }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = -3.4; root.add(floor);
    const key = new THREE.DirectionalLight(0xdfe6ff, 1.05); key.position.set(-5, 9, 6);
    const inner = new THREE.PointLight(0x4a5cff, 2.4, 9, 1.6);
    const under = new THREE.PointLight(0x5a6bff, 2.2, 14, 1.8); under.position.set(0, -2.4, 0);
    root.add(key, inner, under, new THREE.AmbientLight(0x3a4058, 0.75));

    return {
      scene, camera,
      update(dt, t, w, h, view) {
        camera.aspect = w / h; camera.updateProjectionMatrix();
        const dist = 12.2 * Math.max(1, 0.8 / camera.aspect);
        camera.position.set(dist * 0.62 + view.mx * 0.7, dist * 0.5 + view.my * 0.5, dist * 0.62);
        camera.lookAt(0, -0.9, 0);
        root.rotation.y = t * 0.09;
        blocks.forEach((b, i) => {
          const push = b.k * (0.5 + 0.5 * Math.sin(t * 0.8 + b.o));
          const x = b.p.x + b.d.x * push, y = b.p.y + b.d.y * push, z = b.p.z + b.d.z * push;
          dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(b.s);
          dummy.position.set(x, y, z); dummy.updateMatrix(); cores.setMatrixAt(i, dummy.matrix);
          for (let k = 0; k < PL; k++) { dummy.position.x = x + (k - (PL - 1) / 2) * 0.135 * b.s; dummy.updateMatrix(); plates.setMatrixAt(i * PL + k, dummy.matrix); }
        });
        plates.instanceMatrix.needsUpdate = cores.instanceMatrix.needsUpdate = true;
        sat.forEach((b, i) => {
          const c = spots[b.c], e = 1 + 0.12 * Math.sin(t * 0.9 + b.o);
          dummy.position.set(c.x + b.p.x * e, c.y + b.p.y * e, c.z + b.p.z * e);
          dummy.scale.setScalar(b.s); dummy.updateMatrix(); bits.setMatrixAt(i, dummy.matrix);
        });
        bits.instanceMatrix.needsUpdate = true;
        packets.forEach((p) => { const k = (t * p.v + p.o) % 1; p.s.position.lerpVectors(p.a, p.b, k); p.s.material.opacity = Math.sin(k * Math.PI); });
        const pulse = 0.5 + 0.5 * Math.sin(t * 1.1);
        inner.intensity = 1.9 + pulse * 0.9; heart.material.opacity = 0.2 + pulse * 0.14;
      }
    };
  }

  /* ---------- one full-screen scene per theme ---------- */
  function fullScreen(part) {
    return {
      render(renderer, w, h, dt, t, view) {
        renderer.setViewport(0, 0, w, h);
        part.update(dt, t, w, h, view, false);
        renderer.render(part.scene, part.camera);
      },
      scenes: [part.scene]
    };
  }
  function globeTheme(q) { return fullScreen(globeScene(q, dotTexture())); }
  function cubeTheme(q) {
    const core = coreScene(q, dotTexture());
    if (core.scene.fog) core.scene.fog.color.set(0xf6f7fc);
    return fullScreen(core);
  }

  /* ---------- eye theme: an iris of light on pure black ---------- */
  function eyeScene(q) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 9);
    const root = new THREE.Group(); scene.add(root);
    const dot = dotTexture();
    const rings = [];
    const layers = q.low ? 26 : 46;
    for (let i = 0; i < layers; i++) {
      const r = 1.05 + (i / layers) * 2.6;
      const count = Math.floor(90 + r * 120);
      const pos = new Float32Array(count * 3), col = new Float32Array(count * 3);
      const c = new THREE.Color();
      for (let k = 0; k < count; k++) {
        const a = (k / count) * Math.PI * 2 + Math.random() * 0.04;
        const rr = r + (Math.random() - 0.5) * 0.05;
        pos[k * 3] = Math.cos(a) * rr; pos[k * 3 + 1] = Math.sin(a) * rr; pos[k * 3 + 2] = (Math.random() - 0.5) * 0.12;
        const f = i / layers;
        c.setHSL(0.52 - f * 0.45, 0.9, 0.55 + 0.3 * (1 - f) * Math.random());
        col[k * 3] = c.r; col[k * 3 + 1] = c.g; col[k * 3 + 2] = c.b;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      g.setAttribute("color", new THREE.BufferAttribute(col, 3));
      const m = new THREE.PointsMaterial({ size: 0.075 + (i / layers) * 0.04, map: dot, vertexColors: true, transparent: true,
        opacity: 1 - (i / layers) * 0.35, depthWrite: false, blending: THREE.AdditiveBlending });
      const pts = new THREE.Points(g, m);
      pts.userData.speed = (i % 2 ? 1 : -1) * (0.02 + Math.random() * 0.05);
      root.add(pts); rings.push(pts);
    }
    // Radial fibres from the pupil outward.
    const fibres = q.low ? 140 : 260, fp = new Float32Array(fibres * 6);
    for (let k = 0; k < fibres; k++) {
      const a = Math.random() * Math.PI * 2, r0 = 1.0 + Math.random() * 0.3, r1 = 2.4 + Math.random() * 1.3;
      fp.set([Math.cos(a) * r0, Math.sin(a) * r0, 0, Math.cos(a) * r1, Math.sin(a) * r1, 0], k * 6);
    }
    const fg = new THREE.BufferGeometry(); fg.setAttribute("position", new THREE.BufferAttribute(fp, 3));
    const fibre = new THREE.LineSegments(fg, new THREE.LineBasicMaterial({ color: 0x46d8e6, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false }));
    root.add(fibre);
    const stars = starField(q.low ? 500 : 1100, 12, 40, [0xffffff, 0x9fb4ff], 0.06, 0.5, dot);
    scene.add(stars);
    return {
      scene, camera,
      update(dt, t, w, h, view) {
        camera.aspect = w / h; camera.updateProjectionMatrix();
        const side = w > 900 ? 2.3 : 0;
        root.position.x += ((view.rtl ? -side : side) - root.position.x) * 0.05;
        rings.forEach((r) => { r.rotation.z += r.userData.speed * dt; });
        fibre.rotation.z += 0.01 * dt;
        const pulse = 1 + Math.sin(t * 0.8) * 0.015;
        root.scale.setScalar(pulse);
        root.rotation.x += ((view.my || 0) * 0.25 - root.rotation.x) * 0.05;
        root.rotation.y += ((view.mx || 0) * 0.35 - root.rotation.y) * 0.05;
        stars.rotation.y += 0.004 * dt;
      }
    };
  }

  /* ---------- github theme: ringed planet inside a colour cloud ---------- */
  function galaxyScene(q) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    const dot = dotTexture(), root = new THREE.Group(), c = new THREE.Color();
    root.rotation.x = 0.3; scene.add(root);

    const bands = canvasTexture(256, 128, (g, w, h) => {
      for (let y = 0; y < h; y++) {
        const v = 60 + Math.sin(y * 0.25) * 25 + Math.sin(y * 0.6) * 12 + Math.sin(y * 1.3) * 6;
        g.fillStyle = `rgb(${(140 + v) | 0},${(100 + v) | 0},${(60 + v * 0.6) | 0})`; g.fillRect(0, y, w, 1);
      }
    });
    const planet = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 48), new THREE.MeshStandardMaterial({ map: bands, roughness: 0.8, metalness: 0.1 }));
    root.add(planet, atmosphere(1.09, 0xe8c88a, 1.8, 0.7));
    [[1.3, 2.8, 0xc8a87a, 0.34], [1.5, 3.2, 0xb8956a, 0.18], [3, 3.8, 0xa08060, 0.08]].forEach(([a, b, color, opacity]) => {
      const ring = new THREE.Mesh(new THREE.RingGeometry(a, b, 96), new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity, depthWrite: false }));
      ring.rotation.x = -Math.PI / 2; root.add(ring);
    });

    const points = (n, size, opacity, place) => {
      const pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { pos.set(place(i / n), i * 3); col.set([c.r, c.g, c.b], i * 3); }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
      return new THREE.Points(geo, new THREE.PointsMaterial({ size, map: dot, vertexColors: true, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }));
    };
    const stops = [0xffcc66, 0xdd88ff, 0x5588ff, 0x44ddcc].map((x) => new THREE.Color(x));
    const cloud = points(q.low ? 4500 : 14000, q.low ? 0.075 : 0.055, 0.85, () => {
      const f = Math.pow(Math.random(), 0.9), r = f * 4.5, a = Math.random() * TAU, k = Math.min(2.999, f * 3);
      c.copy(stops[k | 0]).lerp(stops[(k | 0) + 1], k % 1).multiplyScalar(rand(0.7, 1));
      return [Math.cos(a) * r, rand(-0.2, 0.2) * (1 + r * 0.2), Math.sin(a) * r];
    });
    const orbs = points(q.low ? 300 : 900, 0.07, 0.45, (k) => {
      const a = Math.random() * TAU, r = rand(3, 13);
      c.setHSL((k * 0.8 + 0.55) % 1, 0.8, rand(0.5, 0.8));
      return [Math.cos(a) * r, rand(-4, 4), Math.sin(a) * r];
    });
    const stars = starField(q.low ? 700 : 2400, 14, 50, [0xffffff, 0xffd999, 0x99ccff, 0xd999ff], 0.1, 0.7, dot);
    root.add(cloud); scene.add(orbs, stars);
    const moons = Array.from({ length: 8 }, (_, i) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(rand(0.04, 0.1), 12, 12), new THREE.MeshStandardMaterial({ color: 0xcdb08a }));
      root.add(m); return { m, r: rand(1.6, 3.6), w: rand(0.1, 0.35), a: i * 0.9, y: rand(-0.1, 0.1) };
    });
    const sun = new THREE.DirectionalLight(0xffeedd, 1.7); sun.position.set(5, 4, 5);
    scene.add(sun, new THREE.AmbientLight(0x443a5a, 0.9));

    return {
      scene, camera,
      update(dt, t, w, h, view) {
        camera.aspect = w / h; camera.updateProjectionMatrix();
        camera.position.set(view.mx * 0.6, 1.1 + view.my * 0.4, 9 * Math.max(1, 0.85 / camera.aspect)); camera.lookAt(0, 0, 0);
        const wide = Math.min(1, w / 1100);
        root.position.set((view.rtl ? -1 : 1) * view.scroll * 3.2 * wide, 0.6 - view.scroll * 0.6, 0);
        root.rotation.z = 0.12; planet.rotation.y += dt * 0.12; cloud.rotation.y += dt * 0.05; orbs.rotation.y += dt * 0.012; stars.rotation.y += dt * 0.004;
        moons.forEach((o) => o.m.position.set(Math.cos(o.a + t * o.w) * o.r, o.y, Math.sin(o.a + t * o.w) * o.r));
      }
    };
  }

  /* ---------- shader skies: one triangle, drawn at low resolution ---------- */
  const NOISE = `precision highp float; uniform vec2 uSize; uniform float uTime; uniform vec2 uMouse;
    float pm(float x){ return mod((x*34.0+1.0)*x, 289.0); }  // whole numbers only: exact on every GPU
    float h(vec2 p){ p = mod(p, 289.0); return fract(pm(pm(p.x)+p.y)/41.0); }
    float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    float fbm(vec2 p){ float v=0.0, a=0.5; for(int i=0;i<4;i++){ v+=a*n(p); p=p*1.9+vec2(1.7,9.2); a*=0.48; } return v; }
    float star(vec2 uv, float s, float cut){ vec2 g=uv*s, i=floor(g), f=fract(g)-0.5; float r=h(i); vec2 o=(vec2(h(i+3.0),h(i+7.0))-0.5)*0.6;
      return step(cut,r) * smoothstep(0.09,0.0,length(f-o)) * (0.65+0.35*sin(uTime*1.5+r*40.0)); }`;
  // Vala Hamrah colours: navy space, blue gas, gold dust.
  const NEBULA = NOISE + `void main(){
    vec2 uv=(gl_FragCoord.xy-0.5*uSize)/uSize.y + uMouse*0.03; float t=uTime*0.02;
    vec2 q=vec2(fbm(uv*1.3+t),fbm(uv*1.3-t+4.0)); vec2 r=vec2(fbm(uv*1.2+1.6*q+vec2(1.7,9.2)+t),fbm(uv*1.2+1.6*q+vec2(8.3,2.8)));
    float gas=fbm(uv*1.4+1.5*r);
    vec3 col=mix(vec3(0.008,0.014,0.045),vec3(0.03,0.13,0.36),smoothstep(0.3,0.75,gas));
    col+=vec3(0.10,0.42,0.86)*pow(smoothstep(0.38,0.85,q.x*gas*2.1),1.6)*0.75;
    col+=vec3(1.0,0.70,0.24)*pow(smoothstep(0.42,0.85,r.y*gas*2.0),2.0)*0.85;
    col+=vec3(0.42,0.20,0.72)*smoothstep(0.45,0.9,r.x*q.y*2.4)*0.35;
    col*=1.0-0.42*dot(uv,uv);
    col+=vec3(0.85,0.92,1.0)*(star(uv,26.0,0.93)+star(uv+3.0,55.0,0.95)*0.7);
    gl_FragColor=vec4(col,1.0); }`;
  const AURORA = NOISE + `void main(){
    vec2 uv=gl_FragCoord.xy/uSize, p=(gl_FragCoord.xy-0.5*uSize)/uSize.y; float t=uTime*0.06; vec3 col=mix(vec3(0.01,0.02,0.05),vec3(0.02,0.05,0.10),uv.y);
    for(int i=0;i<3;i++){ float k=float(i); float y=0.60+0.10*k+0.24*(fbm(vec2(p.x*(0.9+0.3*k)+t*(1.0+k*0.4),k*5.0+t))-0.5);
      float d=uv.y-y; float ray=0.55+0.45*n(vec2(p.x*(14.0+6.0*k)+t*3.0,k)); float band=smoothstep(-0.03,0.02,d)*exp(-max(d,0.0)*(4.2-0.6*k));
      col+=mix(vec3(0.10,0.95,0.62),vec3(0.45,0.25,0.95),clamp(d*2.4+0.25*k,0.0,1.0))*band*ray*0.55; }
    col+=vec3(0.9,0.95,1.0)*star(p,34.0,0.94)*0.8;
    gl_FragColor=vec4(col,1.0); }`;
  function skyScene(q, fragmentShader) {
    const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const uniforms = { uSize: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 }, uMouse: { value: new THREE.Vector2() } };
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms, fragmentShader, vertexShader: "void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }", depthTest: false, depthWrite: false }));
    mesh.frustumCulled = false; scene.add(mesh);
    return {
      ratio: q.low ? 0.6 : 0.75, scenes: [scene],
      render(renderer, w, h, dt, t, view) {
        renderer.getDrawingBufferSize(uniforms.uSize.value); uniforms.uTime.value = t;
        uniforms.uMouse.value.x += (view.mx - uniforms.uMouse.value.x) * 0.04; uniforms.uMouse.value.y += (view.my + view.scroll * 3 - uniforms.uMouse.value.y) * 0.04;
        renderer.render(scene, camera);
      }
    };
  }

  // The only list of 3D themes. "godseye" is a 2D canvas and lives in modern.js.
  /* ---------- nebula: a spiral galaxy of points on black (the one built on valahamrah & drsam) ---------- */
  function nebulaGalaxyScene(q) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    const dot = dotTexture();
    const root = new THREE.Group();
    root.rotation.x = 0.46; root.rotation.z = -0.07; // tilt the disc toward the viewer
    scene.add(root);
    // warm core -> peach -> pink -> magenta -> violet -> blue, the sites' nebula ramp
    const STOPS = [[0, [1, 0.9, 0.74]], [0.2, [1, 0.72, 0.58]], [0.38, [0.98, 0.5, 0.6]], [0.56, [0.88, 0.4, 0.76]], [0.76, [0.56, 0.32, 0.88]], [0.92, [0.2, 0.25, 0.92]], [1, [0.12, 0.16, 0.7]]];
    const tone = (r) => {
      let i = 1; while (i < STOPS.length - 1 && STOPS[i][0] < r) i++;
      const a = STOPS[i - 1], b = STOPS[i], k = (r - a[0]) / (b[0] - a[0]);
      return [a[1][0] + (b[1][0] - a[1][0]) * k, a[1][1] + (b[1][1] - a[1][1]) * k, a[1][2] + (b[1][2] - a[1][2]) * k];
    };
    let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const off = (r) => (rnd() < 0.5 ? -1 : 1) * Math.pow(rnd(), 3.4) * (0.05 + 0.23 * r);
    const n = q.low ? 9000 : 26000, S = 3.4;
    const pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const r = 0.05 + 0.95 * rnd(), th = (i % 3) * 2.0944 + r * 5.6, c = tone(r);
      pos[i * 3] = (Math.cos(th) * r + off(r)) * S;
      pos[i * 3 + 1] = off(r) * 0.45 * S;
      pos[i * 3 + 2] = (Math.sin(th) * r + off(r)) * S;
      col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2];
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const disc = new THREE.Points(geo, new THREE.PointsMaterial({ size: q.low ? 0.055 : 0.04, map: dot, vertexColors: true, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }));
    root.add(disc);
    const coreGeo = new THREE.BufferGeometry(); coreGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array([0, 0, 0]), 3));
    root.add(new THREE.Points(coreGeo, new THREE.PointsMaterial({ size: 1.1, map: dot, color: 0xffe6b0, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false })));
    const stars = starField(q.low ? 500 : 1400, 14, 50, [0xffffff, 0xcfe0ff, 0xffe6c8], 0.09, 0.7, dot);
    scene.add(stars);
    return {
      scene, camera,
      update(dt, t, w, h, view) {
        camera.aspect = w / h; camera.updateProjectionMatrix();
        camera.position.set(view.mx * 0.5, 1.4 + view.my * 0.4, 8.2 * Math.max(1, 0.9 / camera.aspect)); camera.lookAt(0, 0, 0);
        const wide = Math.min(1, w / 1100);
        root.position.set((view.rtl ? -1 : 1) * view.scroll * 2.4 * wide, 0.3 - view.scroll * 0.5, 0);
        root.rotation.y += dt * 0.05; stars.rotation.y += dt * 0.004;
      }
    };
  }

  const SCENES = {
    maddix: (q) => globeTheme(q),
    arx: (q) => fullScreen(coreScene(q, dotTexture())),
    nebula: (q) => fullScreen(nebulaGalaxyScene(q)),
    github: (q) => fullScreen(galaxyScene(q)),
    saturn: (q) => planetScene(q),
    eye: (q) => fullScreen(eyeScene(q)),
    aurora: (q) => skyScene(q, AURORA),
    light: (q) => cubeTheme(q)
  };

  /* ---------- lifecycle ---------- */
  let renderer = null, current = null, raf = 0, last = 0, time = 0, still = false, low = false, baseRatio = 1, themeName = "";
  const view = { mx: 0, my: 0, scroll: 0, rtl: false };

  function dispose(scenes) {
    scenes.forEach((s) => s.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { if (m) { if (m.map) m.map.dispose(); m.dispose(); } });
      if (o.isInstancedMesh) o.dispose();
    }));
  }

  function draw(now) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now; time += dt;
    const host = renderer.domElement.parentElement;
    view.scroll = Math.min(1, Math.max(0, (window.scrollY || 0) / (window.innerHeight * 1.1)));
    view.rtl = document.documentElement.dir === "rtl";
    if (!current) { renderer.clear(); return; }
    current.render(renderer, host.clientWidth, host.clientHeight, dt, time, view);
  }
  // Slow machine: step the resolution down until frames are smooth again.
  let frames = 0, spent = 0;
  function adapt(ms) {
    if (ms > 250) return; // tab was asleep
    spent += ms;
    if (++frames < 45) return;
    const ratio = renderer.getPixelRatio();
    if (spent / frames > 27 && ratio > 1) renderer.setPixelRatio(Math.max(1, ratio - 0.25));
    frames = spent = 0;
  }
  function loop(now) {
    raf = requestAnimationFrame(loop);
    if (low && now - last < 30) return; // about 30 fps is enough on small machines
    if (!low) adapt(now - last);
    draw(now);
  }
  function play() { cancelAnimationFrame(raf); last = performance.now(); if (!still && !document.hidden) raf = requestAnimationFrame(loop); }
  function resize() {
    const host = renderer.domElement.parentElement;
    renderer.setSize(host.clientWidth, host.clientHeight);
    if (still && current) draw(performance.now());
  }

  function setTheme(theme) {
    if (!renderer) return;
    themeName = theme;
    if (current) dispose(current.scenes);
    renderer.setClearColor(0x000000, 0);
    current = SCENES[theme] ? SCENES[theme]({ low }) : null;
    renderer.setPixelRatio(current && current.ratio || baseRatio);
    if (still) { time = 6; draw(performance.now()); setTimeout(() => draw(performance.now()), 900); }
  }

  window.MaddixScenes = {
    init(host, opts) {
      if (!window.THREE || !host || renderer) return;
      low = !!opts.low; still = !!opts.still;
      try { renderer = new THREE.WebGLRenderer({ antialias: !low, alpha: true, powerPreference: "high-performance" }); }
      catch (e) { document.body.classList.add("no-webgl"); return; }
      baseRatio = Math.min(window.devicePixelRatio || 1, low ? 1.25 : 1.75);
      renderer.setPixelRatio(baseRatio);
      host.appendChild(renderer.domElement);
      // Phones drop the GPU context in the background: stop, then rebuild the scene.
      renderer.domElement.addEventListener("webglcontextlost", (e) => { e.preventDefault(); cancelAnimationFrame(raf); });
      renderer.domElement.addEventListener("webglcontextrestored", () => { setTheme(themeName); play(); });
      resize();
      setTheme(opts.theme);
      window.addEventListener("resize", resize);
      window.addEventListener("pointermove", (e) => { view.mx = e.clientX / window.innerWidth * 2 - 1; view.my = 1 - e.clientY / window.innerHeight * 2; }, { passive: true });
      if (still) window.addEventListener("scroll", () => requestAnimationFrame(draw), { passive: true });
      document.addEventListener("visibilitychange", play);
      play();
    },
    setTheme
  };
})();
