/* v2: tarjetas flotando, mazo de proyectos, casos de estudio, Hablemos y barra inferior */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'es');
const WA = ($('.wa') || {}).href || 'https://wa.me/971586391275';
const WA_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z"/></svg>';

const T = {
  es: { idea1: 'Todo proyecto nace como una idea.', idea2: 'Yo la convierto en código que trabaja.', idea_k: '// idea.ts', swipe: 'Desliza', see: 'Ver caso', challenge: 'El reto', built: 'Lo que construí', live: 'Ver sitio en vivo', next: 'Siguiente', close: 'Cerrar', talk: 'Hablemos', home: 'Inicio', work: 'Proyectos', contact: 'Contacto', open: 'Abrir caso de', v_title: 'Clientes', v_kicker: 'Lo que dijeron', v_note: 'Resumido de las reseñas de mis clientes.' },
  en: { idea1: 'Every project starts as an idea.', idea2: 'I turn it into code that works.', idea_k: '// idea.ts', swipe: 'Swipe', see: 'View case', challenge: 'The challenge', built: 'What I built', live: 'Visit live site', next: 'Next', close: 'Close', talk: "Let's talk", home: 'Home', work: 'Work', contact: 'Contact', open: 'Open case:', v_title: 'Clients', v_kicker: 'What they said', v_note: "Summarized from my clients' reviews." },
};

const P = [
  { id: 'academy', name: 'Academy Alpha Trading', url: 'https://academyalphatrading.com/',
    es: { kind: 'Educación · Trading', lead: 'Campus virtual para Alpha Traders, una academia de trading.', reto: 'La academia necesitaba un espacio propio para sus alumnos: cursos ordenados, videos protegidos y acceso con cuenta.', built: ['Campus con inicio de sesión para alumnos', 'Cursos en video servidos desde Bunny.net Stream', 'Landing minimalista con aviso de riesgo y páginas legales'], tags: ['LMS', 'Video streaming', 'Login'] },
    en: { kind: 'Education · Trading', lead: 'Virtual campus for Alpha Traders, a trading academy.', reto: 'The academy needed its own space for students: organized courses, protected videos and account access.', built: ['Campus with student sign-in', 'Video courses streamed from Bunny.net', 'Minimal landing page with risk notice and legal pages'], tags: ['LMS', 'Video streaming', 'Login'] } },
  { id: 'afp', name: 'Assistance Football Pro', url: 'https://assistancefootballpro.es/',
    es: { kind: 'Deporte', lead: 'Sitio de AFP, una organización de alto rendimiento que desarrolla y proyecta futbolistas a nivel internacional.', reto: 'Presentar el club, sus jugadores y sus programas a familias y clubes de varios países.', built: ['Sitio en español, inglés y árabe', 'Secciones de club, jugadores, cuerpo técnico y multimedia', 'Programas de 3, 6 y 12 meses con contacto directo'], tags: ['HTML', 'CSS', 'JavaScript', 'Hostinger'] },
    en: { kind: 'Sport', lead: 'Website for AFP, a high-performance organization that develops football players and projects them internationally.', reto: 'Present the club, its players and its programs to families and clubs in several countries.', built: ['Site in Spanish, English and Arabic', 'Club, players, staff and media sections', '3, 6 and 12-month programs with direct contact'], tags: ['HTML', 'CSS', 'JavaScript', 'Hostinger'] } },
  { id: 'rotor', name: 'Rotor Wing Services', url: 'https://rotorwingservices.com/',
    es: { kind: 'Aviación · Servicios', lead: 'Sitio de RWS, consultora de servicios técnicos para la industria de helicópteros, con sede en Abu Dabi.', reto: 'Explicar servicios muy técnicos con claridad y transmitir confianza a clientes de todo el mundo.', built: ['Portada con video y mensaje directo', 'Secciones de servicios, plataformas, talento y noticias', 'Versión en inglés y español'], tags: ['Web corporativa', 'EN / ES', 'Video'] },
    en: { kind: 'Aviation · Services', lead: 'Website for RWS, a technical services consultancy for the helicopter industry based in Abu Dhabi.', reto: 'Explain highly technical services clearly and build trust with clients worldwide.', built: ['Video hero with a direct message', 'Services, platforms, talent and news sections', 'English and Spanish versions'], tags: ['Corporate site', 'EN / ES', 'Video'] } },
  { id: 'multydrink', name: 'MultyDrink', url: 'https://multydrink.pages.dev/',
    es: { kind: 'Producto · Landing', lead: 'Landing de MultyDrink, una bebida de bienestar en sobres que se vende en toda Colombia.', reto: 'Convertir las visitas que llegan desde redes sociales en pedidos por WhatsApp.', built: ['Embudo redes → landing → WhatsApp', 'Rediseño desde cero de la versión anterior', 'Beneficios, ingredientes y testimonios del producto'], tags: ['Landing', 'Cloudflare Pages', 'WhatsApp'] },
    en: { kind: 'Product · Landing', lead: 'Landing page for MultyDrink, a wellness drink in sachets sold across Colombia.', reto: 'Turn visitors coming from social media into WhatsApp orders.', built: ['Social → landing → WhatsApp funnel', 'Rebuilt from scratch over the previous version', 'Product benefits, ingredients and testimonials'], tags: ['Landing', 'Cloudflare Pages', 'WhatsApp'] } },
  { id: 'ironkeeper', name: 'IronKeeper UAE', url: 'https://ironkeeperuae.vercel.app/en',
    es: { kind: 'Comercio · Guantes', lead: 'Catálogo de guantes de portero RG en Dubái.', reto: 'Mostrar el catálogo con un estilo premium y vender sin carrito, por WhatsApp.', built: ['Catálogo minimalista en blancos y grises', 'Pedidos y asesoría de talla por WhatsApp', 'Inglés, español y árabe'], tags: ['Catálogo', 'Vercel', 'EN / ES / AR'] },
    en: { kind: 'Commerce · Gloves', lead: 'Catalog for RG goalkeeper gloves in Dubai.', reto: 'Show the catalog with a premium feel and sell without a cart, through WhatsApp.', built: ['Minimal catalog in whites and greys', 'Orders and size advice on WhatsApp', 'English, Spanish and Arabic'], tags: ['Catalog', 'Vercel', 'EN / ES / AR'] } },
];
const img = id => '/img/' + id + '.webp';
const byId = id => P.find(p => p.id === id);

