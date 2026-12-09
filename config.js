// Configuración de Casa Akaw (7-oct-2026). Un solo lugar para tarifas, unidades
// y políticas. El backend (supabase/) usa los mismos valores desde la tabla
// `tipos`; este archivo es lo que ve la página y lo que usa el modo demo.
//
// Tarifas reales: «Tarifario Casa Akaw 2026-2027 AUTORIZADO» (Mateo, 23-nov-2026),
// en MXN por noche, por temporada y por largo de estancia, con los números del
// archivo tal cual (sus descuentos van encadenados: cada tramo sale del anterior).
// Respuestas del encargado (24-nov-2026): la tabla es la buena (descuentos encadenados),
// 30 noches = tramo 21-30, precios + IVA, inventario real abajo, el Double no tiene aire.
// Peak Premium: base de pico por noche, sin descuento; fechas PROVISIONALES.
window.AKAW = {
  // URL de las funciones de Supabase. Vacía = MODO DEMO (no cobra nada, simula
  // disponibilidad y lleva a la confirmación). Al tener el proyecto:
  // 'https://<proyecto>.supabase.co/functions/v1'
  api: '',
  // Admin (admin.html): proyecto de Supabase propio de Casa Akaw. La llave es la pública
  // (publishable/anon); los datos solo salen por la función con sesión de un admin.
  admin: { supabase: '', llave: '', api: '' },

  moneda: 'MXN',
  anticipo: 0.50, tarifaMascota: 750, // se cobra al reservar
    diasCobroSaldo: 0,         // el saldo se cobra el día de la llegada
  minNoches: 1,               // el tarifario cotiza desde 1 noche
  checkIn: '15:00',
  checkOut: '11:00',
  impuestosIncluidos: false, // las tarifas de la tabla son SIN IVA
  iva: 0.16,                 // se suma al total; el huésped ve el total con IVA

  whatsapp: '527551363231',  // el de casaakaw.com
  telefono: '+52 55 4161 1731',
  email: 'reservations@casaakaw.com',
  instagram: 'https://www.instagram.com/casa.akaw/',

  // Temporadas por mes de cada noche (1 = enero).
  temporadas: { baja: [8, 9, 10], alta: [5, 6, 7, 11], pico: [12, 1, 2, 3, 4] },
  // Tramos por noches totales de la estancia: 1-6, 7-20, 21-30 y 31 o más.
  tramos: [1, 7, 21, 31],
  // Navidad/Año Nuevo y Semana Santa = Peak Premium: sin descuento por estancia
  // larga, a la base de temporada pico (encargado, 24-nov-2026). Fechas provisionales:
  // 20-dic-2026 al 5-ene-2027 y 21 al 27-mar-2027. [primera noche, día de salida).
  premium: [['2026-12-20', '2027-01-06'], ['2027-03-21', '2027-03-28']],
  // Inventario real por variante (18 shacks, encargado 24-nov-2026).
  unidades: { 'single': 4, 'single-ac': 8, 'luxury': 3, 'luxury-ac': 1, 'double': 2 },
  // MXN por noche: [1-6, 7-20, 21-30, 31+] por temporada y por variante.
  tarifas: {
    'single':    { baja: [800, 640, 480, 336],    alta: [1040, 832, 624, 436.8],    pico: [1400, 1120, 840, 546] },
    'single-ac': { baja: [1000, 800, 600, 420],   alta: [1235, 988, 741, 518.7],    pico: [1520, 1216, 912, 592.8] },
    'luxury':    { baja: [1200, 960, 720, 504],   alta: [1300, 1040, 780, 546],     pico: [1600, 1280, 960, 624] },
    'luxury-ac': { baja: [1500, 1200, 900, 630],  alta: [1820, 1456, 1092, 764.4],  pico: [2240, 1792, 1344, 873.6] },
    'double':    { baja: [2000, 1600, 1200, 840], alta: [2300, 1840, 1380, 966],    pico: [2500, 2000, 1500, 975] },
  },

  tipos: [
    { id: 'single', ac: 'single-ac', mascotas: true, huespedes: 2,
      m2: 28, interior: 17, terraza: 11, camas: { en: '1 queen bed', es: '1 cama queen' },
      img: 'img/tipo-sencilla-1.jpg', galeria: ['img/tipo-sencilla-1.jpg','img/tipo-sencilla-2.jpg','img/tipo-sencilla-3.jpg','img/tipo-sencilla-4.jpg'], galeriaAc: ['img/tipo-sencilla-ac-1.jpg','img/tipo-sencilla-ac-2.jpg','img/tipo-sencilla-ac-3.jpg','img/tipo-sencilla-ac-4.jpg'],
      nombre: { en: 'Single Surf Shack', es: 'Single Surf Shack' },
      desc: { en: 'A cozy beach retreat for solo travelers or couples: queen bed, private bathroom, a work nook and a private terrace for your morning coffee.',
              es: 'Un refugio de playa para viajar solo o en pareja: cama queen, baño privado, rincón de trabajo y terraza privada para el café de la mañana.' } },
    { id: 'double', huespedes: 4,
      m2: 58, interior: 38, terraza: 22, camas: { en: '2 beds', es: '2 camas' },
      img: 'img/tipo-doble-1.jpg', galeria: ['img/tipo-doble-1.jpg','img/tipo-doble-2.jpg','img/tipo-doble-3.jpg','img/tipo-doble-4.jpg'],
      nombre: { en: 'Double Surf Shack', es: 'Double Surf Shack' },
      desc: { en: 'Two beds, a hangout area and a big private terrace. Made for friends on a surf trip or families. Ceiling fans and natural cross-ventilation, no A/C.',
              es: 'Dos camas, área para convivir y una terraza privada amplia. Hecha para amigos en viaje de surf o familias. Ventiladores de techo y ventilación natural, sin aire acondicionado.' } },
    { id: 'luxury', ac: 'luxury-ac', huespedes: 2,
      m2: 58, interior: 36, terraza: 22, camas: { en: '1 queen bed · kitchenette', es: '1 cama queen · cocineta' },
      img: 'img/tipo-luxury-1.jpg', galeria: ['img/tipo-luxury-1.jpg','img/tipo-luxury-2.jpg','img/tipo-luxury-3.jpg','img/tipo-luxury-4.jpg'], galeriaAc: ['img/tipo-luxury-1.jpg','img/tipo-luxury-2.jpg','img/tipo-luxury-3.jpg','img/tipo-luxury-4.jpg'],
      nombre: { en: 'Luxury Surf Shack', es: 'Luxury Surf Shack' },
      desc: { en: 'Our most spacious shack for two: plush queen bed, dining area with kitchenette and a terrace facing the green.',
              es: 'La más amplia para dos: cama queen, comedor con cocineta y una terraza con vista verde.' } },
  ],
};

