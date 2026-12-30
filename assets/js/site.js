/* BARBER LIFE — idiomas, animaciones y desfile de servicios */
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
        'nav.services':'Serveis','nav.place':'El local','nav.products':'Productes','nav.contact':'Contacte','nav.book':'Demana hora',
        'hero.kicker':'Barberia a Súria · Lady Barber',
        'hero.l1':'La vida és massa curta',
        'hero.l2':'per anar mal pentinat.',
        'hero.sub':'Tall, barba i afaitat a navalla en un espai clar, net i sense presses. Amb l\u2019Olga, que et farà sentir com a casa.',
        'hero.cta1':'Demana hora','hero.cta2':'Com arribar-hi',
        'hero.note':'De dilluns a divendres · 9:00\u201312:30 i 15:00\u201320:00',
        'wall.cap':'El mural de la paret, tal com el trobaràs en entrar',
        'strip.a1':'5,0','strip.a2':'44 ressenyes a Google',
        'strip.b1':'Navalla','strip.b2':'Afaitat tradicional',
        'strip.c1':'Nens','strip.c2':'Benvinguts, sempre',
        'strip.d1':'Centre','strip.d2':'González Solesio, 9',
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
        'q1':'El negoci sempre impol·lut. Una paciència amb els nens infinita i unes mans d\u2019or per tallar i afaitar.',
        'q2':'Local modern i net. Amb l\u2019Olga et sents com a casa.',
        'q3':'Una lady barber encantadora. Un cafè mentre esperes, molt higiènic i a bon preu.',
        'qby':'Ressenya a Google',
        'prod.kicker':'Productes','prod.title':'El que tenim a taulell',
        'prod.lead':'Els productes que fem servir i que t\u2019emportes a casa. Pregunta\u2019ns al local.',
        'prod.1.tag':'Cera','prod.1.text':'Fixació forta, acabat mat i sense brillantor.',
        'prod.where':'Disponible al local',
        'prod.more.tag':'Aviat','prod.more.name':'La resta de la llista','prod.more.text':'Estem acabant d\u2019ordenar els productes del taulell. Els anirem posant aquí.',
        'contact.kicker':'Horari i contacte','contact.title':'Vine quan vulguis',
        'contact.call':'Truca i reserva','contact.map':'Obre al mapa',
        'hours.title':'Horari','hours.closed':'Tancat',
        'hours.note':'Horari orientatiu: si truques abans, t\u2019ho confirmem.',
        'day.mon':'Dilluns','day.tue':'Dimarts','day.wed':'Dimecres','day.thu':'Dijous','day.fri':'Divendres','day.sat':'Dissabte','day.sun':'Diumenge',
        'foot.line':'Carrer de González Solesio, 9 · 08260 Súria',
        'foot.small':'Web feta per Firma Studio'
      }
    },
    es: {
      title: 'Barber Life · Barbería en Súria',
      desc: 'Barber Life, barbería en Súria. Corte, barba y afeitado a navaja con Olga, la Lady Barber del pueblo.',
      t: {
        'nav.services':'Servicios','nav.place':'El local','nav.products':'Productos','nav.contact':'Contacto','nav.book':'Pide cita',
        'hero.kicker':'Barbería en Súria · Lady Barber',
        'hero.l1':'La vida es demasiado corta',
        'hero.l2':'para ir mal peinado.',
        'hero.sub':'Corte, barba y afeitado a navaja en un espacio claro, limpio y sin prisas. Con Olga, que te hará sentir como en casa.',
        'hero.cta1':'Pide cita','hero.cta2':'Cómo llegar',
        'hero.note':'De lunes a viernes · 9:00\u201312:30 y 15:00\u201320:00',
        'wall.cap':'El mural de la pared, tal y como lo verás al entrar',
        'strip.a1':'5,0','strip.a2':'44 reseñas en Google',
        'strip.b1':'Navaja','strip.b2':'Afeitado tradicional',
        'strip.c1':'Niños','strip.c2':'Bienvenidos, siempre',
        'strip.d1':'Centro','strip.d2':'González Solesio, 9',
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
        'q1':'El negocio siempre impoluto. Una paciencia con los niños infinita y unas manos de oro para cortar y afeitar.',
        'q2':'Local moderno y limpio. Con Olga te sientes como en casa.',
        'q3':'Una lady barber encantadora. Un café mientras esperas, muy higiénico y a buen precio.',
        'qby':'Reseña en Google',
        'prod.kicker':'Productos','prod.title':'Lo que tenemos en el mostrador',
        'prod.lead':'Los productos que usamos y que te llevas a casa. Pregúntanos en el local.',
        'prod.1.tag':'Cera','prod.1.text':'Fijación fuerte, acabado mate y sin brillo.',
        'prod.where':'Disponible en el local',
        'prod.more.tag':'Pronto','prod.more.name':'El resto de la lista','prod.more.text':'Estamos acabando de ordenar los productos del mostrador. Los iremos poniendo aquí.',
        'contact.kicker':'Horario y contacto','contact.title':'Ven cuando quieras',
        'contact.call':'Llama y reserva','contact.map':'Abrir en el mapa',
        'hours.title':'Horario','hours.closed':'Cerrado',
        'hours.note':'Horario orientativo: si llamas antes, te lo confirmamos.',
        'day.mon':'Lunes','day.tue':'Martes','day.wed':'Miércoles','day.thu':'Jueves','day.fri':'Viernes','day.sat':'Sábado','day.sun':'Domingo',
        'foot.line':'Calle de González Solesio, 9 · 08260 Súria',
        'foot.small':'Web hecha por Firma Studio'
      }
    },
    en: {
      title: 'Barber Life · Barbershop in Súria',
      desc: 'Barber Life, a barbershop in Súria. Cuts, beards and straight-razor shaves with Olga, the village Lady Barber.',
      t: {
        'nav.services':'Services','nav.place':'The shop','nav.products':'Products','nav.contact':'Contact','nav.book':'Book a chair',
        'hero.kicker':'Barbershop in Súria · Lady Barber',
        'hero.l1':'Life is too short',
        'hero.l2':'to go badly combed.',
        'hero.sub':'Cuts, beards and straight-razor shaves in a bright, clean space with no rush. With Olga, who makes you feel at home.',
        'hero.cta1':'Book a chair','hero.cta2':'Get directions',
        'hero.note':'Monday to Friday · 9:00\u201312:30 and 15:00\u201320:00',
        'wall.cap':'The wall mural, exactly as you will see it walking in',
        'strip.a1':'5.0','strip.a2':'44 Google reviews',
        'strip.b1':'Razor','strip.b2':'Traditional shave',
        'strip.c1':'Kids','strip.c2':'Always welcome',
        'strip.d1':'Centre','strip.d2':'González Solesio, 9',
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
        'q1':'The place is always spotless. Endless patience with kids and golden hands for cutting and shaving.',
        'q2':'Modern and clean. With Olga you feel at home.',
        'q3':'A charming lady barber. A coffee while you wait, very hygienic and good value.',
        'qby':'Google review',
        'prod.kicker':'Products','prod.title':'What we keep on the counter',
        'prod.lead':'The products we use, and that you take home. Ask us at the shop.',
        'prod.1.tag':'Wax','prod.1.text':'Strong hold, matte finish, no shine.',
        'prod.where':'Available at the shop',
        'prod.more.tag':'Soon','prod.more.name':'The rest of the list','prod.more.text':'We are still sorting out the counter. They will show up here.',
        'contact.kicker':'Hours and contact','contact.title':'Come whenever you like',
        'contact.call':'Call and book','contact.map':'Open in maps',
        'hours.title':'Opening hours','hours.closed':'Closed',
        'hours.note':'Indicative hours: call ahead and we will confirm.',
        'day.mon':'Monday','day.tue':'Tuesday','day.wed':'Wednesday','day.thu':'Thursday','day.fri':'Friday','day.sat':'Saturday','day.sun':'Sunday',
        'foot.line':'Carrer de González Solesio, 9 · 08260 Súria',
        'foot.small':'Site by Firma Studio'
      }
    }
  };

  var LANGS = ['ca', 'es', 'en'];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function applyLang(lang) {
    if (LANGS.indexOf(lang) < 0) lang = 'ca';
    var pack = I18N[lang];

    $$('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = pack.t[key];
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
    // El público es de Súria: por defecto catalán, y el selector manda.
    return 'ca';
  }

  applyLang(initialLang());

  $$('.lang__btn').forEach(function (b) {
    b.addEventListener('click', function () {
      applyLang(b.getAttribute('data-lang'));
    });
  });

  /* ============================================================
     2. CABECERA AL HACER SCROLL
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
     3. APARECER AL DESLIZAR
     ============================================================ */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
     4. DESFILE DE SERVICIOS — arrastrar con el ratón
     ============================================================ */
  var parade = $('#parade');
  if (parade) {
    var down = false, startX = 0, startLeft = 0, moved = false;
    parade.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'touch') return;
      down = true; moved = false;
      startX = e.clientX; startLeft = parade.scrollLeft;
      parade.classList.add('is-drag');
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      parade.scrollLeft = startLeft - dx;
    });
    window.addEventListener('pointerup', function () {
      if (!down) return;
      down = false;
      parade.classList.remove('is-drag');
    });
    parade.addEventListener('click', function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);
    parade.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { parade.scrollBy({ left: 300, behavior: 'smooth' }); }
      if (e.key === 'ArrowLeft') { parade.scrollBy({ left: -300, behavior: 'smooth' }); }
    });
  }

  /* ============================================================
     5. PARALLAX SUAVE DEL MURAL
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
          wall.style.setProperty('--py', (y * -0.045).toFixed(2) + 'px');
          wall.style.transform = 'translate3d(0,' + (y * -0.045).toFixed(2) + 'px,0) rotate(-.6deg)';
        }
        wTick = false;
      });
    }, { passive: true });
  }
})();