/* ---------- Tarjetas flotando ---------- */
const idea = $('#idea'), cardsBox = $('#ideaCards');
cardsBox.innerHTML = P.map((p, i) => `<button type="button" class="icard c${i + 1}" data-case="${p.id}" data-speed="${[.22, -.18, .3, -.26, .14][i]}" aria-label="${p.name}"><span class="fl"><img src="${img(p.id)}" alt="" width="540" height="1080" decoding="async"></span><span class="tag">${p.name.split(' ')[0]}</span></button>`).join('');
const icards = $$('.icard', cardsBox);

/* ---------- Frase a máquina ---------- */
const typeEl = $('#ideaType'), two = $('#ideaTwo');
let typeTimer = null, typedOnce = false;
const typeIt = () => {
  clearInterval(typeTimer); two.classList.remove('on');
  const txt = T[lang()].idea1; let n = 0;
  typeTimer = setInterval(() => {
    n++; typeEl.innerHTML = txt.slice(0, n).replace(/&/g, '&amp;').replace(/</g, '&lt;') + '<span class="caret"></span>';
    if (n >= txt.length) { clearInterval(typeTimer); setTimeout(() => two.classList.add('on'), 250); }
  }, 55);
};
typeEl.innerHTML = '<span class="caret"></span>';
new IntersectionObserver(([e]) => {
  if (e.isIntersecting) { idea.classList.add('in'); if (!typedOnce) { typedOnce = true; typeIt(); } }
}, { threshold: .3 }).observe(idea);

