// Casa Akaw · mapa de ubicación ligado al scroll. Satélite real (Esri World Imagery) con MapLibre.
// Al bajar: vista del aeropuerto ZIH → se dibuja la ruta real por carretera (OSRM, data/ruta-zih.json)
// → la cámara baja en 3D sobre Casa Akaw → aparece el camino a la playa. Coordenadas aproximadas.
(() => {
  const sec = document.getElementById('ubicacion'), cont = document.getElementById('mapa-ubic');
  if (!sec || !cont) return;
  const CASA = [-101.7663, 17.8450], PLAYA = [-101.76954, 17.84403], ZIH = [-101.4620, 17.6036], TRONCONES = [-101.7212, 17.7802];
  const gm = document.getElementById('ub-gmaps'); if (gm) gm.href = `https://www.google.com/maps/search/?api=1&query=${CASA[1]},${CASA[0]}`;
  const pasos = [...sec.querySelectorAll('[data-ubic]')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let iniciado = false;
  const arrancar = () => {
    if (iniciado || !window.maplibregl) return; iniciado = true;
    const movil = innerWidth < 760;
    const mapa = new maplibregl.Map({
      container: cont, attributionControl: { compact: true }, interactive: false, fadeDuration: 0,
      style: { version: 8, sources: { sat: { type: 'raster', tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'], tileSize: 256, maxzoom: 18, attribution: 'Imagery © Esri, Maxar, Earthstar Geographics' } },
        layers: [{ id: 'sat', type: 'raster', source: 'sat', paint: { 'raster-saturation': 0.1, 'raster-contrast': 0.08 } }] },
      center: [-101.62, 17.72], zoom: movil ? 9.2 : 10, pitch: 0, bearing: 0,
    });
    const mk = (cls, html, lnglat, anchor = 'left') => { const el = document.createElement('div'); el.className = 'mk ' + cls; el.innerHTML = html; new maplibregl.Marker({ element: el, anchor }).setLngLat(lnglat).addTo(mapa); return el; };
    const mZih = mk('', '<i></i>ZIH ✈', ZIH), mTro = mk('', '<i></i>TRONCONES', TRONCONES);
    const mCasa = mk('mk-casa', '<span class="logo"></span>CASA AKAW', CASA, 'bottom');
    const mPlaya = mk('mk-ola', '<i></i>PLAYA LA SALADITA', PLAYA);
    let ruta = null;
    fetch('data/ruta-zih.json').then((r) => r.json()).then((d) => { ruta = d.coords; const b = document.getElementById('ub-min'); if (b) b.textContent = `${d.min} min`; }).catch(() => {});
    addEventListener('resize', () => { mapa.resize(); ultimo = -1; });
    mapa.on('load', () => {
      mapa.resize();
      mapa.addSource('ruta', { type: 'geojson', data: { type: 'Feature', geometry: { type: 'LineString', coordinates: [ZIH, ZIH] } } });
      mapa.addLayer({ id: 'ruta-halo', type: 'line', source: 'ruta', paint: { 'line-color': '#C9653B', 'line-width': 10, 'line-opacity': 0.35, 'line-blur': 4 }, layout: { 'line-cap': 'round', 'line-join': 'round' } });
      mapa.addLayer({ id: 'ruta', type: 'line', source: 'ruta', paint: { 'line-color': '#F6C99A', 'line-width': 3.5 }, layout: { 'line-cap': 'round', 'line-join': 'round' } });
      mapa.addSource('pie', { type: 'geojson', data: { type: 'Feature', geometry: { type: 'LineString', coordinates: [CASA, CASA] } } });
      mapa.addLayer({ id: 'pie', type: 'line', source: 'pie', paint: { 'line-color': '#7fe3d6', 'line-width': 4, 'line-dasharray': [1, 1.6] }, layout: { 'line-cap': 'round' } });
      requestAnimationFrame(cuadro);
    });
    const ez = (x) => { x = Math.min(1, Math.max(0, x)); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
    const lerp = (a, b, k) => a + (b - a) * k;
  const CAMINO = [CASA, [-101.76667, 17.84461], [-101.76706, 17.84423], [-101.76716, 17.84404], [-101.76725, 17.84383], [-101.76742, 17.8435], [-101.76755, 17.84336], [-101.76774, 17.84362], [-101.76796, 17.84367], [-101.76833, 17.8435], [-101.76871, 17.84351], [-101.76954, 17.84351], [-101.7705, 17.8436], [-101.7715, 17.8437], [-101.7716, 17.8443], [-101.77185, 17.8451], [-101.77205, 17.8458]];
 const tramosC = []; let totalC = 0;
 for (let i = 1; i < CAMINO.length; i++) { const d = Math.hypot(CAMINO[i][0] - CAMINO[i - 1][0], CAMINO[i][1] - CAMINO[i - 1][1]); tramosC.push(d); totalC += d; }
 const parcial = (k) => { let obj = k * totalC; const pts = [CAMINO[0]]; for (let i = 1; i < CAMINO.length; i++) { if (obj <= 0) break; const d = tramosC[i - 1]; if (obj >= d) { pts.push(CAMINO[i]); obj -= d; } else { pts.push([lerp(CAMINO[i - 1][0], CAMINO[i][0], obj / d), lerp(CAMINO[i - 1][1], CAMINO[i][1], obj / d)]); obj = 0; } } return pts.length > 1 ? pts : [CAMINO[0], CAMINO[0]]; };
    let ultimo = -1;
    function cuadro() {
      const r = sec.getBoundingClientRect(), tot = sec.offsetHeight - innerHeight, p = reduce ? 1 : Math.min(1, Math.max(0, -r.top / Math.max(1, tot)));
      if (Math.abs(p - ultimo) > 0.0005 && r.bottom > 0 && r.top < innerHeight) {
        ultimo = p;
        // 1) ruta ZIH → Casa Akaw (0.05–0.4)
        const kR = ez((p - 0.05) / 0.35);
        if (ruta && mapa.getSource('ruta')) { const n = Math.max(2, Math.round(kR * ruta.length)); mapa.getSource('ruta').setData({ type: 'Feature', geometry: { type: 'LineString', coordinates: ruta.slice(0, n) } }); }
        // 2) la cámara baja sobre Casa Akaw (0.4–0.8)
        const kC = ez((p - 0.4) / 0.4);
        // Casa Akaw se acerca al centro en línea recta en pantalla (el desplazamiento se escala con el zoom)
        const z0 = movil ? 9.2 : 10, z1 = movil ? 15.7 : 16.2, z = lerp(z0, z1, kC);
        const fin = [(CASA[0] + PLAYA[0]) / 2, (CASA[1] + PLAYA[1]) / 2], ini = [-101.62, 17.72];
        const f = (1 - kC) * Math.pow(2, z0 - z);
        mapa.jumpTo({ center: [fin[0] + (ini[0] - fin[0]) * f, fin[1] + (ini[1] - fin[1]) * f], zoom: z, pitch: lerp(0, 55, kC), bearing: lerp(0, -78, kC), padding: movil ? { top: 230, bottom: 60, left: 0, right: 0 } : { left: 460, top: 0, right: 0, bottom: 0 } });
        // 3) camino a la playa (0.8–0.95)
        const kP = ez((p - 0.8) / 0.15);
 if (mapa.getSource('pie')) mapa.getSource('pie').setData({ type: 'Feature', geometry: { type: 'LineString', coordinates: parcial(kP) } });
        mZih.style.opacity = String(1 - kC); mTro.style.opacity = String(Math.min(kR, 1 - kC) > 0 ? 1 - kC : 0);
        mPlaya.style.opacity = String(kP); mCasa.style.opacity = String(Math.max(0.6, kR));
        const act = p < 0.12 ? 0 : p < 0.42 ? 1 : p < 0.8 ? 2 : 3;
        pasos.forEach((el, i) => el.classList.toggle('on', i === act));
      }
      requestAnimationFrame(cuadro);
    }
  };
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { const t = setInterval(() => { if (window.maplibregl) { clearInterval(t); arrancar(); } }, 100); o.disconnect(); } }, { rootMargin: '100% 0px' }).observe(sec);
})();
