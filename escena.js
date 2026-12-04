// escena.js — hero 3D v30.1
// Composición: texto a la izquierda, torii a la derecha sobre un suelo visible.
// Reglas: UN solo escritor de cámara, escala en metros, todo apoyado, una luz con sombra.

const canvas = document.getElementById('escena');
const REDUCIDO = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOVIL = matchMedia('(max-width: 900px)').matches || (navigator.hardwareConcurrency || 4) < 4;

if (!REDUCIDO && !MOVIL) {
  iniciar().catch((e) => {
    window.__escenaError = e && e.message ? e.message : String(e);
    document.documentElement.classList.add('sin3d');
    console.warn('[escena] no se pudo iniciar:', window.__escenaError);
  });
} else {
  // móvil o "reducir movimiento": el hero usa el póster estático
  document.documentElement.classList.add('sin3d');
}

async function iniciar() {
  const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js');

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.28;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const escena = new THREE.Scene();
  escena.fog = new THREE.FogExp2(0x0b0e14, 0.016);

  const cam = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, 0.1, 260);

  // ---------------- texturas PBR (Poly Haven, CC0) ----------------
  const tl = new THREE.TextureLoader();
  let texNor = null, texRough = null, texDif = null;
  try {
    [texNor, texRough, texDif] = await Promise.all([
      tl.loadAsync('img/texturas/lacquered_cherry_wood_nor_gl.jpg'),
      tl.loadAsync('img/texturas/lacquered_cherry_wood_rough.jpg'),
      tl.loadAsync('img/texturas/lacquered_cherry_wood_diffuse.jpg'),
    ]);
    for (const t of [texNor, texRough, texDif]) {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(4, 4);
      t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    }
    texNor.colorSpace = THREE.NoColorSpace;
    console.log('[escena] texturas', texDif.image ? texDif.image.width + 'x' + texDif.image.height : 'sin imagen');
  } catch (e) {
    console.warn('[escena] sin texturas:', e.message);
  }

  // ---------------- suelo ----------------
  let texSuelo = null;
  if (texNor) {
    texSuelo = texNor.clone();
    texSuelo.repeat.set(26, 26);
    texSuelo.needsUpdate = true;
  }
  const suelo = new THREE.Mesh(
    new THREE.CircleGeometry(90, 96),
    new THREE.MeshStandardMaterial({
      color: 0x171d28, roughness: 0.9, metalness: 0.06,
      normalMap: texSuelo, normalScale: new THREE.Vector2(0.25, 0.25),
    })
  );
  suelo.rotation.x = -Math.PI / 2;
  suelo.receiveShadow = true;
  escena.add(suelo);

  const halo = new THREE.Mesh(
    new THREE.CircleGeometry(7.5, 64),
    new THREE.MeshBasicMaterial({ color: 0xff3b5c, transparent: true, opacity: 0.055, depthWrite: false })
  );
  halo.rotation.x = -Math.PI / 2;
  halo.position.set(3.6, 0.01, 0);
  escena.add(halo);

  // ---------------- torii ----------------
  const torii = new THREE.Group();
  const laca = new THREE.MeshStandardMaterial({
    color: 0xff8f86, roughness: 0.44, metalness: 0.1,
    map: texDif, normalMap: texNor, roughnessMap: texRough,
    normalScale: new THREE.Vector2(2.0, 2.0),
  });
  const negro = new THREE.MeshStandardMaterial({ color: 0x10131a, roughness: 0.55, metalness: 0.35 });
  const piedra = new THREE.MeshStandardMaterial({ color: 0x2b313d, roughness: 0.96, metalness: 0.02 });

  const ALTO = 5.0, SEP = 2.35;

  for (const s of [-1, 1]) {
    const x = s * SEP;
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.29, ALTO, 28), laca);
    p.position.set(x, ALTO / 2, 0);
    p.rotation.z = s * 0.045;
    p.castShadow = true;
    p.receiveShadow = true;
    torii.add(p);

    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.52, 0.36, 24), piedra);
    b.position.set(x, 0.18, 0);
    b.castShadow = true;
    b.receiveShadow = true;
    torii.add(b);

    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.26, 24), negro);
    c.position.set(x, 1.05, 0);
    c.castShadow = true;
    torii.add(c);
  }

  // kasagi: 5 tramos con curvatura (sube en los extremos)
  const kasagi = new THREE.Group();
  const tramos = [
    { w: 2.6, x: 0.0, y: 0.00, r: 0 },
    { w: 2.1, x: -2.32, y: 0.055, r: 0.030 },
    { w: 2.1, x: 2.32, y: 0.055, r: -0.030 },
    { w: 1.1, x: -3.86, y: 0.185, r: 0.075 },
    { w: 1.1, x: 3.86, y: 0.185, r: -0.075 },
  ];
  for (const t of tramos) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(t.w, 0.28, 0.62), laca);
    m.position.set(t.x, t.y, 0);
    m.rotation.z = t.r;
    m.castShadow = true;
    kasagi.add(m);
  }
  kasagi.position.y = ALTO + 0.10;
  torii.add(kasagi);

  const shimaki = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.24, 0.46), laca);
  shimaki.position.y = ALTO - 0.22;
  shimaki.castShadow = true;
  torii.add(shimaki);

  const nuki = new THREE.Mesh(new THREE.BoxGeometry(5.9, 0.26, 0.34), laca);
  nuki.position.y = ALTO - 1.42;
  nuki.castShadow = true;
  torii.add(nuki);

  for (const s of [-1, 1]) {
    const cuna = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.5, 0.2), negro);
    cuna.position.set(s * (SEP - 0.12), ALTO - 1.42, 0);
    cuna.castShadow = true;
    torii.add(cuna);
  }

  const placa = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.92, 0.18), negro);
  placa.position.set(0, ALTO - 0.72, 0);
  placa.castShadow = true;
  torii.add(placa);

  // contorno neón
  const contorno = new THREE.LineBasicMaterial({ color: 0xf5c518, transparent: true, opacity: 0.42 });
  torii.traverse((o) => {
    if (o.isMesh) {
      const l = new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 35), contorno);
      l.position.copy(o.position);
      l.rotation.copy(o.rotation);
      o.parent.add(l);
    }
  });

  torii.position.x = 3.6;
  escena.add(torii);

  // ---------------- luces ----------------
  escena.add(new THREE.HemisphereLight(0x93a4c4, 0x0a0c11, 0.75));

  const clave = new THREE.DirectionalLight(0xfff1dd, 3.4);
  clave.position.set(-7, 7.5, 13);
  clave.castShadow = true;
  clave.shadow.mapSize.set(2048, 2048);
  clave.shadow.camera.near = 1;
  clave.shadow.camera.far = 46;
  clave.shadow.camera.left = -12;
  clave.shadow.camera.right = 12;
  clave.shadow.camera.top = 12;
  clave.shadow.camera.bottom = -12;
  clave.shadow.bias = -0.0009;
  clave.shadow.normalBias = 0.025;
  escena.add(clave);

  const rimRojo = new THREE.DirectionalLight(0xff3b5c, 3.6);
  rimRojo.position.set(10, 3.2, -8);
  escena.add(rimRojo);

  const rimFrio = new THREE.DirectionalLight(0x7fb0ff, 0.85);
  rimFrio.position.set(-9, 2.5, -9);
  escena.add(rimFrio);

  // ---------------- pétalos ----------------
  const N = 240;
  const pos = new Float32Array(N * 3), vel = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 32;
    pos[i * 3 + 1] = Math.random() * 14;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 32;
    vel[i] = 0.15 + Math.random() * 0.45;
  }
  const geoP = new THREE.BufferGeometry();
  geoP.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const petalos = new THREE.Points(geoP, new THREE.PointsMaterial({
    color: 0xff9aad, size: 0.06, transparent: true, opacity: 0.5, depthWrite: false, sizeAttenuation: true,
  }));
  escena.add(petalos);

  // ---------------- cámara: una curva, un escritor ----------------
  const centro = new THREE.Vector3(3.0, 2.35, 0);
  const curva = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.4, 3.0, 15.5),
    new THREE.Vector3(2.6, 3.1, 13.2),
    new THREE.Vector3(7.8, 3.4, 10.4),
    new THREE.Vector3(11.2, 3.2, 4.6),
    new THREE.Vector3(9.4, 2.9, -2.2),
    new THREE.Vector3(4.2, 2.7, -4.0),
  ], false, 'centripetal', 0.5);

  let actual = 0, objetivo = 0;

  const progreso = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    return h > 0 ? Math.min(1, Math.max(0, scrollY / h)) : 0;
  };

  let vivo = true;
  new IntersectionObserver((e) => { vivo = e[0].isIntersecting; }, { threshold: 0 }).observe(canvas);
  addEventListener('resize', () => {
    cam.aspect = innerWidth / innerHeight;
    cam.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(innerWidth, innerHeight, false);
  });

  // parallax suave con el ratón (solo añade un offset; la curva sigue siendo el único escritor)
  let mx = 0, my = 0, px = 0, py = 0;
  addEventListener('pointermove', (e) => {
    mx = e.clientX / innerWidth - 0.5;
    my = e.clientY / innerHeight - 0.5;
  }, { passive: true });

  let t0 = performance.now(), acum = 0;
  function frame(ahora) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (ahora - t0) / 1000);
    t0 = ahora; acum += dt;
    if (!vivo || document.hidden) return;

    objetivo = progreso();
    const vis = Math.max(0, 1 - objetivo * 9);
    canvas.style.opacity = vis.toFixed(3);
    if (vis <= 0) return;

    actual += (objetivo - actual) * Math.min(1, dt * 3.0);
    const t = Math.min(1, actual / 0.20);
    curva.getPointAt(t, cam.position);
    px += (mx - px) * Math.min(1, dt * 2.2);
    py += (my - py) * Math.min(1, dt * 2.2);
    cam.position.x += px * 0.6;
    cam.position.y -= py * 0.32;
    cam.lookAt(centro);

    const arr = geoP.attributes.position.array;
    for (let i = 0; i < N; i++) {
      arr[i * 3 + 1] -= vel[i] * dt;
      if (arr[i * 3 + 1] < 0) arr[i * 3 + 1] = 14;
      arr[i * 3] += Math.sin(acum * 0.5 + i) * dt * 0.1;
    }
    geoP.attributes.position.needsUpdate = true;

    halo.material.opacity = 0.045 + Math.sin(acum * 0.9) * 0.012;

    renderer.render(escena, cam);
  }
  requestAnimationFrame(frame);

  new MutationObserver(() => {
    const dia = document.documentElement.dataset.tema === 'dia';
    escena.fog.color.setHex(dia ? 0xf0e8d8 : 0x0b0e14);
    suelo.material.color.setHex(dia ? 0xe7ddcb : 0x171d28);
    canvas.style.background = 'none';
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });

  setTimeout(() => { window.__escenaLista = true; }, 1200);
  console.log('[escena v30.1] torii con kasagi curvo · suelo visible · 3 luces (1 sombra) · curva única');
}