/* Parallax con el scroll y la inclinación del celular */
let tiltX = 0, tiltY = 0;
addEventListener('deviceorientation', e => { if (e.gamma == null) return; tiltX = clamp(e.gamma / 30, -1, 1); tiltY = clamp((e.beta - 45) / 30, -1, 1); }, { passive: true });
const fx = () => {
  const r = idea.getBoundingClientRect();
  if (r.bottom > 0 && r.top < innerHeight) {
    const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
    icards.forEach(c => { const s = +c.dataset.speed; c.style.setProperty('--py', (p * s * 220).toFixed(1) + 'px'); c.style.marginTop = (tiltY * s * 40).toFixed(1) + 'px'; c.style.translate = (tiltX * s * 60).toFixed(1) + 'px 0'; });
  }
  requestAnimationFrame(fx);
};
requestAnimationFrame(fx);

/* ---------- Mazo de proyectos (celular) ---------- */
const work = $('#proyectos'), rows = $('.rows', work);
const wrap = document.createElement('div'); wrap.className = 'deck-wrap';
wrap.innerHTML = `<div class="deck" id="deck">${P.map(p => `<button type="button" class="dcard" data-case="${p.id}"><span class="pic"><img src="${img(p.id)}" alt="" width="540" height="1080" loading="lazy" decoding="async"></span><span class="meta"><b>${p.name}</b><span class="go" data-v="see">Ver caso</span></span><span class="k mono" data-pk="${p.id}"></span></button>`).join('')}</div><div class="deck-foot"><div class="dots">${P.map(() => '<i></i>').join('')}</div><span class="swipe mono"><span data-v="swipe">Desliza</span><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg></span></div>`;
rows.after(wrap);
const deck = $('#deck', wrap), dcards = $$('.dcard', deck), dots = $$('.dots i', wrap);
const fan = () => {
  const mid = innerWidth / 2; let best = 0, bd = 1e9;
  dcards.forEach((c, i) => {
    const r = c.getBoundingClientRect(), d = (r.left + r.width / 2 - mid) / r.width, a = Math.abs(d);
    c.style.transform = `rotate(${(d * 7).toFixed(2)}deg) translateY(${(a * 22).toFixed(1)}px) scale(${(1 - Math.min(a, 1.5) * .07).toFixed(3)})`;
    c.style.opacity = (1 - Math.min(a, 1.2) * .3).toFixed(2);
    if (a < bd) { bd = a; best = i; }
  });
  dots.forEach((d, i) => d.classList.toggle('on', i === best));
};
deck.addEventListener('scroll', () => requestAnimationFrame(fan), { passive: true });
addEventListener('resize', fan); fan();

