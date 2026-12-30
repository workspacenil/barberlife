/* BARBER LIFE — idiomas, visor 3D y animaciones de scroll */
(function () {
  'use strict';

  /* ============================================================
     1. TEXTOS — ca / es / en
     ============================================================ */
  var I18N = {
    ca: {
      title: 'Barber Life · Barberia a Súria',
      desc: 'Barber Life, barberia a Súria. Tall, barba i afaitat a navalla amb l\u2019Olga, la Lady Barber del poble.',
      t: {
        'nav.products':'Productes','nav.services':'Serveis','nav.place':'El local','nav.contact':'Contacte','nav.book':'Demana hora',
        'hero.kicker':'Barberia a Súria · Lady Barber',
        'hero.l1':'La vida és massa curta',
        'hero.l2':'per anar mal pentinat.',
        'hero.sub':'Tall, barba i afaitat a navalla en un espai clar, net i sense presses. Amb l\u2019Olga, que et farà sentir com a casa.',
        'hero.cta1':'Demana hora','hero.cta2':'Veure productes',
        'hero.note':'De dilluns a divendres · 9:00\u201312:30 i 15:00\u201320:00',
        'wall.cap':'El mural de la paret, tal com el trobaràs en entrar',
        'strip.a1':'5,0','strip.a2':'44 ressenyes a Google',
        'strip.b1':'Navalla','strip.b2':'Afaitat tradicional',
        'strip.c1':'Nens','strip.c2':'Benvinguts, sempre',
        'strip.d1':'Centre','strip.d2':'González Solesio, 9',
        'prod.kicker':'Productes','prod.title':'El que tenim a taulell',
        'prod.lead':'Toca un producte i mira\u2019l girar. Els que fem servir cada dia i els que t\u2019emportes a casa.',
        'prod.1.tag':'Cera','prod.1.text':"Cera d'acabat mat, fixació forta i sense brillantor. 100 ml.",
        'prod.2.tag':'Esprai','prod.2.text':'Agua de modelaje: textura i moviment sense apelmassar. 500 ml.',
        'prod.3.tag':'Volum','prod.3.text':'Pólvores matificants de volum: una mica al clatell i el cabell agafa cos. 10 g.',
        'prod.4.tag':'Eines','prod.4.name':'Pinça texturitzadora','prod.4.text':'Per donar textura i aixecar l’arrel sense marcar el cabell.',
        'prod.more.tag':'Aviat','prod.more.name':'El següent producte',
        'prod.more.text':'Estem acabant d\u2019ordenar el taulell. Aquí aniran els altres.',
        'prod.more.name2':'El següent producte','prod.more.text2':'La pinça texturitzant i la resta del taulell, en breu.',
        'prod.open':'Mirar en 3D','prod.hint':'Arrossega o toca per obrir',
        'viewer.drag':'Arrossega per girar','viewer.ask':'Pregunta\u2019ns al local',
        'services.kicker':'Serveis','services.title':'El que fem',
        'services.lead':'Tots els serveis inclouen rentat, acabat i una estona de conversa. Preus i disponibilitat, al local o per telèfon.',
        'services.hint':'Arrossega per veure-ho tot',
        'svc.1.name':'Tall de cabell','svc.1.text':'Clàssic o actual, fet amb temps i amb el que et va bé a tu.','svc.1.meta':'30 min',
        'svc.2.name':'Afaitat a navalla','svc.2.text':'Toalla calenta, navalla i pell cuidada com toca.','svc.2.meta':'30 min',
        'svc.3.name':'Arreglo de barba','svc.3.text':'Perfilar, igualar i deixar-la al seu punt.','svc.3.meta':'20 min',
        'svc.4.name':'Tall infantil','svc.4.text':'Paciència infinita i bon humor assegurats.','svc.4.meta':'25 min',
        'svc.5.name':'Color i tints naturals','svc.5.text':'Cobertura suau, respectant el cabell i el seu temps.','svc.5.meta':'60 min',
        'svc.6.name':'Tractament facial','svc.6.text':'Neteja i massatge per acabar de relaxar-te.','svc.6.meta':'30 min',
        'place.kicker':'El local','place.title':'Un espai clar, net i sense presses.',
        'place.p1':'Parets blanques, maons a la vista i molta llum. Res de presses: aquí es ve a sortir bé.',
        'place.p2':'L\u2019Olga és la Lady Barber del poble. Et talla els cabells, t\u2019afaita, t\u2019espera amb un cafè i té una paciència infinita amb els nens.',
        'place.cta':'Truca\u2019ns',
        'fact.1.k':'Qui','fact.2.k':'On','fact.3.k':'Com','fact.4.k':'Amb nens',
        'fact.3.v':'Navalla, tisores i paciència','fact.4.v':'Sempre benvinguts',
        'contact.kicker':'Horari i contacte','contact.title':'Vine quan vulguis',
        'contact.call':'Truca i reserva',
        'map.where':'Al centre de Súria, a peu de carrer','map.open':'Obre al mapa',
        'rev.kicker':'Ressenyes','rev.title':'El que diu la gent',
        'rev.count':'44 ressenyes a Google','rev.meta':'Google · fa 3 anys',
        'hours.closed':'Tancat',
        'day.mon':'Dilluns','day.tue':'Dimarts','day.wed':'Dimecres','day.thu':'Dijous','day.fri':'Divendres','day.sat':'Dissabte','day.sun':'Diumenge',
        'foot.line':'Carrer de González Solesio, 9 · 08260 Súria',
        'foot.small':'Web feta per Firma Studio'
      }
    },
    es: {
      title: 'Barber Life · Barbería en Súria',
      desc: 'Barber Life, barbería en Súria. Corte, barba y afeitado a navaja con Olga, la Lady Barber del pueblo.',
      t: {
        'nav.products':'Productos','nav.services':'Servicios','nav.place':'El local','nav.contact':'Contacto','nav.book':'Pide cita',
        'hero.kicker':'Barbería en Súria · Lady Barber',
        'hero.l1':'La vida es demasiado corta',
        'hero.l2':'para ir mal peinado.',
        'hero.sub':'Corte, barba y afeitado a navaja en un espacio claro, limpio y sin prisas. Con Olga, que te hará sentir como en casa.',
        'hero.cta1':'Pide cita','hero.cta2':'Ver productos',
        'hero.note':'De lunes a viernes · 9:00\u201312:30 y 15:00\u201320:00',
        'wall.cap':'El mural de la pared, tal y como lo verás al entrar',
        'strip.a1':'5,0','strip.a2':'44 reseñas en Google',
        'strip.b1':'Navaja','strip.b2':'Afeitado tradicional',
        'strip.c1':'Niños','strip.c2':'Bienvenidos, siempre',
        'strip.d1':'Centro','strip.d2':'González Solesio, 9',
        'prod.kicker':'Productos','prod.title':'Lo que tenemos en el mostrador',
        'prod.lead':'Toca un producto y míralo girar. Los que usamos cada día y los que te llevas a casa.',
        'prod.1.tag':'Cera','prod.1.text':'Cera de acabado mate, fijación fuerte y sin brillo. 100 ml.',
        'prod.2.tag':'Espray','prod.2.text':'Agua de modelaje: textura y movimiento sin apelmazar. 500 ml.',
        'prod.3.tag':'Volumen','prod.3.text':'Polvos matificantes de volumen: un poco en la nuca y el pelo coge cuerpo. 10 g.',
        'prod.4.tag':'Herramientas','prod.4.name':'Pinza texturizadora','prod.4.text':'Para dar textura y levantar la raíz sin marcar el pelo.',
        'prod.more.tag':'Pronto','prod.more.name':'El siguiente producto',
        'prod.more.text':'Estamos acabando de ordenar el mostrador. Aquí irán los demás.',
        'prod.more.name2':'El siguiente producto','prod.more.text2':'La pinza texturizante y el resto del mostrador, en breve.',
        'prod.open':'Ver en 3D','prod.hint':'Arrastra o toca para abrir',
        'viewer.drag':'Arrastra para girar','viewer.ask':'Pregúntanos en el local',
        'services.kicker':'Servicios','services.title':'Lo que hacemos',
        'services.lead':'Todos los servicios incluyen lavado, acabado y una buena charla. Precios y disponibilidad, en el local o por teléfono.',
        'services.hint':'Arrastra para verlo todo',
        'svc.1.name':'Corte de pelo','svc.1.text':'Clásico o actual, hecho con tiempo y con lo que te va bien a ti.','svc.1.meta':'30 min',
        'svc.2.name':'Afeitado a navaja','svc.2.text':'Toalla caliente, navaja y piel cuidada como toca.','svc.2.meta':'30 min',
        'svc.3.name':'Arreglo de barba','svc.3.text':'Perfilar, igualar y dejarla en su punto.','svc.3.meta':'20 min',
        'svc.4.name':'Corte infantil','svc.4.text':'Paciencia infinita y buen humor asegurados.','svc.4.meta':'25 min',
        'svc.5.name':'Color y tintes naturales','svc.5.text':'Cobertura suave, respetando el pelo y su tiempo.','svc.5.meta':'60 min',
        'svc.6.name':'Tratamiento facial','svc.6.text':'Limpieza y masaje para acabar de relajarte.','svc.6.meta':'30 min',
        'place.kicker':'El local','place.title':'Un espacio claro, limpio y sin prisas.',
        'place.p1':'Paredes blancas, ladrillo a la vista y mucha luz. Nada de prisas: aquí se viene a salir bien.',
        'place.p2':'Olga es la Lady Barber del pueblo. Te corta el pelo, te afeita, te espera con un café y tiene una paciencia infinita con los niños.',
        'place.cta':'Llámanos',
        'fact.1.k':'Quién','fact.2.k':'Dónde','fact.3.k':'Cómo','fact.4.k':'Con niños',
        'fact.3.v':'Navaja, tijeras y paciencia','fact.4.v':'Siempre bienvenidos',
        'contact.kicker':'Horario y contacto','contact.title':'Ven cuando quieras',
        'contact.call':'Llama y reserva',
        'map.where':'En el centro de Súria, a pie de calle','map.open':'Abrir en el mapa',
        'rev.kicker':'Reseñas','rev.title':'Lo que dice la gente',
        'rev.count':'44 reseñas en Google','rev.meta':'Google · hace 3 años',
        'hours.closed':'Cerrado',
        'day.mon':'Lunes','day.tue':'Martes','day.wed':'Miércoles','day.thu':'Jueves','day.fri':'Viernes','day.sat':'Sábado','day.sun':'Domingo',
        'foot.line':'Calle de González Solesio, 9 · 08260 Súria',
        'foot.small':'Web hecha por Firma Studio'
      }
    },
    en: {
      title: 'Barber Life · Barbershop in Súria',
      desc: 'Barber Life, a barbershop in Súria. Cuts, beards and straight-razor shaves with Olga, the village Lady Barber.',
      t: {
        'nav.products':'Products','nav.services':'Services','nav.place':'The shop','nav.contact':'Contact','nav.book':'Book a chair',
        'hero.kicker':'Barbershop in Súria · Lady Barber',
        'hero.l1':'Life is too short',
        'hero.l2':'to go badly combed.',
        'hero.sub':'Cuts, beards and straight-razor shaves in a bright, clean space with no rush. With Olga, who makes you feel at home.',
        'hero.cta1':'Book a chair','hero.cta2':'See the products',
        'hero.note':'Monday to Friday · 9:00\u201312:30 and 15:00\u201320:00',
        'wall.cap':'The wall mural, exactly as you will see it walking in',
        'strip.a1':'5.0','strip.a2':'44 Google reviews',
        'strip.b1':'Razor','strip.b2':'Traditional shave',
        'strip.c1':'Kids','strip.c2':'Always welcome',
        'strip.d1':'Centre','strip.d2':'González Solesio, 9',
        'prod.kicker':'Products','prod.title':'What we keep on the counter',
        'prod.lead':'Tap a product and spin it. The ones we use every day, and the ones you take home.',
        'prod.1.tag':'Wax','prod.1.text':'Matte paste, strong hold, no shine. 100 ml.',
        'prod.2.tag':'Spray','prod.2.text':'Modelling water: texture and movement without stiffness. 500 ml.',
        'prod.3.tag':'Volume','prod.3.text':'Matte volume powder: a little at the crown and the hair gains body. 10 g.',
        'prod.4.tag':'Tools','prod.4.name':'Texture clip','prod.4.text':'For texture and root lift without leaving marks.',
        'prod.more.tag':'Soon','prod.more.name':'The next one',
        'prod.more.text':'We are still sorting the counter. The rest will land here.',
        'prod.more.name2':'The next one','prod.more.text2':'The texture clip and the rest of the counter, coming soon.',
        'prod.open':'View in 3D','prod.hint':'Drag or tap to open',
        'viewer.drag':'Drag to spin','viewer.ask':'Ask us at the shop',
        'services.kicker':'Services','services.title':'What we do',
        'services.lead':'Every service includes a wash, a finish and a proper chat. Prices and availability, at the shop or by phone.',
        'services.hint':'Drag to see it all',
        'svc.1.name':'Haircut','svc.1.text':'Classic or current, done with time and with what suits you.','svc.1.meta':'30 min',
        'svc.2.name':'Straight-razor shave','svc.2.text':'Hot towel, razor and skin cared for properly.','svc.2.meta':'30 min',
        'svc.3.name':'Beard trim','svc.3.text':'Shaped, evened out and left just right.','svc.3.meta':'20 min',
        'svc.4.name':'Kids\u2019 cut','svc.4.text':'Infinite patience and good humour included.','svc.4.meta':'25 min',
        'svc.5.name':'Colour and natural dyes','svc.5.text':'Soft coverage that respects your hair and its time.','svc.5.meta':'60 min',
        'svc.6.name':'Facial treatment','svc.6.text':'Cleanse and massage to finish the job relaxed.','svc.6.meta':'30 min',
        'place.kicker':'The shop','place.title':'A bright, clean space with no rush.',
        'place.p1':'White walls, exposed brick and plenty of light. No rush: you come here to leave looking right.',
        'place.p2':'Olga is the village Lady Barber. She cuts your hair, shaves you, waits on you with a coffee and has endless patience with kids.',
        'place.cta':'Call us',
        'fact.1.k':'Who','fact.2.k':'Where','fact.3.k':'How','fact.4.k':'With kids',
        'fact.3.v':'Razor, scissors and patience','fact.4.v':'Always welcome',
        'contact.kicker':'Hours and contact','contact.title':'Come whenever you like',
        'contact.call':'Call and book',
        'map.where':'In the centre of Súria, right on the street','map.open':'Open in maps',
        'rev.kicker':'Reviews','rev.title':'What people say',
        'rev.count':'44 Google reviews','rev.meta':'Google · 3 years ago',
        'hours.closed':'Closed',
        'day.mon':'Monday','day.tue':'Tuesday','day.wed':'Wednesday','day.thu':'Thursday','day.fri':'Friday','day.sat':'Saturday','day.sun':'Sunday',
        'foot.line':'Carrer de González Solesio, 9 · 08260 Súria',
        'foot.small':'Site by Firma Studio'
      }
    }
  };

  var LANGS = ['ca', 'es', 'en'];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function applyLang(lang) {
    if (LANGS.indexOf(lang) < 0) lang = 'ca';
    var pack = I18N[lang];
    $$('[data-i18n]').forEach(function (el) {
      var val = pack.t[el.getAttribute('data-i18n')];
      if (typeof val === 'string') el.textContent = val;
    });
    document.documentElement.lang = lang;
    document.title = pack.title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', pack.desc);
    $$('.lang__btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    try { localStorage.setItem('bl-lang', lang); } catch (e) {}
  }

  function initialLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q && LANGS.indexOf(q) >= 0) return q;
    try {
      var saved = localStorage.getItem('bl-lang');
      if (saved && LANGS.indexOf(saved) >= 0) return saved;
    } catch (e) {}
    return 'ca';
  }

  applyLang(initialLang());
  $$('.lang__btn').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
  });

  /* ============================================================
     2. CABECERA
     ============================================================ */
  var top = $('#top'), ticking = false;
  function onScroll() {
    if (top) top.classList.toggle('is-stuck', (window.pageYOffset || 0) > 24);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ============================================================
     3. APARECER
     ============================================================ */
  var reveals = $$('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var sibs = el.parentElement ? $$('.reveal', el.parentElement) : [];
        var idx = sibs.indexOf(el);
        el.style.transitionDelay = (idx > 0 ? Math.min(idx, 5) * 70 : 0) + 'ms';
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ============================================================
     4. ARRASTRAR (servicios y estantería)
     ============================================================ */
  function makeDraggable(el) {
    if (!el) return;
    var down = false, startX = 0, startLeft = 0, moved = false;
    el.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'touch') return;
      down = true; moved = false; startX = e.clientX; startLeft = el.scrollLeft;
      el.classList.add('is-drag');
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      el.scrollLeft = startLeft - dx;
    });
    window.addEventListener('pointerup', function () {
      if (!down) return;
      down = false; el.classList.remove('is-drag');
    });
    el.addEventListener('click', function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);
    el.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') el.scrollBy({ left: 320, behavior: 'smooth' });
      if (e.key === 'ArrowLeft') el.scrollBy({ left: -320, behavior: 'smooth' });
    });
  }
  makeDraggable($('#parade'));
  makeDraggable($('#shelf'));

  /* ============================================================
     5. OBJETOS DE BARBERÍA — bajan al hacer scroll
     ============================================================ */
  var tools = $$('.tool');
  var hero = $('.hero');
  if (tools.length && !reduce) {
    var tTick = false;
    var tScroll = function () {
      if (tTick) return;
      tTick = true;
      requestAnimationFrame(function () {
        var y = window.pageYOffset || 0;
        if (hero && y < hero.offsetHeight * 1.4) {
          tools.forEach(function (el, i) {
            var d = parseFloat(el.dataset.depth || '1');
            var ty = y * 0.22 * d;
            var rot = (y * 0.02 * d) * (i % 2 ? -1 : 1);
            el.style.transform = 'translate3d(0,' + ty.toFixed(1) + 'px,0) rotate(' + rot.toFixed(2) + 'deg)';
          });
        }
        tTick = false;
      });
    };
    window.addEventListener('scroll', tScroll, { passive: true });
    tScroll();
  }

  /* ============================================================
     6. ESTANTERÍA — las tarjetas se mueven con el scroll
     ============================================================ */
  var shelf = $('#shelf');
  if (shelf && !reduce) {
    var cards = $$('.prod', shelf);
    var sTick = false;
    var shelfMove = function () {
      if (sTick) return;
      sTick = true;
      requestAnimationFrame(function () {
        var r = shelf.getBoundingClientRect();
        var vh = window.innerHeight;
        var p = (vh - r.top) / (vh + r.height);     // 0 → 1 al atravesar
        p = Math.max(0, Math.min(1, p));
        cards.forEach(function (c, i) {
          var k = (p - 0.5) * (i % 2 ? 34 : 58);
          c.style.transform = 'translate3d(0,' + k.toFixed(1) + 'px,0)';
        });
        sTick = false;
      });
    };
    window.addEventListener('scroll', shelfMove, { passive: true });
    shelfMove();
  }

  /* ============================================================
     7. VISOR 3D — la lata de cera
     ============================================================ */
  var viewer = $('#viewer');
  var tin = $('#tin3d');
  var rotY = -24, rotX = -16, autoSpin = true;

  var MODELS = {
    tin: {
      slats: 20, radius: 74, h: 96, labelFrom: 3, labelTo: 7, labelH: 46,
      slatBg: 'linear-gradient(180deg,#26262A,#0E0E10 45%,#1D1D20 75%,#08080A)',
      labelBg: 'linear-gradient(180deg,#D3AA6A,#B0813F 55%,#7C5A28)',
      plate: ['STMNT', 'MATTE PASTE'], plateW: 64, plateH: 50,
      plateBg: 'linear-gradient(170deg,#2B2B2F,#131315 55%,#0C0C0E)',
      plateColor: 'rgba(242,236,225,.85)', plateZ: 1, font: 10, subFont: 5,
      lidBg: null
    },
    bottle: {
      slats: 24, radius: 27, h: 132, labelFrom: 2, labelTo: 6, labelH: 48,
      slatBg: 'linear-gradient(180deg,#26262A,#0E0E10 45%,#1D1D20 75%,#08080A)',
      labelBg: 'linear-gradient(180deg,#3C3C41,#232327 48%,#151517)',
      plate: ['NIRVEL', 'BASIC'], plateW: 48, plateH: 44,
      plateBg: 'linear-gradient(170deg,#26262A,#111113)',
      plateColor: 'rgba(242,236,225,.9)', plateZ: 9, font: 9, subFont: 4,
      spray: true
    },
    shaker: {
      slats: 22, radius: 34, h: 118, labelFrom: 0, labelTo: 21, labelH: 118,
      slatBg: 'linear-gradient(180deg,#E0403A,#B81F1A 45%,#D2322B 72%,#8C1411)',
      labelBg: 'linear-gradient(180deg,#E5453E,#BE211C 50%,#96170F)',
      plate: ['OSiS+', 'DUST IT'], plateW: 54, plateH: 54,
      plateBg: 'transparent', plateColor: '#fff', plateZ: 6, font: 11, subFont: 4.5,
      capRing: { radius: 39, h: 20, dy: 0, bg: 'linear-gradient(180deg,#E8544C,#A81A16 70%,#7E0F0C)' }
    },
    clip: { flat: true }
  };

  var CLIP_SVG = '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#E2E3E7"/><stop offset=".45" stop-color="#B9BBC2"/>' +
    '<stop offset=".75" stop-color="#9EA0A8"/><stop offset="1" stop-color="#CFD1D6"/>' +
    '</linearGradient></defs>' +
    '<g fill="none" stroke="url(#cg)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M165 118 L58 22 L34 152 Z"/>' +
    '<path d="M84.8 46 L74.1 57.9"/><path d="M106.2 65.2 L95.5 77.1"/>' +
    '<path d="M127.6 84.4 L116.9 96.3"/><path d="M149 103.6 L138.3 115.5"/>' +
    '<path d="M66.8 143.5 L70.8 128"/><path d="M93 136.7 L97 121.2"/>' +
    '<path d="M119.2 129.9 L123.2 114.4"/><path d="M145.4 123.1 L149.4 107.6"/>' +
    '</g></svg>';
  var modelRoot = null, currentModel = '';

  function buildModel(kind) {
    if (!tin) return;
    var m = MODELS[kind] || MODELS.tin;
    currentModel = kind;
    if (modelRoot && modelRoot.parentNode) modelRoot.parentNode.removeChild(modelRoot);
    modelRoot = document.createElement('div');
    modelRoot.className = 'tin3d__model';

    if (m.flat) {
      [-7, 0, 7].forEach(function (z) {
        var face = document.createElement('div');
        face.className = 'clip3d__face';
        face.style.transform = 'translateZ(' + z + 'px)';
        face.innerHTML = CLIP_SVG;
        modelRoot.appendChild(face);
      });
      tin.appendChild(modelRoot);
      return;
    }

    var R = m.radius, H = m.h, i;

    for (i = 0; i < m.slats; i++) {
      var s = document.createElement('div');
      var isLabel = (i >= m.labelFrom && i <= m.labelTo);
      s.className = 'tin3d__slat';
      if (kind === 'bottle') s.className += ' tin3d__slat--btl';
      s.style.background = isLabel ? m.labelBg : m.slatBg;
      s.style.transform = 'rotateY(' + (i * 360 / m.slats) + 'deg) translateZ(' + R + 'px)';
      s.style.height = (isLabel ? m.labelH : H) + 'px';
      s.style.marginTop = ((isLabel ? -m.labelH / 2 : -H / 2)) + 'px';
      modelRoot.appendChild(s);
    }

    var lid = document.createElement('div');
    lid.className = 'tin3d__lid';
    lid.style.width = lid.style.height = (R * 2 + 2) + 'px';
    lid.style.margin = (-(R + 1)) + 'px 0 0 ' + (-(R + 1)) + 'px';
    lid.style.transform = 'rotateX(90deg) translateZ(' + (H / 2) + 'px)';
    var base = document.createElement('div');
    base.className = 'tin3d__base';
    base.style.width = base.style.height = (R * 2 + 2) + 'px';
    base.style.margin = (-(R + 1)) + 'px 0 0 ' + (-(R + 1)) + 'px';
    base.style.transform = 'rotateX(90deg) translateZ(' + (-H / 2) + 'px)';
    modelRoot.appendChild(lid);
    modelRoot.appendChild(base);

    var plate = document.createElement('div');
    plate.className = 'tin3d__plate';
    plate.style.width = m.plateW + 'px';
    plate.style.height = m.plateH + 'px';
    plate.style.margin = (-m.plateH / 2) + 'px 0 0 ' + (-m.plateW / 2) + 'px';
    plate.style.background = m.plateBg;
    plate.style.color = m.plateColor;
    plate.style.boxShadow = m.plateBg === 'transparent' ? 'none' : 'inset 0 0 0 1px rgba(242,236,225,.16)';
    var pName = document.createElement('span');
    pName.textContent = m.plate[0];
    pName.style.fontSize = m.font + 'px';
    var pSub = document.createElement('em');
    pSub.textContent = m.plate[1];
    pSub.style.fontSize = m.subFont + 'px';
    plate.appendChild(pName);
    plate.appendChild(pSub);
    plate.style.transform = 'rotateY(0deg) translateZ(' + (R + m.plateZ) + 'px)';
    modelRoot.appendChild(plate);

    if (m.spray) {
      var cap = document.createElement('div');
      cap.className = 'tin3d__cap';
      cap.style.transform = 'translate(-50%,-50%) translateY(' + (-H / 2) + 'px)';
      var parts = [
        { w: 16, h: 16, top: -16, left: -8, cls: 'neck' },
        { w: 38, h: 18, top: -33, left: -19, cls: 'head' },
        { w: 14, h: 9, top: -30, left: -32, cls: 'nozzle' },
        { w: 8, h: 20, top: -16, left: -6, cls: 'trigger' }
      ];
      parts.forEach(function (pt) {
        for (var k = 0; k < 2; k++) {
          var pl = document.createElement('div');
          pl.className = 'cap__' + pt.cls;
          pl.style.width = pt.w + 'px';
          pl.style.height = pt.h + 'px';
          pl.style.left = pt.left + 'px';
          pl.style.top = pt.top + 'px';
          if (k) pl.style.transform = 'rotateY(90deg)';
          cap.appendChild(pl);
        }
      });
      modelRoot.appendChild(cap);
    }

    if (m.capRing) {
      var cr = m.capRing;
      for (i = 0; i < m.slats; i++) {
        var cs = document.createElement('div');
        cs.className = 'tin3d__slat';
        cs.style.background = cr.bg;
        cs.style.transform = 'rotateY(' + (i * 360 / m.slats) + 'deg) translateZ(' + cr.radius + 'px)';
        cs.style.height = cr.h + 'px';
        cs.style.marginTop = (-cr.h / 2 - H / 2 - cr.dy) + 'px';
        modelRoot.appendChild(cs);
      }
      var ctop = document.createElement('div');
      ctop.className = 'tin3d__lid';
      ctop.style.width = ctop.style.height = (cr.radius * 2 + 2) + 'px';
      ctop.style.margin = (-(cr.radius + 1)) + 'px 0 0 ' + (-(cr.radius + 1)) + 'px';
      ctop.style.background = 'radial-gradient(circle at 42% 36%,#EE5B53,#C0241D 60%,#8E1512)';
      ctop.style.transform = 'rotateX(90deg) translateZ(' + (H / 2 + cr.h + cr.dy) + 'px)';
      modelRoot.appendChild(ctop);
    }

    tin.appendChild(modelRoot);
  }
  buildModel('tin');

  if (tin) {
    var render = function () {
      tin.style.transform = 'rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg)';
    };
    render();

    var dragging = false, lastX = 0, lastY = 0;
    tin.addEventListener('pointerdown', function (e) {
      dragging = true; autoSpin = false; lastX = e.clientX; lastY = e.clientY;
      tin.classList.add('is-drag'); tin.setPointerCapture && tin.setPointerCapture(e.pointerId);
    });
    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      rotY += (e.clientX - lastX) * 0.6;
      rotX = Math.max(-58, Math.min(28, rotX - (e.clientY - lastY) * 0.35));
      lastX = e.clientX; lastY = e.clientY;
      render();
    });
    window.addEventListener('pointerup', function () {
      if (!dragging) return;
      dragging = false; tin.classList.remove('is-drag');
      setTimeout(function () { autoSpin = true; }, 1800);
    });

    if (!reduce) {
      (function spin() {
        if (autoSpin && !dragging) { rotY += 0.22; render(); }
        requestAnimationFrame(spin);
      })();
    }
  }

  function openViewer(card) {
    if (!viewer) return;
    var name = $('.prod__name', card);
    var text = $('.prod__text', card);
    var tag = $('.prod__tag', card);
    if (name) $('#viewerName').textContent = name.textContent;
    if (text) $('#viewerText').textContent = text.textContent;
    if (tag) $('#viewerTag').textContent = tag.textContent;
    var PRODUCT_MODEL = { cera: 'tin', agua: 'bottle', dustit: 'shaker', clip: 'clip' };
    var kind = PRODUCT_MODEL[card.getAttribute('data-product')] || 'tin';
    if (kind !== currentModel) buildModel(kind);
    rotY = kind === 'clip' ? -32 : -24; rotX = kind === 'tin' ? -16 : (kind === 'clip' ? -6 : -10);
    viewer.hidden = false;
    document.body.style.overflow = 'hidden';
    autoSpin = true;
  }
  function closeViewer() {
    if (!viewer) return;
    viewer.hidden = true;
    document.body.style.overflow = '';
  }

  $$('.prod').forEach(function (card) {
    card.addEventListener('click', function () { openViewer(card); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openViewer(card); }
    });
  });
  $$('[data-close]').forEach(function (el) { el.addEventListener('click', closeViewer); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeViewer(); });

  /* ============================================================
     8. PARALLAX DEL MURAL
     ============================================================ */
  var wall = $('.wall');
  if (wall && !reduce) {
    var wTick = false;
    window.addEventListener('scroll', function () {
      if (wTick) return;
      wTick = true;
      requestAnimationFrame(function () {
        var y = window.pageYOffset || 0;
        if (y < window.innerHeight * 1.2) {
          wall.style.transform = 'translate3d(0,' + (y * -0.04).toFixed(2) + 'px,0) rotate(-.6deg)';
        }
        wTick = false;
      });
    }, { passive: true });
  }
})();
