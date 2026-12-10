// Casa Akaw · página y flujo de reserva (7-oct-2026).
// Sin dependencias. Si AKAW.api está vacío, el flujo corre en MODO DEMO:
// simula disponibilidad y lleva a gracias.html sin cobrar nada.
(() => {
  const C = window.AKAW;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // ---------------------------------------------------------------- textos
  const T = {
    en: {
      demo: 'Demo mode · no payment is processed', n1: 'Surf shacks', n2: 'Amenities', n3: 'Gallery', n4: 'Getting here', n5: 'FAQ', n6: 'Retreats & groups', gr_eti: 'Groups & retreats', gr_h2: 'Bring your <em>whole crew.</em>', gr_p: 'Take over the whole property with your group: 18 shacks at Playa La Saladita, with the palapa, the pool and the rooftop wellness deck for your retreat.', gr_boton: 'See retreats & groups', reservar: 'Book now',
      p_eti: 'Playa La Saladita · Guerrero, Mexico', p_h1: 'Surf, eat, siesta, <em>repeat.</em>',
      p_lead: "18 eco surf shacks made from upcycled shipping containers, with a pool, co-working and a yoga deck, close to one of Mexico's longest left points.",
      llegada: 'Check-in', salida: 'Check-out', huespedes: 'Guests', ver: 'Check availability',
      i_eti: 'Casa Akaw', i_h2: 'Work and play in your <em>favorite backyard.</em>',
      i_p1: 'Each shack is a private sanctuary built from 20 and 40-foot steel containers, fully insulated and designed for the ocean breeze. Communal spaces bring the surf community together.',
      i_p2: 'Pick a mango, a papaya or a lime on your way to the pool: Casa Akaw grows among edible trees, and it was designed and constructed following EDGE green building guidelines, with a focus on upcycling, improving energy and water efficiency.',
      s1: 'EDGE guidelines', s2: 'Upcycled containers', s3: 'Zero single-use plastic', s4: 'Water treatment plant',
      sh_eti: 'Surf shacks', sh_h2: 'Three ways to <em>stay.</em>', sh_p: 'Every shack has a private bathroom, a private terrace and Starlink Wi-Fi for remote work.', larga_estancia: 'Week from {s} · Month from {m}', ahorro_directo: 'Booking direct saves you the platform commission.', filtro_ac: 'Air conditioning', filtro_cocina: 'Private kitchenette', filtro_huesp: 'Guests', cj_eti: 'Orientation', cj_h2: 'The property', cj_p: 'Choose your shack type and tell us the block you prefer: our team assigns you a unit in that block, subject to availability.', cj_a: 'Block A', cj_b: 'Block B', cj_c: 'Block C',
      mp_eti: 'Master plan', mp_h2: '18 shacks, two floors, <em>one community.</em>',
      mp1: 'Two-floor modular architecture with private units and shared spaces', mp2: 'Containers fully insulated for the hot climate, with optimal airflow',
      mp3: 'Zero-kilometer construction materials and native landscaping', mp4: 'Low energy consumption and our own water treatment plant',
      sat_eti: 'Remote work', sat_h2: 'Surf at dawn, <em>ship by noon.</em>', sat_p: 'High-speed Starlink satellite internet across the property, from your shack to the air-conditioned co-working room. Video calls included.', sat_c1: 'Starlink', sat_c2: 'A/C co-working', sat_c3: 'Wi-Fi in every shack',
      cw_eti: 'Co-working', cw_h2: 'An office with a <em>jungle view.</em>', cw_p: 'An air-conditioned room with long hardwood tables, power outlets at every seat, natural light and Starlink. When you need a break, the lounge with hand-drawn ocean murals is right next door.', cw1: 'Air-conditioned', cw2: 'Outlets at every seat', cw3: 'Starlink Wi-Fi', cw4: 'Lounge & library',
      loc_eti: 'Location', loc_h2: 'A short walk to <em>the lineup.</em>', loc1: 'Land at Ixtapa–Zihuatanejo airport', loc2: 'Drive north along the coast road', loc3: 'Among mango trees in La Saladita', loc4: 'Walk to Playa La Saladita, about 360 m away', loc_ir: 'Open in Google Maps',
      am_eti: 'Amenities', am_h2: 'Everything a surf trip <em>needs.</em>', am1: 'Pool', am1p: 'Cool off between sessions.', am2: 'Co-working & lounge', am2p: 'Air-conditioned, with Starlink Wi-Fi and outlets at every seat.',
      am3: 'Grill & fire pit', am3p: 'Sunset BBQs with your crew.', am4: 'Yoga & workout deck', am4p: 'Stretch out the paddle.', am5: 'Palapa', am5p: 'The heart of Casa Akaw: shade, hammocks and long tables under the thatch.', am5alt: 'Palapa dining area with hammocks', am6: 'Restaurant & kitchen', am6p: 'Meals and drinks from our container kitchen, right by the palapa.', am6alt: "The on-site restaurant's container kitchen",
      cita: '“The best surfer out there is the one having the most fun.”', ga_eti: 'Gallery', ga_h2: 'Life at <em>Casa Akaw.</em>',
      ub_eti: 'La Saladita, Guerrero', ub_h2: 'A long, playful <em>left.</em>',
      ub_p: 'La Saladita is a long left point over rock and sand that links clean sections and stays fun for longboards and beginners. Troncones, a surf and yoga town, is a short drive south.',
      d1: 'From Zihuatanejo International Airport (ZIH)', d2: 'To Playa Troncones by car', d3: 'North of Ixtapa Zihuatanejo',
      fq_h2: 'Good to <em>know.</em>', ci_eti: 'Book direct', ci_h2: 'Your shack is <em style="color:#F6C99A">waiting.</em>',
      ci_p: 'Book on our site: secure payment and instant confirmation.', f_p: 'Modern and sustainable surf shacks in Playa La Saladita, Guerrero, Mexico.', f_c: 'Contact', f_r: 'Stay',
      paso1: 'Dates', paso2: 'Details', paso3: 'Pay', atras: 'Back',
      noche: 'night', noches: 'nights', desde: 'from', por_noche: '/ night', reservar_tipo: 'Book', galeria_nota: 'Representative photos of this shack type. Decoration and details may vary by assigned unit.', hasta: 'Up to', huesp: 'guests', interior: 'indoor', terraza: 'terrace', total: 'total',
      elige: 'Choose your shack', fechas_inv: 'Choose valid dates (minimum {n} night).', sin_disp: 'Sold out for these dates', quedan: 'Only {n} left', cap: 'Max {n} guests',
      continuar: 'Continue', nombre: 'Full name', email: 'Email', tel: 'WhatsApp / phone', pais: 'Country', hora: 'Estimated arrival time', notas: 'Anything we should know?',
      pet_tag: 'Pet friendly',
      filtro_mascotas: 'Pet friendly',
      mascota_pregunta: "I'm traveling with a pet",
      mascota_cantidad: 'Number of pets',
      mascota_politica_titulo: 'See the pet policy',
      mascota_politica_intro: 'Pets are welcome in our pet-friendly Single Shacks. Pet-friendly units are limited, so pets are subject to availability: booking with a pet lets us know in advance and we assign you one of them. By booking with a pet, you agree to our pet policy:',
      mascota_politica_lista: [
        'You are responsible for keeping your pet under your control and supervision at all times.',
        'Pets must be kept on a leash in all areas of Casa Akaw, including the pool area, restaurant, garden, hallways and parking lot.',
        'Pets may not be left alone in the shack at any time.',
        'Pets may not use the pool, or lie or rest on any furniture, including beds, sofas, chairs, cushions and sun loungers.',
        "Please do not use Casa Akaw's sheets, towels or linens for your pet. Bring your pet's own towels and bedding.",
        'Please pick up after your pet and dispose of droppings promptly and properly.',
        'You are fully responsible for anything your pet causes, including bites, damage to property or furniture, and excessive barking.',
        'A pet fee of $750 MXN per pet, per stay (plus IVA) applies, for deep cleaning.',
        ],
      mascota_acepto: 'I have read and accept the pet policy',
      mascota_falta: 'Please read and accept the pet policy to continue with a pet.',
      mascota_cargo: 'Pet fee (deep cleaning) × {n}',
      resena_google: 'Google review',
      about_h2: 'About us',
      about_p1: 'Casa Akaw is not a hotel. It is a small community of 18 eco surf shacks built from upcycled shipping containers in Playa La Saladita, Guerrero, a six-minute walk from one of Mexico\'s longest left point breaks. Opened in 2024, designed following EDGE green building guidelines and built as a 100% Mexican project, Casa Akaw grew out of more than a decade of work in sustainability and a deep connection to the outdoors. Behind it is Devva, a group created to build projects that reconnect people with nature.',
      about_p2: 'Our mission is simple: strengthen the connection with nature and with the local community, and keep our impact as low as possible. Through surfing, we reconnect with the natural world and learn to respect it. Casa Akaw was made for surfers, remote workers and slow travelers: surf at dawn, afternoons in the coworking, evenings under the mango trees.',
      about_cita: 'This gem is nestled between mango groves, everything is very clean and modern while also giving cool surf shack vibes. The man even climbed a coconut tree for us one morning when he heard us talking about wanting cocos.',
      about_cita_autor: 'Indica Hoogen, Google review · 4.8 ★ on Google',
      resenas_h2: 'What guests say',
      resenas_insignia: '4.8 ★ on Google · 12 reviews',
      resenas_mas: 'Read more on Google',
      resenas: [
        ['Indica Hoogen', "10/10 recommend staying at Casa Akaw when visiting Saladita!! This gem is nestled between mango groves and has gorgeous views from the rooftop hammock & yoga deck, everything is very clean and modern while also giving cool surf shack vibes... it's so peaceful and quiet I got the best sleep."],
        ['Justine Kerr Denis', 'Best place to stay in La Saladita. Everything about this place is perfect. Walking distance to the beach/surf, rooms are fully equiped, super clean, coworking space with A/C, shaded pool and spaces to chill during the day. We booked for 2 months before arriving and very happy we did.'],
        ['Paulina Sidorowicz', 'After several weeks of traveling along the coast and staying in basic, rustic cabanas, it felt wonderful to experience a bit of luxury. Casa Akaw offers great value for money. The place is exceptionally clean and well-maintained by friendly staff.'],
        ['Theresa E Soley', 'I really enjoyed my time at Akaw. It has nice personal balconies as well as a shared deck for yoga, kitchen, air-conditioned workspace, and pool. Highly recommend for digital nomads who want to be five minutes from an incredible left!'],
        ['MAD CRIPTO MX', 'Great place to stay at Playa La Saladita one of the best surfing spots in Mexico. There is a restaurant and convenience store right next to Casa Akaw and the beach is like 5 minute walk.'],
        ],
      colab_h2: 'Collaborations',
      colab_p: "We love working with people who create, teach and share. One thing we don't do: exchanges for free nights. Collaborations at Casa Akaw work through a preferential rate plus the work you propose, agreed in advance with our team. We're open to proposals from influencers and content creators, yoga and wellness teachers, photographers, and anyone who feels aligned with this place. Tell us what you have in mind: <a href='mailto:reservations@casaakaw.com'>reservations@casaakaw.com</a>",
      acepto: 'I accept the cancellation policy and house rules.', faltan: 'Please fill in your name, a valid email and phone, and accept the policy.',
      resumen: 'Summary', tarifa: '{n} nights × {t}', tarifa_base: '{n} nights at season rate', desc_larga: 'Long-stay discount ({n} nights)', sin_ac: 'No A/C', con_ac: 'With A/C', ac_nombre: 'with A/C', ac_desde: 'With A/C from {m}', mxn: 'Rates in Mexican pesos (MXN) per night, plus VAT (IVA 16%). Longer stays pay less per night. Totals when booking include VAT.', iva_eti: 'VAT (IVA {p}%)', mas_iva: '+ VAT', con_iva: 'VAT included', subtotal: 'Subtotal', queda1: 'Only 1 left', premium_nota: 'Christmas, New Year and Holy Week nights are Peak Premium and do not get the long-stay discount.', impuestos: 'Taxes included', hoy: 'Due today ({p}%)', saldo: 'Balance, charged automatically on {f}', saldo_hoy: 'Full amount due today (arrival in less than {d} days)',
      pagar: 'Pay {m} securely', pagando: 'Redirecting to secure payment…', error_pago: "We couldn't start the payment. Please try again or contact us on WhatsApp.",
      politica: 'Cancellation: free up to 30 days before arrival (deposit refunded). Within 30 days the deposit is non-refundable. No-shows are charged in full.',
        seguro: 'Secure payment with Stripe.', anticipo_nota: `${C.anticipo * 100}% deposit to confirm your booking. The balance is charged automatically on the day of your arrival.`,
      wa_msg: 'Hi, I would like information to book at Casa Akaw.',
      dn_eti: 'From sunset to stars', dn_h2: 'Golden hour, <em style="color:#F6C99A">pool lights.</em>', dn_nota: 'Night image is an illustrative edit of the real pool photo.', mk_eti: 'Scroll into the lineup', mk_h2: 'Welcome to La Saladita', mk_p: 'One of the longest lefts in Mexico.',
      t3_eti: 'From container to shack', t3_h2: 'A second life for a <em>steel box.</em>',
      t31: 'Upcycled shipping containers', t31p: 'A rescued 20-foot steel container is where every shack starts.',
      t32: 'Opened to the breeze', t32p: 'The front opens onto a private wooden terrace with a hammock, lounge and slatted screen.',
      t33: 'Designed for surfers', t33p: 'Queen bed with nightstands, wooden closet and a private bathroom with shower.',
      t34: 'Your surf shack', t34p: 'Exactly as the architect drew it: 28 m² plus your private terrace. Welcome home.',
      o_eti: 'The wave', o_h2: 'La Saladita, a <em>wave machine.</em>',
      o_p: 'A long, consistent left point over rock and sand that links clean sections all the way to the inside. Mellow and playful, it is a favorite of longboarders and a great place to learn.',
      o1: '1 min+', o1p: 'rides on a good day', o2p: 'most consistent, with south swells', o3p: 'best: southwest swell, northeast offshore wind', o4p: 'friendly · watch for rocks and rips',
      o_f: 'Sources: Surf-Forecast, American Surf Magazine, Deepswell and local surf guides.',
      ll_eti: 'Getting here', ll_h2: 'Fly direct to <em>Zihuatanejo.</em>',
      ll_p: 'Zihuatanejo International Airport (ZIH) has non-stop flights from the US, Canada and Mexico. From there, La Saladita is about 45–50 minutes north by car.',
      ll_us: 'United States', ll_ca: 'Canada', ll_mx: 'Mexico', ll_cdmx: 'Mexico City', temp: 'Seasonal',
      ll_tr: "by car from ZIH to Casa Akaw, along the coast road. Troncones is 15 minutes south. Ask us on WhatsApp and we'll help you arrange your transfer.",
      ll_f: "Routes from the airport's published destinations (Oct 2026). Seasonal routes usually fly in winter; check schedules with each airline.",
      faq: [
        ['What time are check-in and check-out?', `Check-in from ${C.checkIn}, check-out until ${C.checkOut}. Let us know your arrival time and we'll be ready.`],
            ['How does payment work?', `You pay a ${C.anticipo * 100}% deposit when you book. The balance is charged automatically to the same card on the day of your arrival.`],
        ['What is the cancellation policy?', 'Free cancellation up to 30 days before arrival, with your deposit refunded. Within 30 days the deposit is non-refundable.'],
        ['Is there Wi-Fi for remote work?', 'Yes. There is an air-conditioned co-working room with long tables and outlets at every seat, plus Starlink Wi-Fi throughout the property.'],
        ['How do I get there?', 'Fly into Zihuatanejo (ZIH). La Saladita is about 40 minutes north by car. We can help you arrange a transfer.'],
        ['How do rates work?', 'Rates are per night in Mexican pesos (MXN), plus 16% VAT, and change by season: low season August to October, high season May to July and November, and peak season December to April. From 7 nights the nightly rate drops, from 21 nights it drops again, and from 31 nights you get our best monthly rate. Christmas, New Year and Holy Week are Peak Premium and do not get long-stay discounts.'],
        ['Can I bring my pet?', 'Yes, in our pet-friendly Single Shacks. A pet fee of $750 MXN per pet, per stay (plus IVA) applies for deep cleaning, and pet-friendly units are limited, so please tell us when you book.'],
      ],
    },
    es: {
      demo: 'Modo demo · no se cobra nada', n1: 'Surf shacks', n2: 'Amenidades', n3: 'Galería', n4: 'Cómo llegar', n5: 'Preguntas', n6: 'Retiros y grupos', gr_eti: 'Retiros y grupos', gr_h2: 'Trae a <em>todo tu grupo.</em>', gr_p: 'Reserva toda la propiedad para tu grupo: 18 shacks en Playa La Saladita, con palapa, alberca y el deck de wellness en la azotea para tu retiro.', gr_boton: 'Ver retiros y grupos', reservar: 'Reservar',
      p_eti: 'Playa La Saladita · Guerrero, México', p_h1: 'Surf, comer, siesta, <em>repetir.</em>',
      p_lead: '18 surf shacks ecológicos hechos con contenedores marítimos reciclados, con alberca, coworking y deck de yoga, cerca de una de las izquierdas más largas de México.',
      llegada: 'Llegada', salida: 'Salida', huespedes: 'Huéspedes', ver: 'Ver disponibilidad',
      i_eti: 'Casa Akaw', i_h2: 'Trabaja y juega en tu <em>patio favorito.</em>',
      i_p1: 'Cada shack es un refugio privado hecho con contenedores de acero de 20 y 40 pies, aislado y pensado para la brisa del mar. Los espacios comunes reúnen a la comunidad del surf.',
      i_p2: 'Corta un mango, una papaya o un limón camino a la alberca: Casa Akaw crece entre árboles frutales y fue diseñada y construida siguiendo los lineamientos de construcción verde EDGE, con enfoque en el reciclaje y en mejorar la eficiencia de energía y agua.',
      s1: 'Lineamientos EDGE', s2: 'Contenedores reciclados', s3: 'Cero plástico de un solo uso', s4: 'Planta de tratamiento de agua',
      sh_eti: 'Surf shacks', sh_h2: 'Tres formas de <em>quedarte.</em>', sh_p: 'Todos tienen baño privado, terraza privada y wifi Starlink para trabajar a distancia.', larga_estancia: 'Semana desde {s} · Mes desde {m}', ahorro_directo: 'Reservando directo te ahorras la comisión de la plataforma.', filtro_ac: 'Aire acondicionado', filtro_cocina: 'Cocineta privada', filtro_huesp: 'Nº de huéspedes', cj_eti: 'Orientación', cj_h2: 'El conjunto', cj_p: 'Elige tu tipo de shack e indícanos el bloque que prefieres: el equipo te asigna una unidad en ese bloque según disponibilidad.', cj_a: 'Bloque A', cj_b: 'Bloque B', cj_c: 'Bloque C',
      mp_eti: 'Plan maestro', mp_h2: '18 shacks, dos pisos, <em>una comunidad.</em>',
      mp1: 'Arquitectura modular de dos pisos con unidades privadas y espacios compartidos', mp2: 'Contenedores aislados para el clima cálido, con ventilación óptima',
      mp3: 'Materiales de kilómetro cero y paisajismo nativo', mp4: 'Bajo consumo de energía y planta propia de tratamiento de agua',
      sat_eti: 'Trabajo remoto', sat_h2: 'Surf al amanecer, <em>entregas al mediodía.</em>', sat_p: 'Internet satelital Starlink de alta velocidad en toda la propiedad, desde tu shack hasta el coworking con aire acondicionado. Videollamadas incluidas.', sat_c1: 'Starlink', sat_c2: 'Coworking con A/C', sat_c3: 'Wifi en cada shack',
      cw_eti: 'Coworking', cw_h2: 'Una oficina con <em>vista a la selva.</em>', cw_p: 'Un salón con aire acondicionado, mesas largas de madera, contactos en cada lugar, luz natural y Starlink. Para el descanso, el lounge con murales del océano dibujados a mano está a un lado.', cw1: 'Aire acondicionado', cw2: 'Contactos en cada lugar', cw3: 'Wifi Starlink', cw4: 'Lounge y biblioteca',
      loc_eti: 'Ubicación', loc_h2: 'A unos pasos <em>de la ola.</em>', loc1: 'Aterrizas en el aeropuerto de Ixtapa–Zihuatanejo', loc2: 'Manejas al norte por la carretera costera', loc3: 'Entre árboles de mango en La Saladita', loc4: 'Caminas a Playa La Saladita, a unos 360 m', loc_ir: 'Abrir en Google Maps',
      am_eti: 'Amenidades', am_h2: 'Todo lo que un viaje de surf <em>necesita.</em>', am1: 'Alberca', am1p: 'Para refrescarte entre sesiones.', am2: 'Coworking y lounge', am2p: 'Con aire acondicionado, wifi Starlink y contactos en cada lugar.',
      am3: 'Asador y fogata', am3p: 'Carne asada al atardecer.', am4: 'Deck de yoga y ejercicio', am4p: 'Estira después de remar.', am5: 'Palapa', am5p: 'El corazón de Casa Akaw: sombra, hamacas y mesas largas bajo la palma.', am5alt: 'Comedor de la palapa con hamacas', am6: 'Restaurante y cocina', am6p: 'Comida y bebidas de nuestra cocina en contenedor, junto a la palapa.', am6alt: 'La cocina en contenedor del restaurante',
      cita: '“El mejor surfista es el que más se divierte.”', ga_eti: 'Galería', ga_h2: 'La vida en <em>Casa Akaw.</em>',
      ub_eti: 'La Saladita, Guerrero', ub_h2: 'Una izquierda larga y <em>divertida.</em>',
      ub_p: 'La Saladita es una izquierda larga sobre roca y arena que conecta secciones limpias y es ideal para longboard y principiantes. Troncones, pueblo de surf y yoga, está a pocos minutos al sur.',
      d1: 'Del Aeropuerto Internacional de Zihuatanejo (ZIH)', d2: 'A Playa Troncones en auto', d3: 'Al norte de Ixtapa Zihuatanejo',
      fq_h2: 'Bueno <em>saberlo.</em>', ci_eti: 'Reserva directo', ci_h2: 'Tu shack te <em style="color:#F6C99A">espera.</em>',
      ci_p: 'Reserva en nuestra página: pago seguro y confirmación inmediata.', f_p: 'Surf shacks modernos y sustentables en Playa La Saladita, Guerrero, México.', f_c: 'Contacto', f_r: 'Hospedaje',
      paso1: 'Fechas', paso2: 'Datos', paso3: 'Pago', atras: 'Atrás',
      noche: 'noche', noches: 'noches', desde: 'desde', por_noche: '/ noche', reservar_tipo: 'Reservar', galeria_nota: 'Fotos de referencia de este tipo de shack. La decoración y los detalles pueden variar según la unidad asignada.', hasta: 'Hasta', huesp: 'huéspedes', interior: 'interior', terraza: 'terraza', total: 'total',
      elige: 'Elige tu shack', fechas_inv: 'Elige fechas válidas (mínimo {n} noche).', sin_disp: 'Sin disponibilidad en esas fechas', quedan: 'Quedan {n}', cap: 'Máximo {n} huéspedes',
      continuar: 'Continuar', nombre: 'Nombre completo', email: 'Correo', tel: 'WhatsApp / teléfono', pais: 'País', hora: 'Hora estimada de llegada', notas: '¿Algo que debamos saber?',
        pet_tag: 'Pet friendly',
    filtro_mascotas: 'Pet friendly',
    mascota_pregunta: 'Viajo con mascota',
    mascota_cantidad: 'Número de mascotas',
    mascota_politica_titulo: 'Ver la política de mascotas',
    mascota_politica_intro: 'Las mascotas son bienvenidas en nuestros Single Shacks pet friendly. Las unidades pet friendly son limitadas, así que las mascotas están sujetas a disponibilidad: al reservar con mascota nos avisas con anticipación y te asignamos una de ellas. Al reservar con mascota, aceptas nuestra política de mascotas:',
    mascota_politica_lista: [
    'Eres responsable de mantener a tu mascota bajo tu control y vigilancia en todo momento.',
    'El uso de correa es obligatorio en todas las áreas de Casa Akaw, incluyendo alberca, restaurante, jardín, pasillos y estacionamiento.',
    'No se permite dejar a la mascota sola dentro del shack en ningún momento.',
    'Las mascotas no pueden usar la alberca, ni echarse o descansar en ningún mueble, incluyendo camas, sillones, sillas, cojines y camastros.',
    'No utilices sábanas, toallas ni blancos de Casa Akaw para tu mascota. Trae sus propias toallas y cobijas.',
    'Recoge las heces de tu mascota y deséchalas de inmediato y de manera apropiada.',
    'Eres totalmente responsable de cualquier inconveniente que tu mascota ocasione, incluyendo mordeduras, daños a bienes o mobiliario y ladridos excesivos.',
    'Aplica un cargo por mascota de $750 MXN por mascota, por estancia (más IVA), por concepto de limpieza profunda.',
    ],
    mascota_acepto: 'Leí y acepto la política de mascotas',
    mascota_falta: 'Lee y acepta la política de mascotas para continuar con mascota.',
    mascota_cargo: 'Cargo por mascota (limpieza profunda) × {n}',
    resena_google: 'Reseña de Google',
    about_h2: 'Nosotros',
    about_p1: 'Casa Akaw no es un hotel. Es una pequeña comunidad de 18 eco surf shacks hechos con contenedores reciclados en Playa La Saladita, Guerrero, a seis minutos caminando de una de las izquierdas más largas de México. Abrió en 2024, diseñado siguiendo los lineamientos de construcción sustentable EDGE y construido como un proyecto 100% mexicano. Casa Akaw nace de más de una década de trabajo en sustentabilidad y de una conexión profunda con la vida al aire libre. Detrás está Devva, un grupo creado para construir proyectos que reconectan a las personas con la naturaleza.',
    about_p2: 'Nuestra misión es simple: fortalecer la conexión con la naturaleza y con la comunidad local, y mantener nuestro impacto lo más bajo posible. A través del surf, reconectamos con el entorno natural y aprendemos a respetarlo. Casa Akaw está pensado para surfistas, trabajadores remotos y viajeros sin prisa: surf al amanecer, tardes en el coworking, atardeceres bajo los mangos.',
    about_cita: 'This gem is nestled between mango groves, everything is very clean and modern while also giving cool surf shack vibes. The man even climbed a coconut tree for us one morning when he heard us talking about wanting cocos.',
    about_cita_autor: 'Indica Hoogen, reseña de Google · 4.8 ★ en Google',
    resenas_h2: 'Lo que dicen nuestros huéspedes',
    resenas_insignia: '4.8 ★ en Google · 12 reseñas',
    resenas_mas: 'Leer más en Google',
    resenas: [
  ['Indica Hoogen', "10/10 recommend staying at Casa Akaw when visiting Saladita!! This gem is nestled between mango groves and has gorgeous views from the rooftop hammock & yoga deck, everything is very clean and modern while also giving cool surf shack vibes... it's so peaceful and quiet I got the best sleep."],
    ['Justine Kerr Denis', 'Best place to stay in La Saladita. Everything about this place is perfect. Walking distance to the beach/surf, rooms are fully equiped, super clean, coworking space with A/C, shaded pool and spaces to chill during the day. We booked for 2 months before arriving and very happy we did.'],
    ['Paulina Sidorowicz', 'After several weeks of traveling along the coast and staying in basic, rustic cabanas, it felt wonderful to experience a bit of luxury. Casa Akaw offers great value for money. The place is exceptionally clean and well-maintained by friendly staff.'],
    ['Theresa E Soley', 'I really enjoyed my time at Akaw. It has nice personal balconies as well as a shared deck for yoga, kitchen, air-conditioned workspace, and pool. Highly recommend for digital nomads who want to be five minutes from an incredible left!'],
    ['MAD CRIPTO MX', 'Great place to stay at Playa La Saladita one of the best surfing spots in Mexico. There is a restaurant and convenience store right next to Casa Akaw and the beach is like 5 minute walk.'],
    ],
    colab_h2: 'Colaboraciones',
    colab_p: "Nos encanta trabajar con personas que crean, enseñan y comparten. Algo que no hacemos: intercambios por noches gratis. Las colaboraciones en Casa Akaw funcionan con una tarifa preferencial más el trabajo que propongas, acordado antes con nuestro equipo. Estamos abiertos a propuestas de influencers y creadores de contenido, profesoras y profesores de yoga y wellness, fotografía, y quien se sienta alineado con este lugar. Cuéntanos tu idea: <a href='mailto:reservations@casaakaw.com'>reservations@casaakaw.com</a>",
      acepto: 'Acepto la política de cancelación y el reglamento.', faltan: 'Escribe tu nombre, un correo y teléfono válidos, y acepta la política.',
      resumen: 'Resumen', tarifa: '{n} noches × {t}', tarifa_base: '{n} noches con tarifa de temporada', desc_larga: 'Descuento por estancia larga ({n} noches)', sin_ac: 'Sin aire', con_ac: 'Con aire acondicionado', ac_nombre: 'con aire acondicionado', ac_desde: 'Con aire acondicionado desde {m}', mxn: 'Tarifas en pesos mexicanos (MXN) por noche, más IVA (16 %). Entre más noches te quedas, menos pagas por noche. Al reservar ves el total con IVA.', iva_eti: 'IVA ({p} %)', mas_iva: '+ IVA', con_iva: 'IVA incluido', subtotal: 'Subtotal', queda1: 'Queda 1', premium_nota: 'Las noches de Navidad, Año Nuevo y Semana Santa son Peak Premium y no reciben el descuento por estancia larga.', impuestos: 'Impuestos incluidos', hoy: 'A pagar hoy ({p}%)', saldo: 'Saldo, se cobra solo el {f}', saldo_hoy: 'Total a pagar hoy (llegada en menos de {d} días)',
      pagar: 'Pagar {m} de forma segura', pagando: 'Abriendo el pago seguro…', error_pago: 'No pudimos iniciar el pago. Intenta de nuevo o escríbenos por WhatsApp.',
      politica: 'Cancelación: gratis hasta 30 días antes de la llegada (se devuelve el anticipo). Dentro de los 30 días el anticipo no es reembolsable. Si no llegas, se cobra el total.',
        seguro: 'Pago seguro con Stripe. Tu tarjeta no se guarda.', anticipo_nota: `Anticipo del ${C.anticipo * 100}% para confirmar tu reserva. El saldo se cobra automáticamente el día de tu llegada.`,
      wa_msg: 'Hola, quiero información para reservar en Casa Akaw.',
      dn_eti: 'Del atardecer a las estrellas', dn_h2: 'Hora dorada, <em style="color:#F6C99A">luces en la alberca.</em>', dn_nota: 'La imagen de noche es una edición ilustrativa de la foto real de la alberca.', mk_eti: 'Desliza hacia el line-up', mk_h2: 'Bienvenido a La Saladita', mk_p: 'Una de las izquierdas más largas de México.',
      t3_eti: 'De contenedor a shack', t3_h2: 'Una segunda vida para una <em>caja de acero.</em>',
      t31: 'Contenedores reciclados', t31p: 'Cada shack empieza con un contenedor de acero de 20 pies rescatado.',
      t32: 'Abierto a la brisa', t32p: 'El frente se abre a una terraza privada de madera con hamaca, sala y celosía.',
      t33: 'Pensado para surfistas', t33p: 'Cama queen con burós, clóset de madera y baño privado con regadera.',
      t34: 'Tu surf shack', t34p: 'Tal cual el plano del arquitecto: 28 m² más tu terraza privada. Bienvenido a casa.',
      o_eti: 'La ola', o_h2: 'La Saladita, una <em>máquina de olas.</em>',
      o_p: 'Una izquierda larga y constante sobre roca y arena que conecta secciones limpias hasta la orilla. Suave y divertida, es favorita de los longboarders y un gran lugar para aprender.',
      o1: '1 min+', o1p: 'de recorrido en un buen día', o2p: 'lo más constante, con swells del sur', o3p: 'ideal: swell del suroeste, viento offshore del noreste', o4p: 'ideal para longboard · cuidado con rocas y corrientes',
      o_f: 'Fuentes: Surf-Forecast, American Surf Magazine, Deepswell y guías de surf locales.',
      ll_eti: 'Cómo llegar', ll_h2: 'Vuela directo a <em>Zihuatanejo.</em>',
      ll_p: 'El Aeropuerto Internacional de Zihuatanejo (ZIH) tiene vuelos directos desde Estados Unidos, Canadá y México. De ahí, La Saladita está a unos 45–50 minutos al norte en auto.',
      ll_us: 'Estados Unidos', ll_ca: 'Canadá', ll_mx: 'México', ll_cdmx: 'Ciudad de México', temp: 'Temporada',
      ll_tr: 'en auto desde ZIH hasta Casa Akaw, por la carretera costera. Troncones está 15 minutos al sur. Escríbenos por WhatsApp y te ayudamos con el traslado.',
      ll_f: 'Rutas según los destinos publicados del aeropuerto (oct 2026). Las de temporada suelen volar en invierno; confirma horarios con cada aerolínea.',
      faq: [
        ['¿A qué hora es la llegada y la salida?', `Llegada desde las ${C.checkIn}, salida hasta las ${C.checkOut}. Avísanos tu hora de llegada y te esperamos.`],
            ['¿Cómo funciona el pago?', `Pagas un anticipo del ${C.anticipo * 100}% al reservar. El saldo se cobra solo a la misma tarjeta el día de tu llegada.`],
        ['¿Cuál es la política de cancelación?', 'Cancelación gratis hasta 30 días antes de la llegada, con devolución del anticipo. Dentro de los 30 días el anticipo no es reembolsable.'],
        ['¿Hay wifi para trabajar?', 'Sí. Hay un coworking con aire acondicionado, mesas largas y contactos en cada lugar, además de wifi Starlink en toda la propiedad.'],
        ['¿Cómo llego?', 'Vuela a Zihuatanejo (ZIH). La Saladita está a unos 40 minutos al norte en auto. Te ayudamos a organizar el traslado.'],
        ['¿Cómo funcionan las tarifas?', 'Las tarifas son por noche, en pesos mexicanos (MXN), más IVA del 16 %, y cambian por temporada: baja de agosto a octubre, alta de mayo a julio y noviembre, y pico de diciembre a abril. Desde 7 noches baja el precio por noche, desde 21 baja otra vez y desde 31 noches tienes nuestra mejor tarifa mensual. Navidad, Año Nuevo y Semana Santa son Peak Premium y no reciben descuento por estancia larga.'],
    ['¿Puedo traer a mi mascota?', 'Sí, en nuestros Single Shacks pet friendly. Aplica un cargo de $750 MXN por mascota, por estancia (más IVA) por limpieza profunda, y las unidades pet friendly son limitadas, así que avísanos al reservar.'],
      ],
    },
  };
  let L = (() => { try { return localStorage.getItem('akaw-idioma') || (navigator.language || 'en').slice(0, 2) === 'es' && 'es' || 'en'; } catch { return 'en'; } })();
  if (!T[L]) L = 'en';
  const t = (k, v = {}) => String(T[L][k] ?? T.en[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
  const dinero = (n) => new Intl.NumberFormat(L === 'es' ? 'es-MX' : 'en-US', { style: 'currency', currency: C.moneda, maximumFractionDigits: 0 }).format(n);
  const fechaLarga = (d) => new Date(d + 'T12:00:00').toLocaleDateString(L === 'es' ? 'es-MX' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' });

  const pintarResenas = () => { const el = $('#resenas-lista'); if (!el) return; el.innerHTML = (T[L].resenas || T.en.resenas || []).map(([n, x]) => `<article class="resena"><div class="estrellas">★★★★★</div><p>${x}</p><footer>— ${n}</footer><small>${t('resena_google')}</small></article>`).join('');};
  function pintarTextos() {
    document.documentElement.lang = L;
    $$('[data-t]').forEach((el) => { const v = t(el.dataset.t); if (el.hasAttribute('data-html')) el.innerHTML = v; else el.textContent = v; });     $$('[data-t-alt]').forEach(el => { const v = t(el.dataset.tAlt); if (v) el.alt = v; });
    $('#idioma').textContent = L === 'en' ? 'ES' : 'EN';
    pintarShacks(); pintarFaq(); pintarResenas();
    const wa = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t('wa_msg'))}`;
    $('#wa-flotante').href = wa; $('#wa-texto').href = wa;
    $('#f-tel').textContent = C.telefono; $('#f-tel').href = 'tel:' + C.telefono.replace(/\s/g, '');
    $('#f-mail').textContent = C.email; $('#f-mail').href = 'mailto:' + C.email; $('#f-ig').href = C.instagram;
    if (panelAbierto) pintarPaso();
  }
  $('#idioma').addEventListener('click', () => { L = L === 'en' ? 'es' : 'en'; try { localStorage.setItem('akaw-idioma', L); } catch {} pintarTextos(); });

  const largaDesde = (id, tramo, n) => Math.min(...Object.values(C.tarifas[id]).map((r) => r[tramo])) * n;  const filtros = { ac: false, cocina: false, mascotas: false, hue: 2 }; const pasaFiltro = (x) => (!filtros.mascotas || !!x.mascotas) && (!filtros.ac || !!x.ac) && (!filtros.cocina || x.id === 'luxury' || x.ac === 'luxury-ac') && x.huespedes >= filtros.hue; function pintarShacks() {
    const fHue = $('#f-hue'); if (fHue) fHue.value = filtros.hue; $('#lista-shacks').innerHTML = C.tipos.map((x) => `
      <article class="shack aparece visible"${pasaFiltro(x) ? '' : ' style="display:none"'}><h3 style="margin:0;padding:20px 24px 14px">${x.nombre[L]}${x.mascotas? ' <span class="pet-tag">' + t('pet_tag') + '</span>': ''}</h3>
        <div class="iso"><img class="gal-principal" src="${(x.galeria || [x.img])[0]}" alt="${x.nombre[L]}" loading="lazy"></div>
      <div class="gal-minis" style="display:flex;gap:6px;margin:8px 0 0">${(x.galeria || [x.img]).map((f, i) => `<button type="button" class="gal-mini" data-foto="${f}" style="flex:1;min-width:0;padding:0;border:2px solid ${i === 0 ? '#F6C99A' : 'transparent'};border-radius:6px;overflow:hidden;background:none;cursor:pointer"><img src="${f}" alt="" loading="lazy" style="display:block;width:100%;height:56px;object-fit:cover"></button>`).join('')}</div>
      <p class="nota" style="margin:6px 0 0">${t('galeria_nota')}</p>
        <div class="cuerpo"><p>${x.desc[L]}</p>
          <div class="datos"><div><b>${x.m2} m²</b>${t('total')}</div><div><b>${x.interior} m²</b>${t('interior')}</div><div><b>${x.terraza} m²</b>${t('terraza')}</div><div><b>${x.huespedes}</b>${t('huesp')}</div></div>
          ${x.ac ? `<p class="nota" style="margin:10px 0 0">${t('ac_desde', { m: dinero(C.desde(x.ac)) })}</p>` : ''}
          <div class="pie"><div class="precio">${t('desde')}<b>${dinero(C.desde(x.id))}</b>${t('por_noche')} ${t('mas_iva')}</div><button class="boton" data-reservar="${x.id}">${t('reservar_tipo')}</button></div> <p class="nota" style="margin:10px 0 0">${t('larga_estancia', { s: dinero(largaDesde(x.id, 1, 7)), m: dinero(largaDesde(x.id, 2, 30)) })}</p> <p class="nota" style="margin:4px 0 0">${t('ahorro_directo')}</p></div>
      </article>`).join('') + `<p class="nota" style="grid-column:1/-1;margin-top:4px">${t('mxn')}</p>`;
  }
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-foto]'); if (!b) return; const card = b.closest('.shack'); const principal = card && card.querySelector('.gal-principal'); if (!principal) return; principal.src = b.dataset.foto; card.querySelectorAll('[data-foto]').forEach((m) => { m.style.borderColor = (m === b) ? '#F6C99A' : 'transparent'; }); });
  const nombreVar = (id) => { const x = C.tipoDe(id); return x ? x.nombre[L] + (x.ac === id ? ' · ' + t('ac_nombre') : '') : id; };
  const fAc = $('#f-ac'), fCo = $('#f-cocina'), fMa = $('#f-mascotas'), fHu = $('#f-hue'); const pintaFiltros = () => { if (fAc) fAc.setAttribute('aria-pressed', filtros.ac); if (fCo) fCo.setAttribute('aria-pressed', filtros.cocina); if (fMa) fMa.setAttribute('aria-pressed', filtros.mascotas); pintarShacks(); }; if (fAc) fAc.addEventListener('click', () => { filtros.ac = !filtros.ac; pintaFiltros(); }); if (fCo) fCo.addEventListener('click', () => { filtros.cocina = !filtros.cocina; pintaFiltros(); }); if (fMa) fMa.addEventListener('click', () => { filtros.mascotas = !filtros.mascotas; pintaFiltros(); }); if (fHu) fHu.addEventListener('change', (e) => { filtros.hue = +e.target.value || 2; const bHue = $('#b-hue'); if (bHue) bHue.value = filtros.hue; pintarShacks(); }); function pintarFaq() { $('#faq-lista').innerHTML = T[L].faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join(''); }

  // ---------------------------------------------------------------- fechas
  const hoyISO = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const sumar = (iso, d) => { const x = new Date(iso + 'T12:00:00'); x.setDate(x.getDate() + d); return x.toISOString().slice(0, 10); };
  const noches = (a, b) => Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 864e5);
  const estado = { in: sumar(hoyISO(), 14), out: sumar(hoyISO(), 18), hue: 2, tipo: null, disp: null, huesped: {} };
  $('#b-in').value = estado.in; $('#b-out').value = estado.out; $('#b-in').min = hoyISO();
  $('#b-in').addEventListener('change', (e) => { const v = e.target.value; if (v && noches(v, $('#b-out').value) < C.minNoches) $('#b-out').value = sumar(v, C.minNoches); $('#b-out').min = sumar(v, C.minNoches); }); $('#b-hue').addEventListener('change', (e) => { filtros.hue = +e.target.value || 2; pintarShacks(); });

  // ---------------------------------------------------------------- disponibilidad
  async function disponibilidad() {
    if (C.api) {
      const r = await fetch(`${C.api}/availability`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ check_in: estado.in, check_out: estado.out, guests: estado.hue }) });
      if (!r.ok) throw new Error('availability ' + r.status);
      return (await r.json()).types; // [{id, available, nightly, total}]
    }
    // demo: disponibilidad simulada y estable por fechas
    const n = noches(estado.in, estado.out), semilla = [...estado.in].reduce((a, c) => a + c.charCodeAt(0), 0);
    return C.tipos.flatMap((x, i) => {
      return [x.id, x.ac].filter(Boolean).map((id, j) => { const u = C.unidades[id];
        return { id, available: Math.max(1, u - ((semilla * (i + j + 3)) % Math.ceil(u * 0.7))), ...C.cotizar(id, estado.in, estado.out) }; });
    });
  }
  const montos = (total) => {
    const dias = noches(hoyISO(), estado.in), completo = dias < C.diasCobroSaldo;
    const hoy = completo ? total : Math.round(total * C.anticipo);
    return { hoy, saldo: total - hoy, completo, fechaSaldo: sumar(estado.in, -C.diasCobroSaldo) };
  };

  // ---------------------------------------------------------------- panel
  let panelAbierto = false, paso = 1;
  const abrirPanel = (tipo) => {
    if (tipo) estado.tipo = tipo;
    estado.in = $('#b-in').value || estado.in; estado.out = $('#b-out').value || estado.out; estado.hue = +$('#b-hue').value || estado.hue;
    panelAbierto = true; paso = 1; $('#panel').classList.add('abierto'); $('#capa').classList.add('abierta'); document.body.style.overflow = 'hidden';
    pintarPaso(); buscar();
  };
  const cerrarPanel = () => { panelAbierto = false; $('#panel').classList.remove('abierto'); $('#capa').classList.remove('abierta'); document.body.style.overflow = ''; };
  $('#cerrar').addEventListener('click', cerrarPanel); $('#capa').addEventListener('click', cerrarPanel);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarPanel(); });
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-reservar]'); if (b) { e.preventDefault(); abrirPanel(b.dataset.reservar || null); } });
  $('#buscador').addEventListener('submit', (e) => { e.preventDefault(); abrirPanel(null); });

  async function buscar() {
    estado.disp = null; pintarPaso();
    if (noches(estado.in, estado.out) < C.minNoches || estado.in < hoyISO()) { estado.disp = 'fechas'; return pintarPaso(); }
    try { estado.disp = await disponibilidad(); } catch { estado.disp = 'error'; }
    if (estado.tipo && !estado.disp.find?.((d) => d.id === estado.tipo && d.available > 0)) estado.tipo = null;
    if (estado.tipo && estado.hue > C.tipoDe(estado.tipo).huespedes) estado.tipo = null;
    pintarPaso();
  }

  function pintarPaso() {
    $$('.pasos span').forEach((s) => s.classList.toggle('on', +s.dataset.paso === paso));
    const cont = $('#contenido'), sig = $('#siguiente'), atras = $('#atras');
    atras.style.display = paso > 1 ? '' : 'none';
    if (paso === 1) {
      const n = noches(estado.in, estado.out);
      let lista = '<p class="nota">…</p>';
      if (estado.disp === 'fechas') lista = `<p class="error">${t('fechas_inv', { n: C.minNoches })}</p>`;
      else if (estado.disp === 'error') lista = `<p class="error">${t('error_pago')}</p>`;
      else if (Array.isArray(estado.disp)) lista = C.tipos.map((x) => {
        const d = estado.disp.find((z) => z.id === x.id) || { available: 0 }, dAc = x.ac && estado.disp.find((z) => z.id === x.ac);
        const cabe = estado.hue <= x.huespedes, ok = (d.available > 0 || (dAc && dAc.available > 0)) && cabe;
        const elegida = estado.tipo === x.id || (x.ac && estado.tipo === x.ac);
        const precio = (z) => `${dinero(z.total)} <small style="display:inline">· ${n} ${n === 1 ? t('noche') : t('noches')} · ${t('con_iva')}</small>`;
        const chip = (id, eti, z) => { const on = estado.tipo === id; if (!z || z.available < 1) return '';
          return `<button type="button" data-var="${id}" style="font:600 13px var(--sans);padding:7px 12px;border-radius:999px;cursor:pointer;border:1px solid ${on ? 'var(--tinta)' : 'rgba(0,0,0,.18)'};background:${on ? 'var(--tinta)' : 'transparent'};color:${on ? '#fff' : 'inherit'}">${eti} · ${dinero(z.total)}</button>`; };
        const variantes = ok && dAc ? `<div class="variantes" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">${chip(x.id, t('sin_ac'), d)}${chip(x.ac, t('con_ac'), dAc)}</div>` : '';
        const libre = d.available > 0 ? d : dAc, actual = elegida ? estado.disp.find((z) => z.id === estado.tipo) : libre;
        return `<div class="opcion ${ok ? '' : 'agotada'} ${elegida ? 'elegida' : ''}" data-tipo="${ok ? (elegida ? estado.tipo : libre.id) : ''}">
          <img src="${x.img}" alt=""><div><h4>${x.nombre[L]}</h4><small>${x.camas[L]} · ${x.m2} m² · ${t('hasta')} ${x.huespedes} ${t('huesp')}</small>
          ${ok ? `<div class="tot">${precio(actual)}</div>${variantes}${actual.available <= 2 ? `<span class="quedan">${actual.available === 1 ? t('queda1') : t('quedan', { n: actual.available })}</span>` : ''}`
               : `<small class="error" style="min-height:0">${cabe ? t('sin_disp') : t('cap', { n: x.huespedes })}</small>`}</div></div>`;
      }).join('');
      cont.innerHTML = `<div class="resumen-fechas">
          <label>${t('llegada')}<input type="date" id="p-in" value="${estado.in}" min="${hoyISO()}"></label>
          <label>${t('salida')}<input type="date" id="p-out" value="${estado.out}" min="${sumar(estado.in, C.minNoches)}"></label>
          <label>${t('huespedes')}<select id="p-hue">${[1, 2, 3, 4].map((v) => `<option ${v === estado.hue ? 'selected' : ''}>${v}</option>`).join('')}</select></label></div>
        <h3 style="font:700 24px var(--serif);margin:6px 0 14px">${t('elige')}</h3>${lista}`;
      const recalc = () => { estado.in = $('#p-in').value; estado.out = $('#p-out').value; estado.hue = +$('#p-hue').value; if (noches(estado.in, estado.out) < C.minNoches) { estado.out = sumar(estado.in, C.minNoches); } $('#b-in').value = estado.in; $('#b-out').value = estado.out; $('#b-hue').value = estado.hue; buscar(); };
      ['#p-in', '#p-out', '#p-hue'].forEach((s) => $(s).addEventListener('change', recalc));
      $$('.opcion[data-tipo]').forEach((o) => o.addEventListener('click', (e) => { const v = e.target.closest('[data-var]'); if (!o.dataset.tipo) return; estado.tipo = v ? v.dataset.var : o.dataset.tipo; if (!(C.tipoDe(estado.tipo) || {}).mascotas) delete estado.huesped.mascota; pintarPaso(); }));
      sig.textContent = t('continuar'); sig.disabled = !estado.tipo || !Array.isArray(estado.disp);
      sig.onclick = () => { paso = 2; pintarPaso(); };
    } else if (paso === 2) {
      const h = estado.huesped; const galPaso2 = C.galeriaDe(estado.tipo); const fotosPaso2 = galPaso2.length ? `<div style="display:flex;gap:8px;overflow-x:auto;margin-bottom:6px">${galPaso2.map((f) => `<img src="${f}" alt="${nombreVar(estado.tipo)}" style="width:96px;height:72px;object-fit:cover;border-radius:10px;flex:0 0 auto">`).join('')}</div><p class="nota" style="margin-bottom:12px">${t('galeria_nota')}</p>` : ''; const tipoPaso2 = C.tipoDe(estado.tipo); const petPaso2 = tipoPaso2 && tipoPaso2.mascotas; const petPaso2Si = petPaso2 && h.mascota && h.mascota.si;
      cont.innerHTML = `
        ${fotosPaso2}<label class="campo">${t('nombre')}<input id="g-nombre" autocomplete="name" value="${h.nombre || ''}"></label>
        <div class="fila2"><label class="campo">${t('email')}<input id="g-email" type="email" autocomplete="email" value="${h.email || ''}"></label>
          <label class="campo">${t('tel')}<input id="g-tel" type="tel" autocomplete="tel" value="${h.tel || ''}"></label></div>
        <div class="fila2"><label class="campo">${t('pais')}<input id="g-pais" autocomplete="country-name" value="${h.pais || ''}"></label>
          <label class="campo">${t('hora')}<input id="g-hora" type="time" value="${h.hora || '15:00'}"></label></div>
        <label class="campo">${t('notas')}<textarea id="g-notas" rows="3">${h.notas || ''}</textarea></label>${petPaso2 ? `<label style="display:flex;gap:10px;align-items:flex-start;font-size:14px;margin-top:12px"><input type="checkbox" id="g-mascota" style="width:auto;margin-top:3px"${petPaso2Si ? ' checked' : ''}>${t('mascota_pregunta')}</label><div id="g-mascota-detalle" style="display:${petPaso2Si ? 'block' : 'none'};margin:10px 0 0 28px"><label class="campo">${t('mascota_cantidad')}<select id="g-mascota-n"><option value="1"${(h.mascota && h.mascota.n === 2) ? '' : ' selected'}>1</option><option value="2"${(h.mascota && h.mascota.n === 2) ? ' selected' : ''}>2</option></select></label><details style="margin-top:10px"><summary>${t('mascota_politica_titulo')}</summary><p>${t('mascota_politica_intro')}</p><ul>${(T[L].mascota_politica_lista || T.en.mascota_politica_lista || []).map((b) => '<li>' + b + '</li>').join('')}</ul></details><label style="display:flex;gap:10px;align-items:flex-start;font-size:14px;margin-top:10px"><input type="checkbox" id="g-mascota-acepto" style="width:auto;margin-top:3px"${(h.mascota && h.mascota.acepto) ? ' checked' : ''}> ${t('mascota_acepto')}</label></div>` : ''}
        <p class="nota" style="margin-bottom:12px">${t('politica')}</p>
        <label style="display:flex;gap:10px;align-items:flex-start;font-size:14px"><input type="checkbox" id="g-acepto" style="width:auto;margin-top:3px" ${h.acepto ? 'checked' : ''}> ${t('acepto')}</label>
        <p class="error" id="g-error"></p>`;
      const chkM = $('#g-mascota'); if (chkM) chkM.addEventListener('change', () => { const dm = $('#g-mascota-detalle'); if (dm) dm.style.display = chkM.checked ? 'block' : 'none'; }); sig.textContent = t('continuar'); sig.disabled = false;
      sig.onclick = () => {
        const g = { nombre: $('#g-nombre').value.trim(), email: $('#g-email').value.trim(), tel: $('#g-tel').value.trim(), pais: $('#g-pais').value.trim(), hora: $('#g-hora').value, notas: $('#g-notas').value.trim(), acepto: $('#g-acepto').checked };
        if (petPaso2 && $('#g-mascota') && $('#g-mascota').checked) g.mascota = { si: true, n: +($('#g-mascota-n').value || 1), acepto: $('#g-mascota-acepto').checked }; else delete g.mascota; estado.huesped = g; if (g.mascota && g.mascota.si && !g.mascota.acepto) { $('#g-error').textContent = t('mascota_falta'); return; }
        if (!g.nombre || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g.email) || !/^[+\d\s().-]{8,}$/.test(g.tel) || !g.acepto) { $('#g-error').textContent = t('faltan'); return; }
        paso = 3; pintarPaso();
      };
    } else {
      const x = C.tipoDe(estado.tipo), d = estado.disp.find((z) => z.id === estado.tipo), n = noches(estado.in, estado.out); const petN = (estado.huesped.mascota && estado.huesped.mascota.si) ? (+estado.huesped.mascota.n || 1) : 0; const petFee = petN * C.tarifaMascota; const dd = petFee ? { ...d, iva: Math.round((d.subtotal + petFee) * C.iva), total: d.subtotal + petFee + Math.round((d.subtotal + petFee) * C.iva) } : d; const m = montos(dd.total);
      const hayPremium = Array.from({ length: n }, (_, i) => C.esPremium(sumar(estado.in, i))).some(Boolean);
      cont.innerHTML = `<h3 style="font:700 24px var(--serif);margin-bottom:12px">${t('resumen')}</h3>
        <div class="opcion elegida" style="cursor:default"><img src="${C.fotoDe(estado.tipo)}" alt=""><div><h4>${nombreVar(estado.tipo)}</h4><small>${fechaLarga(estado.in)} → ${fechaLarga(estado.out)}</small><small>${estado.hue} ${t('huesp')} · ${estado.huesped.nombre}</small></div></div>
        <div class="cuenta">
          ${dd.ahorro > 0
            ? `<div class="l"><span>${t('tarifa_base', { n })}</span><span>${dinero(dd.base)}</span></div>
               <div class="l" style="color:#2f7d4f"><span>${t('desc_larga', { n })}</span><span>−${dinero(dd.ahorro)}</span></div>`
            : `<div class="l"><span>${t('tarifa', { n, t: dinero(dd.nightly) })}</span><span>${dinero(dd.subtotal)}</span></div>`}
          ${petFee ? `<div class="l"><span>${t('mascota_cargo', { n: petN })}</span><span>${dinero(petFee)}</span></div>` : ''}${dd.iva ? `<div class="l"><span>${t('iva_eti', { p: Math.round(C.iva * 100) })}</span><span>${dinero(dd.iva)}</span></div>` : ''}
          ${C.impuestosIncluidos ? `<div class="l" style="color:var(--gris);font-size:13px"><span>${t('impuestos')}</span><span></span></div>` : ''}
          <div class="l total"><span>Total</span><span>${dinero(dd.total)}</span></div>
          <div class="l hoy"><span>${m.completo ? t('saldo_hoy', { d: C.diasCobroSaldo }) : t('hoy', { p: Math.round(C.anticipo * 100) })}</span><span>${dinero(m.hoy)}</span></div>
          ${m.completo ? '' : `<div class="l" style="font-size:14px"><span>${t('saldo', { f: fechaLarga(m.fechaSaldo) })}</span><span>${dinero(m.saldo)}</span></div>`}
        </div>
        ${hayPremium && n >= C.tramos[1] ? `<p class="nota" style="margin-bottom:8px">${t('premium_nota')}</p>` : ''}<p class="nota">🔒 ${t('seguro')}</p><p class="nota" style="margin-top:8px">${t('anticipo_nota')}</p><p class="nota" style="margin-top:8px">${t('politica')}</p><p class="error" id="p-error"></p>`;
      sig.textContent = t('pagar', { m: dinero(m.hoy) }); sig.disabled = false;
      sig.onclick = () => pagar(x, dd, m);
    }
    atras.onclick = () => { paso = Math.max(1, paso - 1); pintarPaso(); };
  }

  async function pagar(x, d, m) {
    const sig = $('#siguiente'); sig.disabled = true; sig.textContent = t('pagando');
    const datos = { type: estado.tipo, check_in: estado.in, check_out: estado.out, guests: estado.hue, lang: L, guest: estado.huesped };
    try {
      if (!C.api) { // demo
        const q = new URLSearchParams({ demo: 1, tipo: estado.tipo, in: estado.in, out: estado.out, hue: estado.hue, total: d.total, hoy: m.hoy, saldo: m.saldo, fs: m.fechaSaldo, nombre: estado.huesped.nombre, email: estado.huesped.email, l: L });
        if (estado.huesped.mascota && estado.huesped.mascota.si) q.set('mascota', estado.huesped.mascota.n); await new Promise((r) => setTimeout(r, 900)); location.href = 'gracias.html?' + q; return;
      }
      const r = await fetch(`${C.api}/book`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos) });
      const j = await r.json(); if (!r.ok || !j.url) throw new Error(j.error || r.status);
      location.href = j.url; // Stripe Checkout
    } catch (e) {
      $('#p-error').textContent = t('error_pago'); sig.disabled = false; sig.textContent = t('pagar', { m: dinero(m.hoy) });
    }
  }

  // ---------------------------------------------------------------- detalles
  if (!C.api) { const d = $('#aviso-demo'); d.style.display = 'block'; setTimeout(() => { d.style.transition = 'opacity .6s'; d.style.opacity = 0; setTimeout(() => d.remove(), 700); }, 5000); } // aviso de demo: se ve al entrar y se va solo
  const barra = $('#barra');
  addEventListener('scroll', () => barra.classList.toggle('solida', scrollY > 60), { passive: true });
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } }), { threshold: 0.12 });
  $$('.aparece').forEach((el, i) => { el.style.transitionDelay = `${(i % 3) * 80}ms`; io.observe(el); });
  const banda = $('#banda .fondo');
  if (banda) (function mover() { const r = banda.parentElement.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) banda.style.transform = `translateY(${(r.top / innerHeight) * -60}px)`; requestAnimationFrame(mover); })();
  // portada: foto aérea real de La Saladita, escalada y animada (olas y palmeras) con Higgsfield
  const vp = $('#video-portada');
  if (vp && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const movilV = innerWidth < 760; vp.poster = movilV ? 'img/portada-movil.jpg' : 'img/portada.jpg';
    vp.src = movilV ? 'img/hf/aerea-movil.mp4' : 'img/hf/aerea.mp4';
    vp.addEventListener('playing', () => vp.classList.add('lista'), { once: true });
    vp.play().catch(() => {});
  }
  // botón flotante de reservar: solo cuando el buscador de la portada ya no se ve
  const movil = $('#movil'), busc = $('#buscador');
  if (movil && busc) new IntersectionObserver((es) => movil.classList.toggle('oculto', es[0].isIntersecting)).observe(busc);
  const olaF = $('#ola-fondo');
  if (olaF) (function moverOla() { const r = olaF.parentElement.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) olaF.style.transform = `scale(1.12) translateY(${(r.top / innerHeight) * -50}px)`; requestAnimationFrame(moverOla); })();
  const visor = $('#visor');
  $$('.galeria img').forEach((im) => im.addEventListener('click', () => { visor.querySelector('img').src = im.src; visor.classList.add('abierto'); }));
  visor.addEventListener('click', () => visor.classList.remove('abierto'));

  pintarTextos();
})();
