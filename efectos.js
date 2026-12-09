// Casa Akaw · efectos ligados al scroll (7-oct-2026). Técnicas de la skill
// higgsfield-websites: paralaje por capas (B1), revelado con máscara (C3) y
// par día/noche (B2). Todo respeta prefers-reduced-motion.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const prog = (el) => { const r = el.getBoundingClientRect(), total = el.offsetHeight - innerHeight; return Math.min(1, Math.max(0, -r.top / Math.max(1, total))); };

  // ---- B1: hojas tropicales que entran por los lados a distinta velocidad
  const capas = [...document.querySelectorAll('[data-hoja]')];
  // ---- C3: "SALADITA" con la foto real del atardecer adentro; las letras crecen hasta llenar la pantalla
  const mascara = document.getElementById('mascara');
  const cv = document.getElementById('mascara-cv');
  const vid = new Image(); vid.src = 'img/real/sunset-palma.jpg'; // foto real del lineup de La Saladita dentro de las letras
  const ctx = cv && cv.getContext('2d');
  // ---- B2: alberca de día a noche
  const dn = document.getElementById('dianoche'), noche = dn && dn.querySelector('.noche'), hora = document.getElementById('hora-dn');

  function medir() { if (cv) { const d = Math.min(2, devicePixelRatio || 1); cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; } }
  addEventListener('resize', medir); medir();
  const fondoPagina = getComputedStyle(document.body).getPropertyValue('--arena').trim() || '#F3EBDD';

  function dibujarMascara(p) {
    if (!ctx) return;
    const W = cv.width, H = cv.height;
    ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, W, H);
    const lista = vid.complete && vid.naturalWidth > 0;
    // escala: arranca con el texto completo en pantalla y termina dentro de la "A"
    const s = 1 + Math.pow(Math.max(0, p - 0.12) / 0.88, 2.4) * 38;
    let fs = Math.min(W * 0.16, H * 0.42);
    ctx.font = `700 ${fs}px Fraunces, Georgia, serif`;
    const ancho = ctx.measureText('SALADITA').width; if (ancho > W * 0.9) fs *= (W * 0.9) / ancho; // que quepa en celular
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(s, s);
    ctx.font = `700 ${fs}px Fraunces, Georgia, serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#000'; ctx.fillText('SALADITA', 0, 0);
    ctx.restore();
    ctx.globalCompositeOperation = 'source-in';
    if (lista) { // foto "cover"
      const vr = vid.naturalWidth / vid.naturalHeight, cr = W / H; let dw = W, dh = H, dx = 0, dy = 0;
      if (vr > cr) { dw = H * vr; dx = (W - dw) / 2; } else { dh = W / vr; dy = (H - dh) / 2; }
      ctx.drawImage(vid, dx, dy, dw, dh);
    } else { const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0F5E63'); g.addColorStop(1, '#3fb0b0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
    ctx.globalCompositeOperation = 'destination-over'; ctx.fillStyle = fondoPagina; ctx.fillRect(0, 0, W, H);
    // al final la foto llena toda la pantalla (el centro puede caer entre letras)
    const k = Math.min(1, Math.max(0, (p - 0.6) / 0.25));
    if (k > 0 && lista) {
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = k;
      const vr = vid.naturalWidth / vid.naturalHeight, cr = W / H; let dw = W, dh = H, dx = 0, dy = 0;
      if (vr > cr) { dw = H * vr; dx = (W - dw) / 2; } else { dh = W / vr; dy = (H - dh) / 2; }
      ctx.drawImage(vid, dx, dy, dw, dh); ctx.globalAlpha = 1;
    }
  }

  // ---- A4: atardecer real-time ligado al scroll (cuadros JPG pre-extraídos) + cierre que aparece
  const sol = document.getElementById('sol'), scv = document.getElementById('sol-cv'), sctx = scv && scv.getContext('2d'), cierre = document.getElementById('cierre');
  const NSOL = 72, cuadrosSol = [];
  if (sol) {
    const dir = innerWidth < 760 ? 'img/hf/sol-m/' : 'img/hf/sol/';
    const cargar = () => { for (let i = 0; i < NSOL; i++) { const im = new Image(); im.decoding = 'async'; im.src = `${dir}${String(i).padStart(3, '0')}.jpg`; cuadrosSol[i] = im; } };
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { cargar(); o.disconnect(); } }, { rootMargin: '150% 0px' }).observe(sol);
  }
  let ultimoSol = -1;
  function pintarSol(p) {
    if (!sctx) return;
    const d = Math.min(2, devicePixelRatio || 1), W = Math.round(scv.clientWidth * d), H = Math.round(scv.clientHeight * d);
    if (scv.width !== W || scv.height !== H) { scv.width = W; scv.height = H; ultimoSol = -1; }
    let i = Math.round(p * (NSOL - 1));
    while (i > 0 && !(cuadrosSol[i] && cuadrosSol[i].complete && cuadrosSol[i].naturalWidth)) i--; // el más cercano ya cargado
    const im = cuadrosSol[i];
    if (!im || !im.complete || !im.naturalWidth || i === ultimoSol) return;
    ultimoSol = i;
    const r = im.naturalWidth / im.naturalHeight; let dw = W, dh = W / r; if (dh < H) { dh = H; dw = H * r; }
    sctx.drawImage(im, (W - dw) / 2, (H - dh) / 2, dw, dh);
  }

  // ---- tabla de surf que cruza la ola en diagonal girando
  const tabla = document.getElementById('tabla');

  // ---- contenedor → Single Surf Shack: película ligada al scroll que termina en el render real del arquitecto
  const tsec = document.getElementById('transforma'), shcv = document.getElementById('shack-cv'), shctx = shcv && shcv.getContext('2d');
  const tpasos = tsec ? [...tsec.querySelectorAll('[data-paso3d]')] : [], freal = document.getElementById('foto-real');
  const NSH = 96, cuadrosSh = [];
  if (tsec && shcv) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { for (let i = 0; i < NSH; i++) { const im = new Image(); im.decoding = 'async'; im.src = `img/hf/shack/${String(i).padStart(3, '0')}.jpg`; cuadrosSh[i] = im; } o.disconnect(); } }, { rootMargin: '150% 0px' }).observe(tsec);
  let ultimoSh = -1;
  function pintarShack(p) {
    const d = Math.min(2, devicePixelRatio || 1), W = Math.round(shcv.clientWidth * d), H = Math.round(shcv.clientHeight * d);
    if (shcv.width !== W || shcv.height !== H) { shcv.width = W; shcv.height = H; ultimoSh = -1; }
    let i = Math.round(p * (NSH - 1));
    while (i > 0 && !(cuadrosSh[i] && cuadrosSh[i].complete && cuadrosSh[i].naturalWidth)) i--;
    const im = cuadrosSh[i]; if (!im || !im.complete || !im.naturalWidth || i === ultimoSh) return;
    ultimoSh = i; shctx.fillStyle = '#fff'; shctx.fillRect(0, 0, W, H); shctx.drawImage(im, 0, 0, W, H);
  }

  // ---- conexión satelital (híbrido): de fondo, la Tierra desde la órbita (video de Higgsfield en cuadros,
  // ligado al scroll); encima, con código y siempre nítido: tren de satélites en órbita, enlace láser que baja
  // sobre La Saladita, pulsos de datos, ondas en tierra y etiqueta. TX/TY = posición del objetivo en el video.
  const sat = document.getElementById('sat'), tcv = document.getElementById('tierra-cv'), tx = tcv && tcv.getContext('2d');
  const satcv = document.getElementById('sat-cv'), sx = satcv && satcv.getContext('2d'), satTxt = document.getElementById('sat-txt');
  const NT = 96, cuadrosT = [];
  const movilT = () => innerWidth < 760;
  const OBJ = { d: [0.62, 0.66], m: [0.60, 0.70] };
  if (sat && tcv) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { const dir = movilT() ? 'img/hf/tierra-m/' : 'img/hf/tierra/'; for (let i = 0; i < NT; i++) { const im = new Image(); im.decoding = 'async'; im.src = `${dir}${String(i).padStart(3, '0')}.jpg`; cuadrosT[i] = im; } o.disconnect(); } }, { rootMargin: '150% 0px' }).observe(sat);
  let ultimoT = -1;
  const ajusta = (c) => { const d = Math.min(2, devicePixelRatio || 1), W = Math.round(c.clientWidth * d), H = Math.round(c.clientHeight * d); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; return true; } return false; };
  function pintarTierra(p) {
    if (ajusta(tcv)) ultimoT = -1;
    let i = Math.round(p * (NT - 1));
    while (i > 0 && !(cuadrosT[i] && cuadrosT[i].complete && cuadrosT[i].naturalWidth)) i--;
    const im = cuadrosT[i]; if (!im || !im.complete || !im.naturalWidth || i === ultimoT) return;
    ultimoT = i; const W = tcv.width, H = tcv.height, r = im.naturalWidth / im.naturalHeight; let dw = W, dh = W / r; if (dh < H) { dh = H; dw = H * r; }
    tx.drawImage(im, (W - dw) / 2, (H - dh) / 2, dw, dh);
  }
  const ez = (x) => { x = Math.min(1, Math.max(0, x)); return 1 - Math.pow(1 - x, 3); };
  let ultimoEnlace = null;
  function pintarSat(p, t) {
    ajusta(satcv);
    const W = satcv.width, H = satcv.height, d = Math.min(2, devicePixelRatio || 1);
    sx.clearRect(0, 0, W, H);
    // objetivo en pantalla (el video es "cover": se corrige por el recorte)
    const [ox, oy] = movilT() ? OBJ.m : OBJ.d, im = cuadrosT.find((x) => x && x.naturalWidth);
    let ax = ox * W, ay = oy * H;
    if (im) { const r = im.naturalWidth / im.naturalHeight; let dw = W, dh = W / r; if (dh < H) { dh = H; dw = H * r; } ax = (W - dw) / 2 + ox * dw; ay = (H - dh) / 2 + oy * dh; }
    // órbitas: elipses en perspectiva sobre la curva del planeta
    const orbitas = [[0.5, 0.2, 0.75, 0.16, -0.08], [0.45, 0.28, 0.85, 0.2, 0.05], [0.58, 0.12, 0.7, 0.1, -0.16]];
    const aparece = ez(p / 0.25);
    let enlace = null, mejor = 1e9;
    orbitas.forEach(([cx, cy, rx, ry, rot], oi) => {
      sx.save(); sx.translate(cx * W, cy * H); sx.rotate(rot);
      sx.strokeStyle = `rgba(160,235,225,${0.16 * aparece})`; sx.lineWidth = 1 * d; sx.setLineDash([2 * d, 6 * d]);
      sx.beginPath(); sx.ellipse(0, 0, rx * W, ry * H, 0, 0, Math.PI * 2); sx.stroke(); sx.setLineDash([]);
      // tren de satélites (como se ven los Starlink): puntos en fila
      const n = oi === 0 ? 9 : 5, vel = 0.025 + oi * 0.008, fase = t * vel + oi * 0.31 + p * 0.25;
      for (let k = 0; k < n; k++) {
        const a = (fase + k * 0.018) * Math.PI * 2, x = Math.cos(a) * rx * W, y = Math.sin(a) * ry * H;
        const delante = Math.sin(a) > -0.2, alfa = (delante ? 1 : 0.35) * aparece;
        const g = sx.createRadialGradient(x, y, 0, x, y, 7 * d); g.addColorStop(0, `rgba(230,255,250,${alfa})`); g.addColorStop(1, 'rgba(230,255,250,0)');
        sx.fillStyle = g; sx.beginPath(); sx.arc(x, y, 7 * d, 0, 7); sx.fill();
        sx.fillStyle = `rgba(255,255,255,${alfa})`; sx.beginPath(); sx.arc(x, y, 1.5 * d, 0, 7); sx.fill();
        if (oi === 0 && delante) { const gx = cx * W + Math.cos(rot) * x - Math.sin(rot) * y, gy = cy * H + Math.sin(rot) * x + Math.cos(rot) * y, dist = Math.abs(gx - ax) + (ay - gy) * 0.2; if (gy < ay - 60 * d && gx > 0 && Math.abs(gx - ax) < W * 0.28 && dist < mejor) { mejor = dist; enlace = [gx, gy]; } }
      }
      sx.restore();
    });
    if (enlace) ultimoEnlace = enlace; else enlace = ultimoEnlace || [ax - W * 0.06, ay - H * 0.5];
    // enlace: se dibuja de arriba hacia abajo a partir del 30% del scroll
    const kE = ez((p - 0.3) / 0.2);
    if (enlace && kE > 0) {
      const [ex, ey] = enlace, fx = ex + (ax - ex) * kE, fy = ey + (ay - ey) * kE;
      sx.fillStyle = `rgba(127,227,214,${0.07 * kE})`; sx.beginPath(); sx.moveTo(ex, ey); sx.lineTo(ax - 70 * d, ay); sx.lineTo(ax + 70 * d, ay); sx.closePath(); sx.fill();
      const g = sx.createLinearGradient(ex, ey, ax, ay); g.addColorStop(0, 'rgba(160,240,230,.95)'); g.addColorStop(1, 'rgba(246,201,154,.95)');
      sx.shadowColor = '#7fe3d6'; sx.shadowBlur = 14 * d; sx.strokeStyle = g; sx.lineWidth = 2 * d;
      sx.beginPath(); sx.moveTo(ex, ey); sx.lineTo(fx, fy); sx.stroke(); sx.shadowBlur = 0;
      if (kE >= 1) for (let k = 0; k < 8; k++) {
        const f = (t * 0.8 + k / 8) % 1, baja = k % 2 === 0, u = baja ? f : 1 - f, px = ex + (ax - ex) * u, py = ey + (ay - ey) * u;
        sx.fillStyle = baja ? '#bff7ef' : '#F6C99A'; sx.shadowColor = sx.fillStyle; sx.shadowBlur = 16 * d; sx.beginPath(); sx.arc(px, py, 2.8 * d, 0, 7); sx.fill(); sx.shadowBlur = 0;
      }
    }
    // objetivo en tierra: punto, ondas y etiqueta
    const kO = ez((p - 0.42) / 0.15);
    if (kO > 0) {
      for (let k = 0; k < 3; k++) { const f = (t * 0.5 + k / 3) % 1; sx.strokeStyle = `rgba(246,201,154,${(1 - f) * 0.7 * kO})`; sx.lineWidth = 1.5 * d; sx.beginPath(); sx.ellipse(ax, ay, (6 + f * 46) * d, (6 + f * 46) * d * 0.45, 0, 0, 7); sx.stroke(); }
      sx.fillStyle = `rgba(246,201,154,${kO})`; sx.beginPath(); sx.arc(ax, ay, 4.5 * d, 0, 7); sx.fill();
      const lx = ax + 22 * d, ly = ay + 34 * d;
      sx.strokeStyle = `rgba(255,255,255,${0.5 * kO})`; sx.lineWidth = 1 * d; sx.beginPath(); sx.moveTo(ax + 4 * d, ay + 4 * d); sx.lineTo(lx, ly - 10 * d); sx.lineTo(lx + 120 * d, ly - 10 * d); sx.stroke();
      sx.fillStyle = `rgba(255,255,255,${kO})`; sx.font = `700 ${12 * d}px Inter, sans-serif`; sx.textAlign = 'left'; sx.fillText('CASA AKAW', lx, ly + 6 * d);
      sx.fillStyle = `rgba(246,201,154,${kO})`; sx.font = `600 ${10 * d}px Inter, sans-serif`; sx.fillText('LA SALADITA · STARLINK', lx, ly + 21 * d);
    }
  }

  // ---- paralaje suave en las fotos del coworking
  const parallax = [...document.querySelectorAll('[data-par]')];

  function cuadro() {
    if (!reduce) capas.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect(), c = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      if (Math.abs(c) < 1.8) el.style.transform = `translate3d(${(el.dataset.hoja === 'izq' ? -1 : 1) * Math.max(0, c) * 140}px, ${c * +(el.dataset.vel || 120)}px, 0) rotate(${c * (el.dataset.hoja === 'izq' ? -6 : 6)}deg)`;
    });
    if (mascara) { const p = reduce ? 1 : prog(mascara); dibujarMascara(p); const t = mascara.querySelector('.mascara-texto'); if (t) t.style.opacity = String(Math.max(0, (p - 0.75) / 0.2)); }
    if (dn && noche) {
      const p = prog(dn), k = Math.min(1, Math.max(0, (p - 0.15) / 0.7));
      noche.style.opacity = k.toFixed(3);
      dn.querySelector('.pegado').style.background = `rgb(${Math.round(28 - k * 18)},${Math.round(39 - k * 22)},${Math.round(36 - k * 6)})`;
      const min = 17 * 60 + Math.round(k * 240), h = Math.floor(min / 60), m = min % 60;
      if (hora) hora.textContent = `${h > 12 ? h - 12 : h}:${String(m - (m % 5)).padStart(2, '0')} p.m.`;
    }
    if (sol) {
      const p = reduce ? 1 : prog(sol);
      pintarSol(Math.min(1, p / 0.85));
      if (cierre) { const k = Math.min(1, Math.max(0, (p - 0.55) / 0.3)); cierre.style.opacity = k.toFixed(3); cierre.style.transform = `translateY(${(1 - k) * 40}px)`; }
    }
    if (tabla && tabla.isConnected) {
      const sec = tabla.parentElement, r = sec.getBoundingClientRect();
      const t = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height))); // 0 entra, 1 sale
      const W = sec.clientWidth, H = sec.clientHeight, e = reduce ? 0.5 : t;
      tabla.style.transform = `translate3d(${W * (1.05 - e * 1.25)}px, ${H * (-0.15 + e * 0.75)}px, 0) rotate(${-35 + e * 70}deg)`;
    }
    if (tsec && shctx) {
      const p = reduce ? 1 : prog(tsec);
      pintarShack(Math.min(1, p / 0.82));
      const act = p < 0.2 ? 0 : p < 0.45 ? 1 : p < 0.7 ? 2 : 3;
      tpasos.forEach((el, i) => el.classList.toggle('on', i === act));
      if (freal) { const k = Math.min(1, Math.max(0, (p - 0.86) / 0.1)); freal.style.opacity = k.toFixed(3); freal.style.transform = `translateY(${(1 - k) * 24}px) rotate(${(1 - k) * 4 - 3}deg)`; }
    }
    if (sat && sx) { const r = sat.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) {
      const p = reduce ? 1 : prog(sat);
      pintarTierra(Math.min(1, p / 0.8)); pintarSat(p, reduce ? 0 : performance.now() / 1000);
      if (satTxt) { const k = ez((p - 0.55) / 0.2); satTxt.style.opacity = k.toFixed(3); satTxt.style.transform = `translateY(${(1 - k) * 30}px)`; }
    } }
    if (!reduce) parallax.forEach((im) => { const r = im.parentElement.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) { const c = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; im.style.transform = `translateY(${(-6 + c * +im.dataset.par * -0.3).toFixed(1)}%) scale(1.02)`; } });
    requestAnimationFrame(cuadro);
  }
  requestAnimationFrame(cuadro);
})();
