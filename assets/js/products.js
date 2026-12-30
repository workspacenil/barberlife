/* ============================================================
   BARBER LIFE — productes en primer pla (three.js)
   ============================================================ */
(function () {
  var canvas = document.getElementById('gl');
  if (!canvas || !window.THREE) return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var section = document.getElementById('productes');
  var stage = document.getElementById('stage');
  var capTag = document.getElementById('capTag');
  var capName = document.getElementById('capName');
  var capText = document.getElementById('capText');
  var capOpen = document.getElementById('capOpen');
  var capWrap = document.getElementById('cap');
  var dotsWrap = document.getElementById('dots');
  var hint = document.getElementById('hint');

  var T = {
    ca: {
      drag: 'Arrossega per girar · toca un producte',
      dragOn: 'Arrossega per girar · roda per apropar',
      open: 'Mirar de prop', close: 'Tornar',
      p1t: 'Cera', p1n: 'STMNT Matte Paste', p1x: "Cera d'acabat mat, fixació forta i sense brillantor. 100 ml.",
      p2t: 'Esprai', p2n: 'Nirvel Basic Agua Marina', p2x: 'Agua de modelaje: textura i moviment sense apelmassar. 500 ml.',
      p3t: 'Volum', p3n: 'Schwarzkopf OSiS+ Dust It', p3x: 'Pólvores matificants de volum: una mica al clatell i el cabell agafa cos. 10 g.',
      p4t: 'Eines', p4n: 'Pinça texturitzadora', p4x: "Per donar textura i aixecar l'arrel sense marcar el cabell."
    },
    es: {
      drag: 'Arrastra para girar · toca un producto',
      dragOn: 'Arrastra para girar · rueda para acercar',
      open: 'Ver de cerca', close: 'Volver',
      p1t: 'Cera', p1n: 'STMNT Matte Paste', p1x: 'Cera de acabado mate, fijación fuerte y sin brillo. 100 ml.',
      p2t: 'Espray', p2n: 'Nirvel Basic Agua Marina', p2x: 'Agua de modelaje: textura y movimiento sin apelmazar. 500 ml.',
      p3t: 'Volumen', p3n: 'Schwarzkopf OSiS+ Dust It', p3x: 'Polvos matificantes de volumen: un poco en la nuca y el pelo coge cuerpo. 10 g.',
      p4t: 'Herramientas', p4n: 'Pinza texturizadora', p4x: 'Para dar textura y levantar la raíz sin marcar el pelo.'
    },
    en: {
      drag: 'Drag to spin · tap a product',
      dragOn: 'Drag to spin · scroll to zoom',
      open: 'Look closer', close: 'Back',
      p1t: 'Wax', p1n: 'STMNT Matte Paste', p1x: 'Matte paste, strong hold, no shine. 100 ml.',
      p2t: 'Spray', p2n: 'Nirvel Basic Agua Marina', p2x: 'Modelling water: texture and movement without stiffness. 500 ml.',
      p3t: 'Volume', p3n: 'Schwarzkopf OSiS+ Dust It', p3x: 'Matte volume powder: a little at the crown and the hair gains body. 10 g.',
      p4t: 'Tools', p4n: 'Texture clip', p4x: 'For texture and root lift without leaving marks.'
    }
  };

  var PRODUCTS = [
    { id: 'p1', build: buildJar },
    { id: 'p2', build: buildSpray },
    { id: 'p3', build: buildShaker },
    { id: 'p4', build: buildClip }
  ];

  var renderer, scene, camera, root, groups = [], clock, raf = null;
  var lockP = null;
  var progress = 0, targetProgress = 0, focus = -1, dragging = false, lastX = 0, lastY = 0;
  var spinVel = 0, lang = window.BL_LANG || 'ca';

  /* ---------------- textures ---------------- */
  var loader = new THREE.TextureLoader();
  function tex(url, opts) {
    var t = loader.load(url);
    t.anisotropy = 8;
    if (opts && opts.srgb) t.encoding = THREE.sRGBEncoding;
    return t;
  }


  /* ---------------- label textures (drawn, not photographed) ---------------- */
  function labelTex(w, h, draw) {
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    var x = c.getContext('2d');
    draw(x, w, h);
    var t = new THREE.CanvasTexture(c);
    t.anisotropy = 8;
    t.encoding = THREE.sRGBEncoding;
    t.wrapS = THREE.ClampToEdgeWrapping;
    t.wrapT = THREE.ClampToEdgeWrapping;
    t.generateMipmaps = false;
    t.minFilter = THREE.LinearFilter;
    return t;
  }
  function spaced(ctx, txt, cx, cy, font, fill, track) {
    ctx.font = font; ctx.fillStyle = fill; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    if ('letterSpacing' in ctx) ctx.letterSpacing = track + 'px';
    var w = ctx.measureText(txt).width;
    ctx.fillText(txt, cx - w / 2, cy);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  }
  function stmntTex() {
    return labelTex(2048, 300, function (c, w, h) {
      c.fillStyle = '#111113'; c.fillRect(0, 0, w, h);
      var g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, 'rgba(255,255,255,.05)'); g.addColorStop(0.5, 'rgba(0,0,0,0)');
      g.addColorStop(1, 'rgba(0,0,0,.35)');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.fillStyle = '#C39A5C'; c.fillRect(0, 26, w, 3); c.fillRect(0, h - 29, w, 3);
      spaced(c, 'STMNT', w / 2, h * 0.44, 'bold 148px Helvetica, Arial, sans-serif', '#F2EADA', 30);
      spaced(c, 'MATTE PASTE', w / 2, h * 0.74, 'bold 42px Helvetica, Arial, sans-serif', '#BFB3A0', 20);
      spaced(c, '100 ml', w * 0.885, h * 0.5, 'bold 34px Helvetica, Arial, sans-serif', '#8E8779', 2);
      spaced(c, 'STMNT', w * 0.115, h * 0.5, 'bold 34px Helvetica, Arial, sans-serif', '#8E8779', 2);
    });
  }
  function nirvelTex() {
    return labelTex(960, 600, function (c, w, h) {
      c.fillStyle = '#F4F1E9'; c.fillRect(0, 0, w, h);
      c.strokeStyle = '#141416'; c.lineWidth = 10; c.strokeRect(18, 18, w - 36, h - 36);
      spaced(c, 'nirvel', w / 2, h * 0.26, 'bold 210px Helvetica, Arial, sans-serif', '#111114', -6);
      spaced(c, 'BASIC', w / 2, h * 0.43, 'bold 62px Helvetica, Arial, sans-serif', '#111114', 26);
      c.fillStyle = '#111114'; c.fillRect(w * 0.18, h * 0.54, w * 0.64, 3);
      spaced(c, 'AGUA MARINA', w / 2, h * 0.65, 'bold 56px Helvetica, Arial, sans-serif', '#1b1b1e', 8);
      spaced(c, 'AGUA DE MODELAJE', w / 2, h * 0.77, 'bold 30px Helvetica, Arial, sans-serif', '#6c6a63', 6);
      spaced(c, '500 ml', w / 2, h * 0.87, 'bold 34px Helvetica, Arial, sans-serif', '#1b1b1e', 4);
    });
  }
  function osisTex() {
    return labelTex(2048, 400, function (c, w, h) {
      c.fillStyle = "#661010"; c.fillRect(0, 0, w, h);
      var g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, 'rgba(255,255,255,.07)'); g.addColorStop(0.55, 'rgba(0,0,0,0)');
      g.addColorStop(1, 'rgba(0,0,0,.3)');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      spaced(c, 'TEXTURE', w / 2, h * 0.3, 'bold 44px Helvetica, Arial, sans-serif', '#FBE9E7', 24);
      spaced(c, 'DUST IT', w / 2, h * 0.52, 'bold 168px Helvetica, Arial, sans-serif', '#FFFFFF', 14);
      spaced(c, 'MATTE VOLUME POWDER · 10 g', w / 2, h * 0.74, 'bold 34px Helvetica, Arial, sans-serif', '#FBE9E7', 6);
      spaced(c, 'OSiS+', w * 0.9, h * 0.5, 'bold 60px Helvetica, Arial, sans-serif', '#F6D9D6', 4);
    });
  }

  /* ---------------- materials ---------------- */
  function plastic(color, rough, clear) {
    return new THREE.MeshPhysicalMaterial({
      color: color, roughness: rough, metalness: 0.0,
      clearcoat: clear === undefined ? 0.55 : clear, clearcoatRoughness: 0.32
    });
  }
  var MAT = {
    black: function () { return plastic(0x08080A, 0.7, 0.12); },
    blackSoft: function () { return plastic(0x121214, 0.68, 0.1); },
    red: function () { return plastic(0x1C0202, 0.95, 0.02); },
    brass: function () {
      return new THREE.MeshStandardMaterial({ color: 0xC39A5C, metalness: 0.95, roughness: 0.28 });
    }
  };

  /* ---------------- geometry helpers ---------------- */
  function lathe(pts, seg) {
    var v = pts.slice().reverse().map(function (p) { return new THREE.Vector2(p[0], p[1]); });
    return new THREE.LatheGeometry(v, seg || 64);
  }
  function labelMesh(map, radius, height, y, theta, arc, extra) {
    var mat = new THREE.MeshPhysicalMaterial({
      map: map, roughness: 0.58, metalness: 0.0, clearcoat: 0.05, clearcoatRoughness: 0.5,
      envMapIntensity: 0.18,
      transparent: !!(extra && extra.transparent)
    });
    var g = new THREE.CylinderGeometry(radius, radius, height, 72, 1, true, theta, arc);
    var m = new THREE.Mesh(g, mat);
    m.position.y = y;
    return m;
  }

  /* ---------------- products ---------------- */
  function buildJar() {
    var g = new THREE.Group();
    var body = new THREE.Mesh(new THREE.CylinderGeometry(0.94, 0.92, 0.58, 72), MAT.black());
    body.position.y = 0.29;
    body.castShadow = true; body.receiveShadow = true;
    g.add(body);

    var lid = new THREE.Mesh(new THREE.CylinderGeometry(0.97, 0.97, 0.26, 72), plastic(0x0A0A0C, 0.66, 0.08));
    lid.position.y = 0.71;
    lid.castShadow = true; lid.receiveShadow = true;
    g.add(lid);

    var top = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.02, 72), MAT.blackSoft());
    top.position.y = 0.845;
    g.add(top);

    var rim = new THREE.Mesh(new THREE.TorusGeometry(0.965, 0.014, 8, 72), MAT.black());
    rim.rotation.x = Math.PI / 2; rim.position.y = 0.842;
    g.add(rim);

    var seam = new THREE.Mesh(new THREE.TorusGeometry(0.975, 0.008, 8, 72), MAT.brass());
    seam.rotation.x = Math.PI / 2; seam.position.y = 0.585;
    g.add(seam);

    var lab = labelMesh(stmntTex(), 0.944, 0.40, 0.29, -1.45, 2.9);
    g.add(lab);

    g.userData.h = 0.86;
    return g;
  }

  function buildSpray() {
    var g = new THREE.Group();

    var prof = [
      [0.00, 0.00], [0.30, 0.00], [0.40, 0.012], [0.445, 0.05], [0.455, 0.10],
      [0.455, 0.90], [0.452, 1.12], [0.435, 1.24], [0.395, 1.34], [0.335, 1.42],
      [0.265, 1.48], [0.195, 1.515], [0.155, 1.53], [0.15, 1.60]
    ].map(function (p) { return new THREE.Vector2(p[0], p[1]); });
    var body = new THREE.Mesh(new THREE.LatheGeometry(prof, 96), MAT.black());
    body.castShadow = true; body.receiveShadow = true;
    g.add(body);

    var collar = new THREE.Mesh(new THREE.CylinderGeometry(0.162, 0.168, 0.11, 48), plastic(0x0D0D10, 0.62, 0.12));
    collar.position.y = 1.65; collar.castShadow = true; g.add(collar);

    var ring = new THREE.Mesh(new THREE.TorusGeometry(0.163, 0.011, 8, 48), MAT.blackSoft());
    ring.rotation.x = Math.PI / 2; ring.position.y = 1.705; g.add(ring);

    var stem = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.09, 24), MAT.blackSoft());
    stem.position.y = 1.75; g.add(stem);

    var head = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.135, 0.155, 40), plastic(0x0A0A0C, 0.55, 0.3));
    head.position.y = 1.855; head.castShadow = true; g.add(head);

    var capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.125, 0.035, 40), plastic(0x0A0A0C, 0.5, 0.35));
    capTop.position.y = 1.948; g.add(capTop);

    var nose = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.062, 0.05, 28), MAT.blackSoft());
    nose.rotation.x = Math.PI / 2; nose.position.set(0, 1.862, 0.135); g.add(nose);

    var hole = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.02, 16), new THREE.MeshBasicMaterial({ color: 0x000000 }));
    hole.rotation.x = Math.PI / 2; hole.position.set(0, 1.862, 0.163); g.add(hole);

    var trigger = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.20, 0.06), plastic(0x0A0A0C, 0.6, 0.2));
    trigger.position.set(0, 1.735, 0.10); trigger.rotation.x = 0.16; trigger.castShadow = true; g.add(trigger);

    var lab = labelMesh(nirvelTex(), 0.462, 0.46, 0.72, -0.75, 1.5);
    g.add(lab);

    g.userData.h = 1.97;
    return g;
  }

  function buildShaker() {
    var g = new THREE.Group();
    var body = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.64, 1.42, 64), MAT.red());
    body.position.y = 0.71;
    body.castShadow = true; body.receiveShadow = true;
    g.add(body);

    var lab = labelMesh(osisTex(), 0.632, 0.62, 0.78, -1.4, 2.8);
    g.add(lab);

    var cap = new THREE.Mesh(new THREE.CylinderGeometry(0.61, 0.61, 0.26, 64), MAT.red());
    cap.position.y = 1.55; cap.castShadow = true; g.add(cap);

    var lip = new THREE.Mesh(new THREE.TorusGeometry(0.61, 0.02, 8, 64), MAT.red());
    lip.rotation.x = Math.PI / 2; lip.position.y = 1.68; g.add(lip);

    g.userData.h = 1.7;
    return g;
  }

  function buildClip() {
    var g = new THREE.Group();
    var map = tex('assets/img/products/clip_cut.png', { srgb: true });
    var mat = new THREE.MeshPhysicalMaterial({
      map: map, transparent: true, alphaTest: 0.35, roughness: 0.3,
      metalness: 0.6, color: 0xc8ccd2, side: THREE.DoubleSide
    });
    var geo = new THREE.PlaneGeometry(1.5, 1.73);
    [-0.02, 0.02].forEach(function (z) {
      var p = new THREE.Mesh(geo, mat);
      p.position.z = z; p.castShadow = true;
      g.add(p);
    });
    g.rotation.set(0.15, -0.5, 0.1);
    g.userData.h = 1.6;
    return g;
  }

  /* ---------------- environment ---------------- */
  function makeEnv() {
    var c = document.createElement('canvas');
    c.width = 512; c.height = 256;
    var ctx = c.getContext('2d');
    var grd = ctx.createLinearGradient(0, 0, 0, 256);
    grd.addColorStop(0, '#141417');
    grd.addColorStop(0.42, '#2a2a2f');
    grd.addColorStop(0.5, '#8a7351');
    grd.addColorStop(0.58, '#1d1d20');
    grd.addColorStop(1, '#060607');
    ctx.fillStyle = grd; ctx.fillRect(0, 0, 512, 256);
    var g2 = ctx.createRadialGradient(150, 90, 10, 150, 90, 150);
    g2.addColorStop(0, 'rgba(255,240,215,.55)');
    g2.addColorStop(1, 'rgba(255,240,215,0)');
    ctx.fillStyle = g2; ctx.fillRect(0, 0, 512, 256);
    var t = new THREE.CanvasTexture(c);
    t.mapping = THREE.EquirectangularReflectionMapping;
    var pmrem = new THREE.PMREMGenerator(renderer);
    var env = pmrem.fromEquirectangular(t).texture;
    pmrem.dispose(); t.dispose();
    return env;
  }

  /* ---------------- setup ---------------- */
  function init() {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.86;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    scene = new THREE.Scene();
    scene.environment = makeEnv();

    camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 0.98, 7.9);
    camera.lookAt(0, 0.8, 0);

    var key = new THREE.DirectionalLight(0xfff3e2, 1.6);
    key.position.set(2.6, 5.2, 3.4);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 1; key.shadow.camera.far = 18;
    key.shadow.camera.left = -4; key.shadow.camera.right = 4;
    key.shadow.camera.top = 4; key.shadow.camera.bottom = -2;
    key.shadow.radius = 3; key.shadow.bias = -0.0008;
    scene.add(key);

    var fill = new THREE.DirectionalLight(0x9fb4ff, 0.35);
    fill.position.set(-4, 2.4, 1.6);
    scene.add(fill);

    var rim = new THREE.DirectionalLight(0xffd9a8, 1.0);
    rim.position.set(-1.5, 3.2, -4.5);
    scene.add(rim);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x0b0b0d, 0.22));

    var floor = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 40),
      new THREE.ShadowMaterial({ color: 0x000000, opacity: 0.42 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    var glow = new THREE.Mesh(
      new THREE.CircleGeometry(2.4, 48),
      new THREE.MeshBasicMaterial({ color: 0xC39A5C, transparent: true, opacity: 0.07 })
    );
    glow.rotation.x = -Math.PI / 2; glow.position.y = 0.002;
    scene.add(glow);

    root = new THREE.Group();
    scene.add(root);

    PRODUCTS.forEach(function (p, i) {
      var g = p.build();
      g.userData.index = i;
      g.position.set(i * 3.2, 0, 0);
      root.add(g);
      groups.push(g);
    });

    clock = new THREE.Clock();
    resize();
    /* the sticky stage has no final height until styles + fonts settle */
    requestAnimationFrame(resize);
    window.addEventListener('load', resize);
    if (window.ResizeObserver) { try { new ResizeObserver(resize).observe(stage); } catch (e) {} }
    renderCaption(0);
    buildDots();
    bindEvents();
    tick();
  }

  /* ---------------- layout ---------------- */
  function resize() {
    var w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    var asp = w / h;
    camera.position.z = asp < 1.15 ? Math.min(13.5, 1.42 / (0.268 * asp)) : 7.9;
    camera.updateProjectionMatrix();
  }

  /* ---------------- scroll → parade ---------------- */
  function sectionProgress() {
    var rect = section.getBoundingClientRect();
    var total = section.offsetHeight - window.innerHeight;
    if (total <= 0) return 0;
    var p = (-rect.top) / total;
    return Math.max(0, Math.min(1, p));
  }

  window.__bl = function () { return { p: +progress.toFixed(3), tp: +targetProgress.toFixed(3), xs: groups.map(function (g) { return +g.position.x.toFixed(2); }), cap: capName ? capName.textContent : '', scrollY: Math.round(window.scrollY), top: Math.round(section.getBoundingClientRect().top), h: section.offsetHeight }; };

  window.__bljump = function (p) {
    focus = -1; progress = p; targetProgress = p;
    var n = groups.length - 1;
    groups.forEach(function (g, i) { g.position.x = (i - p * n) * 3.2; g.rotation.x = 0; });
    renderCaption(Math.round(p * n));
    renderer.render(scene, camera);
    return true;
  };

  window.__blfocus = function (i) { openFocus(i); return true; };

  function currentIndex() {
    return Math.round(progress * (groups.length - 1));
  }

  function renderCaption(i) {
    var pack = T[lang] || T.ca;
    var key = 'p' + (i + 1);
    if (capTag) capTag.textContent = pack[key + 't'];
    if (capName) capName.textContent = pack[key + 'n'];
    if (capText) capText.textContent = pack[key + 'x'];
    if (dotsWrap) {
      Array.prototype.forEach.call(dotsWrap.children, function (d, k) {
        d.classList.toggle('is-on', k === i);
      });
    }
  }

  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    groups.forEach(function (_, i) {
      var b = document.createElement('button');
      b.className = 'stage__dot' + (i === 0 ? ' is-on' : '');
      b.setAttribute('aria-label', 'Producte ' + (i + 1));
      b.addEventListener('click', function () {
        var base = section.getBoundingClientRect().top + window.scrollY;
        var top = base + (section.offsetHeight - window.innerHeight) * (i / (groups.length - 1));
        window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
      });
      dotsWrap.appendChild(b);
    });
  }

  /* ---------------- interaction ---------------- */
  var ray = new THREE.Raycaster();
  var pointer = new THREE.Vector2();

  function hit(event) {
    var r = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = -((event.clientY - r.top) / r.height) * 2 + 1;
    ray.setFromCamera(pointer, camera);
    var hits = ray.intersectObjects(groups, true);
    if (!hits.length) return -1;
    var o = hits[0].object;
    while (o && o.userData.index === undefined) o = o.parent;
    return o ? o.userData.index : -1;
  }

  function bindEvents() {
    window.addEventListener('resize', function () { resize(); });

    canvas.addEventListener('pointerdown', function (e) {
      dragging = true; lastX = e.clientX; lastY = e.clientY;
      canvas.classList.add('is-drag');
      canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
    });
    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      var g = groups[focus >= 0 ? focus : currentIndex()];
      if (!g) return;
      g.rotation.y += dx * 0.008;
      g.rotation.x = Math.max(-0.4, Math.min(0.5, g.rotation.x + dy * 0.004));
      spinVel = dx * 0.008;
    });
    window.addEventListener('pointerup', function () {
      dragging = false; canvas.classList.remove('is-drag');
    });

    canvas.addEventListener('click', function (e) {
      if (Math.abs(spinVel) > 0.05) return;
      var i = hit(e);
      if (i >= 0 && i !== focus) openFocus(i);
    });

    canvas.addEventListener('wheel', function (e) {
      if (focus < 0) return;
      e.preventDefault();
      var g = groups[focus];
      var s = g.scale.x + (e.deltaY > 0 ? -0.06 : 0.06);
      s = Math.max(0.7, Math.min(1.7, s));
      g.scale.setScalar(s);
    }, { passive: false });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && focus >= 0) closeFocus();
    });

    if (capOpen) capOpen.addEventListener('click', function () { openFocus(currentIndex()); });

    document.addEventListener('bl:lang', function (e) {
      lang = e.detail || 'ca';
      renderCaption(focus >= 0 ? focus : currentIndex());
      if (capOpen) capOpen.textContent = focus >= 0 ? (T[lang] || T.ca).close : (T[lang] || T.ca).open;
      if (hint) hint.textContent = focus >= 0 ? (T[lang] || T.ca).dragOn : (T[lang] || T.ca).drag;
    });
  }

  function openFocus(i) {
    focus = i;
    if (stage) stage.classList.add('is-focus');
    if (capOpen) capOpen.textContent = (T[lang] || T.ca).close;
    if (hint) hint.textContent = (T[lang] || T.ca).dragOn;
    renderCaption(i);
    groups.forEach(function (g, k) {
      g.userData.targetX = (k - i) * 3.2;
    });
  }

  function closeFocus() {
    focus = -1;
    if (stage) stage.classList.remove('is-focus');
    if (capOpen) capOpen.textContent = (T[lang] || T.ca).open;
    if (hint) hint.textContent = (T[lang] || T.ca).drag;
    groups.forEach(function (g) { g.scale.setScalar(1); });
  }

  /* ---------------- loop ---------------- */
  var lastCaption = -1;

  function tick() {
    raf = requestAnimationFrame(tick);
    if ((tick.n = (tick.n || 0) + 1) % 30 === 0) {
      if (stage.clientWidth !== renderer.domElement.width || stage.clientHeight !== renderer.domElement.height) resize();
    }
    var t = clock.getElapsedTime();
    var dt = Math.min(0.05, t - (tick.last || t)); tick.last = t;

    if (lockP !== null) { progress = targetProgress = lockP; }
    else if (focus < 0) {
      targetProgress = sectionProgress();
      progress += (targetProgress - progress) * Math.min(1, dt * 7);
    }

    var i0 = focus >= 0 ? focus : Math.round(progress * (groups.length - 1));
    if (i0 !== lastCaption) { lastCaption = i0; renderCaption(i0); }

    groups.forEach(function (g, i) {
      var baseX = focus >= 0 ? (i - focus) * 3.2 : -progress * (groups.length - 1) * 3.2 + i * 3.2;
      g.position.x += (baseX - g.position.x) * Math.min(1, dt * (focus >= 0 ? 8 : 11));

      var dist = Math.abs(g.position.x) / 3.2;
      var near = Math.max(0, 1 - dist);
      var bob = reduce ? 0 : Math.sin(t * 0.9 + i * 1.7) * 0.035;
      g.position.y = bob + near * 0.04;

      if (!dragging) {
        if (Math.abs(spinVel) > 0.001) {
          g.rotation.y += spinVel * 0.5;
          spinVel *= 0.92;
        } else if (!reduce) {
          var sway = Math.sin(t * 0.4 + i * 1.7) * 0.5;
          g.rotation.y += (sway - g.rotation.y) * Math.min(1, dt * 1.5);
        }
        if (focus < 0) g.rotation.x += (0 - g.rotation.x) * 0.06;
      }

      var s = 1 + near * 0.18;
      if (focus >= 0 && i === focus) s = Math.max(g.scale.x, 1.18);
      else if (focus < 0) g.scale.setScalar(s);

      g.visible = (focus < 0 || i === focus) && Math.abs(g.position.x) < 9;
    });

    var wide = stage.clientWidth > 820;
    var tx = wide ? 0.62 : 0;
    camera.position.x += (0 - camera.position.x) * 0.1;
    camera.lookAt(tx, wide ? 0.88 : 0.62, 0);
    renderer.render(scene, camera);
  }

  function deepLink() {
    var q = new URLSearchParams(location.search);
    if (!q.has('p') || !groups.length) return;
    var v = Math.max(0, Math.min(1, parseFloat(q.get('p')) || 0));
    var total = section.offsetHeight - window.innerHeight;
    window.scrollTo(0, section.getBoundingClientRect().top + window.scrollY + total * v);
    focus = -1; lockP = v; progress = v; targetProgress = v;
    groups.forEach(function (g, i) { g.position.x = (i - v * (groups.length - 1)) * 3.2; });
    renderCaption(Math.round(v * (groups.length - 1)));
    renderer.render(scene, camera);
  }

  window.addEventListener('wheel', function () { lockP = null; }, { passive: true });
  window.addEventListener('touchstart', function () { lockP = null; }, { passive: true });

  try {
    init();
    deepLink();
  } catch (err) {
    if (section) section.classList.add('no-gl');
    if (raf) cancelAnimationFrame(raf);
  }
})();
