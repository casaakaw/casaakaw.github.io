// Casa Akaw · mapa de vuelos directos a Zihuatanejo (ZIH).
// Contornos reales (Natural Earth vía world.geo.json, simplificados) y rutas
// según la tabla de destinos del aeropuerto (consultada el 7-oct-2026).
// Las rutas se dibujan al entrar en pantalla y un avioncito recorre cada una.
(() => {
  const M = window.MAPA_VUELOS, cont = document.getElementById('mapa-vuelos');
  if (!M || !cont) return;
  const [zx, zy] = M.zih;
  const arco = (c) => { const mx = (c.x + zx) / 2, my = (c.y + zy) / 2, d = Math.hypot(zx - c.x, zy - c.y); return `M${c.x},${c.y} Q${mx - (zy - c.y) * 0.12},${my - d * 0.28 + (zx - c.x) * 0.05} ${zx},${zy}`; };
  const svg = `<svg viewBox="0 0 ${M.W} ${M.H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Direct flights to Zihuatanejo">
    <defs><linearGradient id="ruta" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6C99A"/><stop offset="1" stop-color="#C9653B"/></linearGradient>
      <pattern id="puntos" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.1" fill="rgba(255,255,255,.18)"/></pattern></defs>
    <rect width="${M.W}" height="${M.H}" fill="#0F5E63"/>
    <path d="${M.d}" fill="url(#puntos)" stroke="rgba(255,255,255,.35)" stroke-width="1"/>
    <g fill="none" stroke-width="2" stroke-linecap="round">${M.ciudades.map((c, i) => `<path class="ruta ${c.s ? 'temporada' : ''}" data-i="${i}" d="${arco(c)}" stroke="url(#ruta)" ${c.s ? 'stroke-dasharray="1 0"' : ''}/>`).join('')}</g>
    <g font-family="Inter" font-size="15" font-weight="700">${M.ciudades.map((c) => `<g class="ciudad"><circle cx="${c.x}" cy="${c.y}" r="4.5" fill="#fff"/><text x="${c.x + 7}" y="${c.y - 6}" fill="rgba(255,255,255,.9)">${c.code}</text></g>`).join('')}</g>
    <g class="avioncitos">${M.ciudades.map((c, i) => `<circle class="avion" data-i="${i}" r="4" fill="#fff" opacity="0"/>`).join('')}</g>
    <g><circle cx="${zx}" cy="${zy}" r="9" fill="#C9653B" stroke="#fff" stroke-width="2.5"/>
      <circle cx="${zx}" cy="${zy}" r="16" fill="none" stroke="#F6C99A" stroke-width="2" opacity=".6"><animate attributeName="r" from="10" to="30" dur="2.2s" repeatCount="indefinite"/><animate attributeName="opacity" from=".8" to="0" dur="2.2s" repeatCount="indefinite"/></circle>
      <text x="${zx + 16}" y="${zy + 5}" font-family="Fraunces" font-size="20" font-weight="700" fill="#fff">ZIH</text>
      <text x="${zx + 16}" y="${zy + 22}" font-family="Inter" font-size="11" fill="rgba(255,255,255,.8)">Ixtapa–Zihuatanejo</text></g>
  </svg>`;
  cont.innerHTML = svg;
  const rutas = [...cont.querySelectorAll('.ruta')], aviones = [...cont.querySelectorAll('.avion')];
  rutas.forEach((p) => { const L = p.getTotalLength(); p.dataset.l = L; p.style.strokeDasharray = `${L} ${L}`; p.style.strokeDashoffset = L; });
  let inicio = null;
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && inicio === null) { inicio = performance.now(); requestAnimationFrame(animar); } }), { threshold: 0.3 });
  io.observe(cont);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function animar(ahora) {
    const t = (ahora - inicio) / 1000;
    rutas.forEach((p, i) => {
      const L = +p.dataset.l, k = reduce ? 1 : Math.min(1, Math.max(0, (t - i * 0.12) / 1.4)), e = 1 - Math.pow(1 - k, 3);
      p.style.strokeDashoffset = (L * (1 - e)).toFixed(1);
      // avioncito: recorre la ruta en bucle una vez dibujada
      const a = aviones[i];
      if (k >= 1 && !reduce) { const f = ((t - i * 0.12 - 1.4) / 3.2 + i * 0.07) % 1, pt = p.getPointAtLength(L * f); a.setAttribute('cx', pt.x); a.setAttribute('cy', pt.y); a.setAttribute('opacity', (Math.sin(f * Math.PI) * 0.95).toFixed(2)); }
    });
    requestAnimationFrame(animar);
  }
})();