// Precio de una estancia, noche por noche. id = variante ('single', 'single-ac', …).
// Devuelve en MXN redondeados a pesos: base (sin descuento), ahorro, subtotal
// (con descuento, sin IVA), iva, total (con IVA) y nightly (subtotal / noches).
(() => {
  const C = window.AKAW;
  const dia = (iso, d) => { const x = new Date(iso + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + d); return x.toISOString().slice(0, 10); };
  C.temporada = (iso) => { const m = +iso.slice(5, 7); return Object.keys(C.temporadas).find((k) => C.temporadas[k].includes(m)); };
  C.esPremium = (iso) => C.premium.some(([a, b]) => iso >= a && iso < b);
  C.tipoDe = (id) => C.tipos.find((x) => x.id === id || x.ac === id);
  C.cotizar = (id, entrada, salida) => {
    const n = Math.round((new Date(salida + 'T12:00:00Z') - new Date(entrada + 'T12:00:00Z')) / 864e5);
    const tramo = C.tramos.reduce((t, desde, i) => (n >= desde ? i : t), 0);
    let total = 0, base = 0;
    for (let i = 0; i < n; i++) {
      const d = dia(entrada, i), premium = C.esPremium(d), r = C.tarifas[id][premium ? 'pico' : C.temporada(d)];
      base += r[0]; total += premium ? r[0] : r[tramo];
    }
    const subtotal = Math.round(total), iva = Math.round(subtotal * C.iva);
    base = Math.round(base);
    return { noches: n, base, ahorro: base - subtotal, subtotal, iva, total: subtotal + iva, nightly: n ? Math.round(subtotal / n) : 0 };
  };
  // «desde»: la noche más barata de 1 a 6 noches (temporada baja, sin aire)
  C.galeriaDe = (id) => { const x = C.tipoDe(id); if (!x) return []; return (x.ac === id && x.galeriaAc) ? x.galeriaAc : (x.galeria || []); };
C.fotoDe = (id) => { const g = C.galeriaDe(id); return g.length ? g[0] : ((C.tipoDe(id) || {}).img || ''); };
C.desde = (id) => Math.min(...Object.values(C.tarifas[id]).map((r) => r[0]));
})();