/* ---------- Caso de estudio ---------- */
const box = document.createElement('div');
box.className = 'case'; box.id = 'case'; box.hidden = true;
box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
box.innerHTML = `<div class="case-scroll"><div class="case-hero"><img alt="" width="540" height="1080"></div><div class="case-body gutter"><span class="mono c-kind"></span><h2 class="c-name"></h2><p class="lead c-lead"></p><h3 class="c-h1"></h3><p class="c-reto"></p><h3 class="c-h2"></h3><ul class="c-built"></ul><div class="case-tags"></div><div class="case-actions"><a class="case-live" target="_blank" rel="noopener"><span class="c-live"></span><span aria-hidden="true">↗</span></a><button type="button" class="case-next"><span class="c-next"></span><span aria-hidden="true">→</span></button></div></div></div><button type="button" class="case-x">✕</button>`;
document.body.appendChild(box);
const cImg = $('.case-hero img', box), cScroll = $('.case-scroll', box);
let current = null;
const fill = p => {
  const L = lang(), d = p[L], t = T[L], nx = P[(P.indexOf(p) + 1) % P.length];
  cImg.src = img(p.id); cImg.alt = p.name;
  $('.c-kind', box).textContent = d.kind; $('.c-name', box).textContent = p.name; $('.c-lead', box).textContent = d.lead;
  $('.c-h1', box).textContent = t.challenge; $('.c-reto', box).textContent = d.reto; $('.c-h2', box).textContent = t.built;
  $('.c-built', box).innerHTML = d.built.map(b => `<li>${b}</li>`).join('');
  $('.case-tags', box).innerHTML = d.tags.map(b => `<span>${b}</span>`).join('');
  $('.case-live', box).href = p.url; $('.c-live', box).textContent = t.live;
  $('.c-next', box).textContent = t.next + ': ' + nx.name; $('.case-x', box).setAttribute('aria-label', t.close);
  box.setAttribute('aria-label', p.name);
};
const openCase = (id, fromEl, push = true) => {
  const p = byId(id); if (!p) return;
  current = p; fill(p);
  box.hidden = false; cScroll.scrollTop = 0; document.body.classList.add('locked');
  if (push) history.pushState({ caso: id }, '', '#caso-' + id);
  const src = fromEl && fromEl.querySelector('img');
  requestAnimationFrame(() => {
    box.classList.add('open');
    if (src && cImg.animate) {           // zoom desde la tarjeta tocada
      const a = src.getBoundingClientRect(), b = cImg.getBoundingClientRect();
      if (b.width) cImg.animate([
        { transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})`, borderRadius: '14px' },
        { transform: 'none', borderRadius: '22px' }
      ], { duration: 700, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
    $('.case-x', box).focus({ preventScroll: true });
  });
};
const closeCase = () => {
  if (box.hidden) return;
  box.classList.remove('open'); current = null;
  if (!$('#legal') || $('#legal').hidden) document.body.classList.remove('locked');
  setTimeout(() => { if (!current) box.hidden = true; }, 360);
};
document.addEventListener('click', e => {
  const t = e.target.closest('[data-case]'); if (!t) return;
  e.preventDefault(); openCase(t.dataset.case, t);
});
/* filas de escritorio también abren el caso (Ctrl/Cmd + clic abre el sitio) */
$$('a', rows).forEach((a, i) => a.addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault(); openCase(P[i].id, null);
}));
$('.case-x', box).addEventListener('click', () => history.state && history.state.caso ? history.back() : (closeCase(), history.replaceState(null, '', location.pathname)));
$('.case-next', box).addEventListener('click', () => {
  const nx = P[(P.indexOf(current) + 1) % P.length];
  box.classList.remove('open');
  setTimeout(() => { history.replaceState({ caso: nx.id }, '', '#caso-' + nx.id); openCase(nx.id, null, false); }, 200);
});
addEventListener('popstate', () => { const m = location.hash.match(/^#caso-(\w+)/); if (m) openCase(m[1], null, false); else closeCase(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) $('.case-x', box).click(); });
/* deslizar hacia abajo desde arriba cierra el caso */
let sy = null;
cScroll.addEventListener('touchstart', e => { sy = cScroll.scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
cScroll.addEventListener('touchend', e => { if (sy != null && e.changedTouches[0].clientY - sy > 110) $('.case-x', box).click(); sy = null; }, { passive: true });
const deep = location.hash.match(/^#caso-(\w+)/);
if (deep && byId(deep[1])) { history.replaceState({ caso: deep[1] }, '', location.hash); setTimeout(() => openCase(deep[1], null, false), 1400); }


/* ---------- Testimonios (resumen de reseñas reales) ---------- */
const V = [
  { id: 'rotor', stars: 5, es: { t: 'Página muy rápida. Un proyecto profesional y consolidado, entregado en muy poco tiempo.', who: 'Rotor Wing Services · Aviación' }, en: { t: 'A very fast website. A professional, solid project delivered in very little time.', who: 'Rotor Wing Services · Aviation' } },
  { id: 'academy', es: { t: 'Un proyecto entregado muy rápido, con un streaming de video excelente.', who: 'Academy Alpha Trading · Educación' }, en: { t: 'A project delivered very fast, with excellent video streaming.', who: 'Academy Alpha Trading · Education' } },
];
const scallop = (() => { const n = 16, R = 50, a = 2.6; let d = ''; for (let i = 0; i <= 360; i += 2) { const t = i * Math.PI / 180, r = R - a + a * Math.cos(n * t); d += (i ? 'L' : 'M') + (50 + r * Math.cos(t)).toFixed(2) + ' ' + (50 + r * Math.sin(t)).toFixed(2); } return d + 'Z'; })();
const vs = document.createElement('section');
vs.className = 'voices gutter'; vs.id = 'clientes';
vs.innerHTML = `<div class="head"><h2 data-v="v_title">Clientes</h2><span class="mono" data-v="v_kicker">Lo que dijeron</span></div><div class="vgrid">${V.map(v => `<figure class="vcard" data-vid="${v.id}" style="margin:0"><svg class="scal" viewBox="0 0 100 100" aria-hidden="true"><path d="${scallop}"/></svg><div class="vin">${v.stars ? `<span class="stars" aria-label="${v.stars} de 5">★★★★★<small>${v.stars}/5</small></span>` : ''}<p class="vtext"></p><figcaption class="vwho"></figcaption></div></figure>`).join('')}</div><p class="vnote" data-v="v_note">Resumido de las reseñas de mis clientes.</p>`;
$('main').appendChild(vs);
const vio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); vio.unobserve(e.target); } }), { threshold: .3 });
$$('.vcard', vs).forEach(c => vio.observe(c));
const fillVoices = L => $$('.vcard', vs).forEach((c, i) => { $('.vtext', c).textContent = V[i][L].t; $('.vwho', c).textContent = V[i][L].who; });

/* ---------- Hablemos ---------- */
const talk = $('#talk'); talk.href = WA;
new IntersectionObserver(([e]) => { if (e.isIntersecting) talk.classList.add('in'); }, { threshold: .4 }).observe(talk);

/* ---------- Barra inferior ---------- */
const dock = document.createElement('nav');
dock.className = 'dock'; dock.setAttribute('aria-label', 'Accesos rápidos');
dock.innerHTML = `<span class="pill"></span><a href="#top" data-sec="top" data-v="home">Inicio</a><a href="#proyectos" data-sec="proyectos" data-v="work">Proyectos</a><a href="#contacto" data-sec="contacto" data-v="contact">Contacto</a><a class="dock-wa" href="${WA}" target="_blank" rel="noopener" aria-label="WhatsApp">${WA_SVG}</a>`;
document.body.appendChild(dock);
const pill = $('.pill', dock), dl = $$('a[data-sec]', dock);
let active = 'top';
const placePill = () => { const a = dl.find(x => x.dataset.sec === active); if (!a) return; pill.style.width = a.offsetWidth + 'px'; pill.style.transform = `translateX(${a.offsetLeft}px)`; dl.forEach(x => x.classList.toggle('on', x === a)); };
const secs = { top: $('#top'), proyectos: work, contacto: $('#contacto') };
const onScroll = () => {
  dock.classList.toggle('show', scrollY > innerHeight * .6);
  let a = 'top';
  if (work.getBoundingClientRect().top < innerHeight * .5) a = 'proyectos';
  if (secs.contacto.getBoundingClientRect().top < innerHeight * .6) a = 'contacto';
  if (a !== active) { active = a; placePill(); }
};
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', placePill);
onScroll(); (document.fonts ? document.fonts.ready : Promise.resolve()).then(placePill);

/* ---------- Idioma ---------- */
const applyLang = () => {
  const L = lang(), t = T[L];
  $$('[data-v]').forEach(el => { if (t[el.dataset.v]) el.textContent = t[el.dataset.v]; });
  $$('[data-pk]').forEach(el => { el.textContent = byId(el.dataset.pk)[L].kind; });
  icards.forEach((c, i) => c.setAttribute('aria-label', t.open + ' ' + P[i].name));
  fillVoices(L);
  if (typedOnce) typeIt();
  if (current) fill(current);
  placePill();
};
applyLang();
const lb = $('#langBtn'); if (lb) lb.addEventListener('click', () => requestAnimationFrame(applyLang));
})();
