/*
 * Build Spanish HTML mirrors from the current English pages.
 * Spanish pages are compiled from checked-in static copy and the locale
 * dictionary; this build never calls a translation service.
 */
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('cheerio');

const ROOT = __dirname;
const CACHE_PATH = path.join(ROOT, 'data', 'es-translations.json');
const ORIGIN = 'https://oasisdeal.com';
const EXCLUDED_DIRS = new Set([
  '.git', '.wrangler', 'node_modules', 'src', 'assets', 'images', 'data',
  'docs', 'instagram', 'pinterest', 'tiktok', 'social-assets', 'fr', 'ar', 'es',
  'travel-subdomain'
]);
const TEXT_BLOCKS = new Set([
  'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'li', 'button', 'label', 'summary',
  'figcaption', 'blockquote', 'dt', 'dd', 'td', 'th', 'legend', 'caption'
]);
const SKIP_TEXT_CLASSES = new Set([
  'logo', 'logo-word', 'rp-langs', 'lang-switch', 'nav-toggle', 'footer-social',
  'footer-ig', 'od-btns', 'od-consent-preference'
]);
const ATTRS = ['alt', 'title', 'aria-label', 'placeholder'];
const SPACE_ONLY = /^[\d\s.,:;!?/\-–—€$%+()]+$/;
const ES_KEY_OVERRIDES = {
  'nav.cars': 'Coches', 'nav.transfers': 'Traslados', 'nav.search': 'Buscar vuelos →',
  'form.from': 'Origen', 'form.to': 'Destino', 'form.depart': 'Salida', 'form.travellers': 'Viajeros',
  'form.note': 'Sin cargos: paga lo mismo que al reservar directamente.',
  'form.loading': 'Abriendo la búsqueda de vuelos…',
  'form.error': 'Elige dos ciudades o aeropuertos distintos de las sugerencias y vuelve a intentarlo.',
  'routes.fromShort': 'desde', 'routes.search': 'Buscar →', 'routes.title': 'Destinos populares',
  'tr.cta_btn': 'Buscar traslados →', 'tr.q1': '¿El precio del traslado es fijo?',
  'tr.a1': 'Sí. Verás el precio total por adelantado y no cambiará: sin taxímetro, recargos ni sorpresas al llegar. Reservas un traslado y pagas el precio indicado.',
  'tr.a2': 'El conductor te esperará en llegadas con un cartel con tu nombre. Si el vuelo se retrasa, lo seguirá gratis y ajustará la recogida para que no pierdas el traslado.',
  'tr.a3': 'Ofrecemos traslados en más de 150 países, entre aeropuertos, hoteles, puertos, estaciones y direcciones particulares. Puedes buscar entre cerca de 2.000 ubicaciones en todo el mundo.',
  'tr.a4': 'La mayoría de los traslados se pueden cancelar gratis hasta 24 horas antes de la recogida, con reembolso completo. Verás las condiciones exactas antes de pagar.',
  'esim.loading': 'Consultando precios en tiempo real…',
  'esim.res_title': 'Mejores eSIM para {c}',
  'esim.cmp_sub': 'Precios desde · {n} proveedores destacados',
  'esim.copy': 'Copiar', 'esim.copied': 'Copiado', 'esim.promo_word': 'Promoción',
  'esim.soon': 'Código promocional próximamente', 'esim.from_only': 'desde',
  'esim.day': 'día', 'esim.days': 'días', 'esim.unlimited': 'Ilimitado',
  'esim.standard': 'estándar', 'esim.live': 'En directo',
  'esim.seeprice': 'Ver precio en tiempo real', 'esim.get': 'Ver planes →',
  'esim.checkprice': 'Consultar precio →', 'esim.cheapest': 'Más barato',
  'esim.perk_yesim': 'Planes flexibles · recargas sencillas',
  'esim.perk_airalo': 'Proveedor de confianza · más de 200 países',
  'esim.perk_saily': 'Bloqueador de anuncios integrado de NordVPN'
};
// Editorial Spanish used by the live UI and script-rendered copy. Keep this
// in source control so Spanish is a first-class locale, not a runtime service.
const ES_EDITORIAL_STRINGS = {
  'nav.flights': 'Vuelos', 'nav.hotels': 'Hoteles', 'nav.cars': 'Coches',
  'nav.transfers': 'Traslados', 'nav.esim': 'eSIM', 'nav.compensation': 'Indemnización',
  'nav.destinations': 'Destinos', 'nav.blog': 'Blog', 'nav.search': 'Buscar vuelos →',
  'nav.faq': 'Preguntas frecuentes', 'nav.more': 'Más',
  'hero.eyebrow': 'Más de 300 aerolíneas y agencias en una sola búsqueda',
  'hero.h1': 'Compara vuelos y encuentra el mejor precio.',
  'hero.sub': 'Compara cientos de aerolíneas y agencias de viajes en una sola búsqueda. Reserva con la opción que prefieras, sin cargos adicionales por nuestra parte.',
  'form.trip': 'Tipo de viaje', 'form.from': 'Origen', 'form.to': 'Destino',
  'form.depart': 'Salida', 'form.return': 'Regreso', 'form.travellers': 'Viajeros',
  'form.ph': 'Ciudad o aeropuerto',
  'form.note': 'Sin cargos: paga lo mismo que al reservar directamente.',
  'form.loading': 'Abriendo la búsqueda de vuelos…',
  'form.error': 'Elige dos ciudades o aeropuertos distintos de las sugerencias y vuelve a intentarlo.',
  'board.title': 'Salidas · rutas populares', 'board.to': 'Destino', 'board.fare': 'Precio',
  'board.foot': 'Mejor precio y fecha encontrados. Elige una ruta para buscar.',
  'trust.nofees': 'Sin cargos de reserva', 'trust.airlines': 'Más de 300 aerolíneas y agencias',
  'trust.bookdirect': 'Reserva directa al mismo precio', 'trust.hotels': 'También comparamos hoteles',
  'how.title': 'Cómo funciona', 'how.eyebrow': 'Viaja por menos',
  'how.sub': 'Encuentra la mejor opción en tres pasos sencillos.',
  'how.s1t': 'Busca tu ruta', 'how.s1p': 'Indica desde dónde sales, adónde vas y tus fechas.',
  'how.gate': 'Más de 300 opciones', 'how.s2t': 'Compara precios',
  'how.s2p': 'Reunimos ofertas de cientos de aerolíneas y agencias para que las compares de un vistazo.',
  'how.boarding': 'Sin cargos añadidos', 'how.s3t': 'Reserva directamente',
  'how.s3p': 'Elige la oferta que prefieras y completa la reserva con el proveedor.',
  'how.final': 'Tu próximo viaje empieza aquí.',
  'routes.eyebrow': 'Rutas populares', 'routes.title': 'Destinos populares',
  'routes.sub': 'Elige una ruta para ver los precios más recientes, empezando por los más bajos.',
  'routes.fromShort': 'desde', 'routes.search': 'Buscar →',
  'faq.eyebrow': 'Antes de reservar', 'faq.title': 'Preguntas frecuentes sobre vuelos',
  'faq.q1': '¿OasisDeal cobra gastos de reserva?',
  'faq.a1': 'No. Comparamos precios y te dirigimos a la aerolínea o agencia para completar la reserva. Pagas el mismo precio que ofrece el proveedor; a veces recibimos una comisión, sin coste adicional para ti.',
  'faq.a2': 'En cada búsqueda consultamos cientos de aerolíneas y agencias de viajes y ordenamos las opciones por precio, de menor a mayor.',
  'faq.a3': 'Depende de la ruta y la temporada. Para muchos vuelos, reservar con varias semanas de antelación y tener flexibilidad con las fechas ayuda a encontrar mejores precios.',
  'faq.a4': 'Sí. También comparamos hoteles y te ayudamos a comprobar si puedes reclamar una indemnización por un vuelo retrasado o cancelado.',
  'footer.tag': 'Encuentra tu oasis de ahorro: vuelos, hoteles e indemnizaciones, comparados con transparencia.',
  'footer.explore': 'Explorar', 'footer.company': 'Empresa', 'footer.about': 'Quiénes somos',
  'footer.contact': 'Contacto', 'footer.privacy': 'Privacidad', 'footer.trust': 'Seguro y gratuito · Sin cargos de reserva',
  'city.PAR': 'París', 'city.MAD': 'Madrid', 'city.DXB': 'Dubái', 'city.IST': 'Estambul',
  'city.BRU': 'Bruselas', 'city.AMS': 'Ámsterdam', 'city.MRS': 'Marsella', 'city.LON': 'Londres',
  'city.BCN': 'Barcelona', 'city.CMN': 'Casablanca',

  'htl.eyebrow': 'Más de 300 sitios de reserva, una búsqueda',
  'htl.h1': 'Encuentra el mejor precio para tu hotel.',
  'htl.sub': 'Compara el mismo hotel en Booking.com, Expedia, Hotels.com y otros sitios. Consulta los precios juntos y reserva la mejor oferta sin cargos adicionales por nuestra parte.',
  'htl.consent_frame': 'Acepta las cookies opcionales para cargar la comparación de hoteles en directo.',
  'htl.consent_btn': 'Gestionar preferencias de cookies',
  'htl.embednote': 'Busca cualquier ciudad en el mapa. Comparamos cientos de sitios de reserva y mostramos primero la mejor oferta.',
  'htl.howtitle': 'Tres pasos para encontrar alojamiento.',
  'htl.s1t': 'Busca tu estancia', 'htl.s1p': 'Indica el destino, las fechas de entrada y salida, y el número de huéspedes.',
  'htl.s2t': 'Compara los precios', 'htl.s2p': 'Buscamos el mismo hotel y las mismas fechas en cientos de sitios para mostrarte el precio más bajo.',
  'htl.s3t': 'Reserva la mejor oferta', 'htl.s3p': 'Elige la opción que prefieras y termina la reserva directamente en el sitio proveedor.',
  'htl.poptitle': 'Destinos favoritos de los viajeros', 'htl.faqtitle': 'Preguntas frecuentes sobre hoteles',
  'htl.q1': '¿OasisDeal cobra gastos de reserva?',
  'htl.a1': 'No. Comparamos precios y te dirigimos al sitio de reserva. Pagas el precio que ofrece el proveedor; podemos recibir una pequeña comisión sin coste adicional para ti.',
  'htl.q2': '¿Cómo encuentro hoteles baratos?',
  'htl.a2': 'Comparamos el mismo hotel y las mismas fechas en cientos de sitios de reserva y te mostramos primero la opción más barata.',
  'htl.q3': '¿Cuándo conviene reservar un hotel?',
  'htl.a3': 'Los precios dependen de la demanda y la temporada. Reservar con antelación y tener flexibilidad con las fechas suele ayudar; compara varias opciones antes de decidir.',
  'htl.step': 'Paso', 'htl.comparing': 'Comparando', 'htl.booked': 'Reservado',

  'cmp.eyebrow': 'Normativa europea CE 261 · hasta 600 €',
  'cmp.h1': '¿Tu vuelo se retrasó o canceló? Podrías reclamar hasta 600 €.',
  'cmp.sub': 'Si tu vuelo llegó con más de tres horas de retraso, se canceló o te denegaron el embarque por exceso de reservas, podrías tener derecho a una indemnización. La comprobación es gratuita y solo pagas si tu reclamación prospera.',
  'cmp.cta1': 'Comprueba si tienes derecho →', 'cmp.cta3': 'Conoce tus derechos →',
  'cmp.chk_eyebrow': 'Comprobación gratuita · unos 30 segundos',
  'cmp.chk_title': '¿Te corresponde una indemnización?', 'cmp.chk_btn': 'Comprobar mi vuelo →',
  'cmp.amts_eyebrow': 'Lo que podrías reclamar',
  'cmp.amts_title': 'Importes previstos por la normativa europea',
  'cmp.amts_sub': 'El importe depende de la distancia del vuelo y de las circunstancias de la incidencia.',
  'cmp.amt1': 'Vuelos de hasta 1.500 km', 'cmp.amt2': 'Vuelos de 1.500 a 3.500 km',
  'cmp.amt3': 'Vuelos de más de 3.500 km', 'cmp.how_title': 'Reclama en tres pasos',
  'cmp.cs1t': 'Indica los datos del vuelo',
  'cmp.cs1p': 'Dinos el número y la fecha del vuelo, y qué ocurrió: retraso, cancelación o denegación de embarque.',
  'cmp.free': 'Gratis', 'cmp.cs2t': 'Comprobamos si cumples los requisitos',
  'cmp.cs2p': 'Nuestro colaborador comprueba el vuelo según la normativa europea y te indica si podrías reclamar.',
  'cmp.instant': 'En unos instantes', 'cmp.cs3t': 'El colaborador tramita la reclamación',
  'cmp.cs3p': 'Su equipo gestiona el contacto con la aerolínea y los trámites. Si la reclamación prospera, recibes la indemnización menos la comisión acordada.',
  'cmp.nowin': 'Si no cobras, no pagas', 'cmp.faqtitle': 'Preguntas frecuentes sobre indemnizaciones',
  'cmp.q1': '¿Qué vuelos están cubiertos?',
  'cmp.a1': 'En general, la normativa cubre los vuelos que salen de un aeropuerto de la UE, con cualquier aerolínea, y los que llegan a la UE operados por una aerolínea europea. Esto incluye muchas rutas entre Marruecos y Europa.',
  'cmp.a2': 'Podrías reclamar si llegaste con tres horas o más de retraso, si cancelaron tu vuelo con poca antelación o si te denegaron el embarque por sobreventa. La elegibilidad depende de las circunstancias y de la responsabilidad de la aerolínea.',
  'cmp.a3': 'La comprobación es gratuita. Si la reclamación prospera, se descuenta la comisión del colaborador de la indemnización; si no prospera, no pagas.',
  'cmp.q4': '¿Hasta cuándo puedo reclamar?',
  'cmp.a4': 'El plazo depende del país y suele ser de uno a tres años, aunque en algunos lugares puede ser mayor. Comprueba cuanto antes las condiciones aplicables a tu vuelo.',
  'cmp.r_pick': 'Selecciona las dos opciones para ver el resultado.',
  'cmp.r_ok_h': 'Buenas noticias: podrías tener derecho a hasta <span class="amt">600 €</span>.',
  'cmp.r_ok_p': 'Tu vuelo parece cumplir los requisitos de la normativa CE 261. El importe depende de la distancia y de las circunstancias. Nuestro colaborador AirHelp puede tramitar la reclamación; solo cobra si prospera.',
  'cmp.r_ok_btn': 'Iniciar una reclamación gratuita →',
  'cmp.r_why_issue': 'Normalmente se requiere un retraso de tres horas o más, una cancelación o una denegación de embarque.',
  'cmp.r_why_eu': 'La normativa europea suele cubrir los vuelos que salen de Europa o llegan a Europa con una aerolínea europea.',
  'cmp.r_no_h': 'Puede que no cumplas los requisitos, pero merece la pena comprobarlo.',
  'cmp.r_no_p': 'La normativa tiene excepciones. AirHelp puede revisar tu caso gratis y confirmar si puedes reclamar.',
  'cmp.r_no_btn': 'Comprobar mi vuelo gratis →',

  'esim.eyebrow': 'Más de 200 países · sin roaming',
  'esim.h1': 'Conéctate al aterrizar con una eSIM de viaje.',
  'esim.sub': 'Olvídate de las tarifas de roaming y de buscar una tarjeta SIM al llegar. Elige tu destino y compara planes de Yesim, Airalo y Saily para encontrar el que mejor se adapte a tu viaje.',
  'esim.where': '¿Adónde viajas?',
  'esim.disclosure': 'OasisDeal puede recibir una comisión si compras mediante nuestros enlaces, sin coste adicional para ti.',
  'esim.how_title': 'Conéctate en tres pasos', 'esim.s1t': 'Elige el destino',
  'esim.s1p': 'Busca el país que vas a visitar y compara los planes por precio, datos y duración.',
  'esim.free': 'Sin cambiar la tarjeta SIM', 'esim.s2t': 'Instala la eSIM',
  'esim.s2p': 'Después de comprar, escanea el código QR para instalar la eSIM. Puedes hacerlo antes de salir de viaje.',
  'esim.instant': 'En unos minutos', 'esim.s3t': 'Conéctate al llegar',
  'esim.s3p': 'La eSIM se activa al llegar al destino y tendrás datos desde que aterrices.',
  'esim.online': 'Datos desde el primer momento', 'esim.why_eyebrow': 'Ventajas de una eSIM',
  'esim.why_title': 'Más económica que el roaming y más práctica que una SIM física.',
  'esim.b1': 'Evita sorpresas en la factura de roaming',
  'esim.b2': 'Instálala antes del vuelo y conéctate al aterrizar',
  'esim.b3': 'Planes para destinos de todo el mundo',
  'esim.faqtitle': 'Preguntas frecuentes sobre eSIM',
  'esim.q1': '¿Qué es una eSIM de viaje?',
  'esim.a1': 'Una eSIM es una tarjeta SIM digital que se instala en el teléfono, normalmente escaneando un código QR. Te permite usar un plan de datos local en el extranjero y evitar las tarifas de roaming.',
  'esim.a2': 'Muchos teléfonos recientes son compatibles, como el iPhone XS o posterior, Google Pixel 3 o posterior y varios modelos Samsung Galaxy. Comprueba la compatibilidad y que tu teléfono esté desbloqueado antes de comprar.',
  'esim.q3': '¿Puedo conservar mi número habitual?',
  'esim.a3': 'Sí. Puedes usar la eSIM para los datos y conservar tu SIM habitual para llamadas y mensajes, según la configuración de tu teléfono y tu operador.',
  'esim.a4': 'Instala la eSIM antes de viajar mientras tengas Wi‑Fi. Se conectará cuando llegues al destino; consulta las instrucciones del proveedor para activarla correctamente.',
  'esim.ph': 'Busca un país…', 'esim.copied': 'Copiado',
  'esim.loading': 'Consultando precios en directo…', 'esim.res_title': 'Mejores eSIM para {c}',
  'esim.cmp_sub': 'Precios desde · {n} proveedores destacados',
  'esim.promo_word': 'Promoción', 'esim.copy': 'Copiar',
  'esim.soon': 'Próximamente habrá códigos promocionales', 'esim.from_only': 'desde',
  'esim.days': 'días', 'esim.day': 'día', 'esim.unlimited': 'Ilimitado',
  'esim.standard': 'Estándar', 'esim.live': 'En directo',
  'esim.seeprice': 'Ver precio en directo', 'esim.get': 'Ver planes →',
  'esim.checkprice': 'Consultar precio →', 'esim.cheapest': 'Más barato',
  'esim.note': '«Desde» indica el precio del plan estándar más barato. Los precios de los planes ilimitados de Yesim son en directo; los de Airalo y Saily son aproximados hasta que sus tarifas estén disponibles. Consulta las condiciones y el precio final en el sitio del proveedor.',
  'esim.perk_yesim': 'Planes flexibles · recargas sencillas',
  'esim.perk_airalo': 'Proveedor de confianza · cobertura en más de 200 países',
  'esim.perk_saily': 'Bloqueador de anuncios integrado de NordVPN',

  'tr.eyebrow': 'Traslados al aeropuerto',
  'tr.h1': 'Aterriza y continúa tu viaje sin complicaciones.',
  'tr.sub': 'Reserva un traslado privado con precio fijo en más de 150 países. El conductor te espera en llegadas, sigue el estado de tu vuelo y ajusta la recogida si hay retrasos. Sin taxímetro ni sorpresas.',
  'tr.cta_h': 'Busca un traslado al aeropuerto',
  'tr.cta_p': 'Indica la ruta y las fechas, compara coches, monovolúmenes y traslados privados y reserva en unos minutos. El seguimiento del vuelo y la recogida en llegadas están incluidos.',
  'tr.cta_btn': 'Buscar traslados →',
  'tr.note': 'Precios fijos de una red internacional de conductores locales verificados. Reserva en unos minutos.',
  'tr.howtitle': 'Tres pasos para llegar con tranquilidad', 'tr.s1t': 'Indica la ruta',
  'tr.s1p': 'Elige dónde aterrizas y adónde quieres ir: hotel, puerto, estación u otra dirección.',
  'tr.s2t': 'Elige el vehículo',
  'tr.s2p': 'Compara coches privados, monovolúmenes y traslados con un precio total para el grupo.',
  'tr.s3t': 'Reúnete con el conductor',
  'tr.s3p': 'El conductor seguirá tu vuelo y te esperará en llegadas con un cartel. Sin colas ni regateos.',
  'tr.poptitle': 'Destinos populares para traslados',
  'tr.faqtitle': 'Preguntas frecuentes sobre traslados',
  'tr.q1': '¿El precio del traslado es fijo?',
  'tr.a1': 'Sí. Verás el precio total antes de reservar y no cambiará: sin taxímetro, recargos ni sorpresas al llegar.',
  'tr.a2': 'El conductor te espera en llegadas con un cartel con tu nombre. Si el vuelo se retrasa, lo sigue y ajusta la hora de recogida.',
  'tr.a3': 'Hay traslados en más de 150 países entre aeropuertos, hoteles, puertos, estaciones y direcciones particulares. Puedes buscar rutas entre miles de ubicaciones.',
  'tr.q4': '¿Puedo cancelar un traslado?',
  'tr.a4': 'Muchos traslados permiten cancelar gratis hasta 24 horas antes de la recogida y recibir un reembolso completo. Revisa las condiciones antes de pagar.',

  'ab.h1': 'Acerca de OasisDeal',
  'ab.lead': 'Tu aliado para ahorrar en viajes: compara vuelos y hoteles y conoce tus derechos como pasajero.',
  'ab.p1': 'OasisDeal nació por una razón sencilla: encontrar un buen precio de viaje no debería obligarte a abrir veinte pestañas. Los precios del mismo vuelo o hotel varían mucho entre sitios, y es fácil pasar por alto la mejor oferta. Los reunimos para que puedas comparar las opciones de un vistazo.',
  'ab.whoH': 'Quiénes somos',
  'ab.whoP': 'Somos un equipo independiente de viajeros. Nos cansamos de pagar de más por los vuelos y de ver cómo amigos y familiares no reclamaban la indemnización que les correspondía. Creamos OasisDeal para ayudar a viajeros de todo el mundo a comparar con claridad, pagar un precio justo y conocer sus derechos. Puedes ponerte en contacto con una persona real cuando lo necesites.',
  'ab.whoP2': 'Seguimos de cerca la normativa sobre derechos de los pasajeros, incluida la CE 261 de la Unión Europea, que puede prever indemnizaciones de hasta 600 €. También comparamos precios de cientos de aerolíneas y sitios de reserva para ofrecer información útil y actualizada.',
  'ab.h2a': 'Qué hacemos',
  'ab.p2': 'Cuando buscas un viaje, comparamos opciones de cientos de aerolíneas, agencias y sitios de reserva para que puedas encontrar el precio que mejor te convenga.',
  'ab.h2b': 'Cómo funciona', 'ab.h2c': 'Transparencia y confianza',
  'ab.li1': 'Comparamos precios para que puedas decidir con información clara.',
  'ab.li2': 'Te llevamos al proveedor para completar la reserva.',
  'ab.li3': 'No añadimos cargos de reserva al precio que ves.',
  'ab.p3': 'Algunos enlaces son de afiliado. Si reservas o reclamas mediante ellos, podemos recibir una comisión del proveedor, sin coste adicional para ti.',
  'ab.box': '¿Tienes alguna pregunta? Escríbenos desde la página de contacto.',

  'ct.h1': 'Contacta con OasisDeal', 'ct.lead': '¿Tienes una pregunta o necesitas ayuda? Escríbenos y te responderemos lo antes posible.',
  'ct.name': 'Nombre', 'ct.email': 'Correo electrónico', 'ct.message': 'Mensaje',
  'ct.send': 'Enviar mensaje', 'ct.m1t': 'Correo electrónico', 'ct.m2t': 'Respuesta',
  'ct.m2v': 'Normalmente respondemos en dos días laborables.', 'ct.m3t': 'Prensa y colaboraciones',
  'ct.m3v': 'Para consultas de prensa o colaboraciones, escríbenos con los detalles.',
  'ct.name_ph': 'Tu nombre', 'ct.message_ph': '¿En qué podemos ayudarte?',

  'car.cs_badge': 'Próximamente', 'car.cs_h': 'La comparación de alquiler de coches llegará pronto',
  'car.cs_p': 'Estamos incorporando ofertas de cientos de empresas de alquiler. Mientras tanto, puedes comparar vuelos y hoteles.',
  'car.cs_flights': 'Buscar vuelos →', 'car.cs_hotels': 'Comparar hoteles →',
  'car.cs_note': 'Próximamente podrás comparar precios de cientos de empresas de alquiler y ver primero la mejor oferta.',
  'car.howtitle': 'Tres pasos para encontrar tu coche',
  'car.s1t': 'Elige dónde recogerlo', 'car.s1p': 'Indica la ciudad o el aeropuerto y las fechas de recogida y devolución.',
  'car.s2t': 'Compara empresas', 'car.s2p': 'Comparamos el mismo coche y las mismas fechas en cientos de empresas para mostrarte el precio total más bajo.',
  'car.s3t': 'Reserva tu oferta', 'car.s3p': 'Elige la oferta y reserva directamente con el proveedor. Muchas opciones incluyen cancelación gratuita.',
  'car.poptitle': 'Destinos donde los viajeros alquilan coches',
  'car.faqtitle': 'Preguntas frecuentes sobre alquiler de coches',
  'car.q1': '¿OasisDeal cobra gastos de reserva?',
  'car.a1': 'No. Comparamos precios y te dirigimos al proveedor para completar la reserva. Pagas el precio que ofrece; podemos recibir una comisión sin coste adicional para ti.',
  'car.q2': '¿Cómo encuentro un coche de alquiler barato?',
  'car.a2': 'Comparamos el mismo vehículo y las mismas fechas entre empresas de alquiler y mostramos el precio total más bajo.',
  'car.a3': 'Revisa qué incluye el precio, como el kilometraje, la política de combustible, el depósito y la cobertura del seguro.',
  'car.a4': 'Las condiciones dependen del proveedor y de la oferta. Comprueba la edad mínima, el permiso de conducir y los requisitos de pago antes de reservar.',
  'links.eyebrow': 'Sigue explorando', 'links.title': 'Todo lo que necesitas para tu viaje',
  'routes.eyebrow': 'Popular este mes',
  'faq.eyebrow': 'Es bueno saberlo',
  'cmp.eyebrow': 'Normativa europea CE 261 · hasta 600 €',
  'cmp.h1': '¿Tu vuelo se retrasó o canceló? Podrías reclamar hasta 600 €.',
  'cmp.chk_title': '¿Te corresponde una indemnización?',
  'cmp.cs3t': 'El colaborador tramita la reclamación',
  'cmp.q1': '¿Qué vuelos están cubiertos?',
  'cmp.q4': '¿Hasta cuándo puedo reclamar?',
  'cmp.r_ok_h': 'Buenas noticias: podrías tener derecho a hasta <span class="amt">600 €</span>.',
  'cmp.r_no_h': 'Puede que no cumplas los requisitos, pero merece la pena comprobarlo.',
  'htl.q1': '¿OasisDeal cobra gastos de reserva?',
  'htl.q3': '¿Cuándo conviene reservar un hotel?',
  'esim.h1': 'Conéctate al aterrizar con una eSIM de viaje.',
  'tr.h1': 'Aterriza y continúa tu viaje sin complicaciones.'
};
const ES_PAGE_SEO = {
  'index.html': {
    title: 'Vuelos baratos: compara cientos de aerolíneas | OasisDeal',
    description: 'Busca vuelos baratos y compara tarifas de cientos de aerolíneas y agencias en una sola búsqueda. Encuentra la mejor opción para tus fechas y reserva directamente, sin cargos de reserva.'
  },
  'hotels.html': {
    title: 'Hoteles baratos: compara precios y encuentra ofertas | OasisDeal',
    description: 'Compara precios del mismo hotel en cientos de sitios de reserva. Encuentra alojamiento para tus fechas y reserva la oferta que más te convenga, sin cargos adicionales.'
  },
  'transfers.html': {
    title: 'Traslados al aeropuerto con precio fijo | OasisDeal',
    description: 'Compara y reserva traslados privados al aeropuerto en más de 150 países. Consulta el precio total, el seguimiento del vuelo y las condiciones antes de reservar.'
  },
  'esim.html': {
    title: 'eSIM de viaje: compara planes de datos para más de 200 países | OasisDeal',
    description: 'Compara planes eSIM para viajar y evita las tarifas de roaming. Busca por destino, revisa precios y cobertura, y elige el plan que necesitas.'
  },
  'compensation.html': {
    title: 'Indemnización por retraso de vuelo: reclama hasta 600 € | OasisDeal',
    description: 'Comprueba si puedes reclamar una indemnización por un vuelo retrasado, cancelado o con denegación de embarque. Consulta tus derechos según la normativa europea CE 261.'
  },
  'flight-rights.html': {
    title: 'Derechos del pasajero aéreo: retrasos y cancelaciones | OasisDeal',
    description: 'Conoce tus derechos si tu vuelo se retrasó, se canceló o te denegaron el embarque. Descubre cuándo puede aplicarse la normativa europea CE 261 y cómo reclamar.'
  },
  'blog/index.html': {
    title: 'Guías y consejos de viaje | OasisDeal',
    description: 'Guías prácticas para planificar viajes: vuelos baratos, destinos, eSIM, traslados y derechos de los pasajeros.'
  },
  'destinations/index.html': {
    title: 'Destinos de viaje: guías, consejos y vuelos | OasisDeal',
    description: 'Explora destinos de todo el mundo con guías prácticas, mejores épocas para viajar, ideas para tu estancia y precios de vuelos.'
  },
  'flights/index.html': {
    title: 'Vuelos baratos: compara rutas y precios | OasisDeal',
    description: 'Compara rutas aéreas populares y encuentra precios de vuelos desde Marruecos. Consulta opciones y busca las fechas que mejor te convengan.'
  },
  'about.html': {
    title: 'Quiénes somos | OasisDeal',
    description: 'Conoce OasisDeal: un comparador independiente de viajes que reúne vuelos, hoteles y herramientas útiles para los pasajeros.'
  },
  'contact.html': {
    title: 'Contacto | OasisDeal',
    description: 'Ponte en contacto con el equipo de OasisDeal para consultas, comentarios o ayuda con el sitio.'
  },
  'privacy.html': {
    title: 'Política de privacidad | OasisDeal',
    description: 'Consulta qué datos recoge OasisDeal, cómo se utilizan y qué opciones tienes para gestionar tu información personal.'
  },
  'cookies.html': {
    title: 'Política de cookies | OasisDeal',
    description: 'Conoce cómo se utilizan las cookies y las tecnologías similares en OasisDeal y cómo puedes cambiar tus preferencias.'
  },
  'terms.html': {
    title: 'Términos de uso | OasisDeal',
    description: 'Lee las condiciones aplicables al uso de OasisDeal y a los enlaces a proveedores externos.'
  },
  'disclosure.html': {
    title: 'Divulgación de afiliación | OasisDeal',
    description: 'Información sobre los enlaces de afiliación de OasisDeal y las posibles comisiones, sin coste adicional para ti.'
  }
};
const ES_AIRPORT_SEO = {
  'airports/casablanca-vs-tangier-flights-europe.html': {
    title: 'Casablanca o Tánger: ¿desde dónde volar más barato a Europa? | OasisDeal',
    h1: 'Casablanca o Tánger: compara vuelos baratos a Europa',
    description: 'Compara precios de vuelos a Europa desde Casablanca y Tánger. Revisa las opciones disponibles y elige el aeropuerto que mejor encaje con tus fechas.'
  },
  'airports/casablanca-vs-marrakech-flights-europe.html': {
    title: 'Casablanca o Marrakech: ¿desde dónde volar más barato a Europa? | OasisDeal',
    h1: 'Casablanca o Marrakech: compara vuelos baratos a Europa',
    description: 'Compara vuelos a Europa desde Casablanca y Marrakech. Consulta precios para tus fechas y valora también el coste y el tiempo de llegar a cada aeropuerto.'
  },
  'airports/tangier-vs-nador-flights-spain.html': {
    title: 'Tánger o Nador: vuelos baratos a España | OasisDeal',
    h1: 'Tánger o Nador: compara vuelos a España',
    description: 'Compara vuelos a España desde Tánger y Nador. Los precios cambian según la fecha; revisa las opciones disponibles antes de reservar.'
  },
  'airports/casablanca-vs-rabat-flights-europe.html': {
    title: 'Casablanca o Rabat: ¿desde dónde volar más barato a Europa? | OasisDeal',
    h1: 'Casablanca o Rabat: compara vuelos baratos a Europa',
    description: 'Compara vuelos a Europa desde Casablanca y Rabat. Consulta los precios para tus fechas y ten en cuenta el traslado hasta cada aeropuerto.'
  },
  'airports/cheapest-airport-umrah-morocco.html': {
    title: '¿Qué aeropuerto de Marruecos tiene los vuelos más baratos a Yeda? | OasisDeal',
    h1: 'Compara vuelos desde Marruecos a Yeda para la Umrah',
    description: 'Compara opciones de vuelo a Yeda desde Casablanca, Marrakech y Tánger. Comprueba precios y horarios para elegir el aeropuerto más conveniente.'
  }
};
const ES_BLOG_SEO = {
  'how-much-does-a-trip-to-europe-cost': ['¿Cuánto cuesta viajar a Europa en 2026? Presupuesto realista', 'Calcula cuánto cuesta una semana en Europa en 2026: vuelos, hoteles, trenes, comidas y presupuesto total para siete días.'],
  'how-much-does-a-trip-to-thailand-cost': ['¿Cuánto cuesta viajar a Tailandia en 2026? Presupuesto realista', 'Calcula el presupuesto de una semana en Tailandia: vuelos, alojamiento, comida, transporte, excursiones y gastos diarios.'],
  'how-much-does-a-trip-to-bali-cost': ['¿Cuánto cuesta viajar a Bali en 2026? Presupuesto realista', 'Descubre cuánto cuesta una semana en Bali, incluidos vuelos, alojamiento, comidas, transporte y actividades.'],
  'best-time-to-book-international-flights': ['Cuándo reservar vuelos internacionales en 2026', 'Descubre con cuánta antelación conviene reservar, qué meses suelen ofrecer mejores precios y cómo elegir las fechas del viaje.'],
  'best-esim-for-usa': ['Mejor eSIM para Estados Unidos en 2026: planes y cobertura', 'Comparamos eSIM de viaje para Estados Unidos por precio, datos y cobertura, desde Nueva York hasta Los Ángeles.'],
  'best-esim-for-turkey': ['Mejor eSIM para Turquía en 2026: planes y precios', 'Compara planes eSIM para Turquía y mantente conectado en Estambul, la costa y otros destinos sin depender del roaming.'],
  'best-esim-for-uk': ['Mejor eSIM para Reino Unido en 2026: planes y cobertura', 'Compara planes eSIM para viajar por Reino Unido, con cobertura y precios para destinos como Londres y Edimburgo.'],
  'best-esim-for-thailand': ['Mejor eSIM para Tailandia en 2026: planes y cobertura', 'Compara planes eSIM para Tailandia y mantente conectado en Bangkok, las islas y otros destinos.'],
  'how-much-does-a-trip-to-japan-cost': ['¿Cuánto cuesta viajar a Japón en 2026? Presupuesto realista', 'Calcula cuánto cuesta una semana en Japón: vuelos, hoteles, transporte, comidas y gastos para siete días.'],
  'how-much-does-a-trip-to-dubai-cost': ['¿Cuánto cuesta viajar a Dubái en 2026? Presupuesto realista', 'Prepara tu presupuesto para una semana en Dubái con estimaciones de vuelos, hoteles, comidas, transporte y actividades.'],
  'cheapest-days-to-fly': ['Qué días es más barato volar en 2026', 'Descubre qué días suelen tener tarifas más bajas, cuándo reservar y cuánto puedes ahorrar al mover las fechas del viaje.'],
  'best-esim-for-japan': ['Mejor eSIM para Japón en 2026: planes, precios y consejos', 'Comparamos planes eSIM para Japón y te ayudamos a elegir datos y cobertura para llegar a Tokio con conexión.'],
  'best-esim-for-europe': ['Mejor eSIM para Europa en 2026: un plan para varios países', 'Compara planes regionales eSIM para viajar por varios países de Europa sin pagar tarifas de roaming.'],
  'airport-transfer-vs-taxi': ['Traslado al aeropuerto, taxi o Uber: ¿qué sale más barato?', 'Compara traslados reservados, taxis y viajes compartidos por precio, espera y comodidad, y descubre cuándo conviene cada opción.'],
  'cairo-travel-guide': ['Guía de viaje de El Cairo: pirámides, itinerario y presupuesto', 'Planifica tu viaje a El Cairo con consejos para visitar las pirámides, elegir fechas, organizar tres días y calcular gastos.'],
  'rio-de-janeiro-travel-guide': ['Guía de viaje de Río de Janeiro: itinerario y presupuesto', 'Organiza cuatro días en Río de Janeiro: cuándo ir, qué visitar, cuánto presupuestar y cómo encontrar vuelos.'],
  'kuala-lumpur-travel-guide': ['Guía de viaje de Kuala Lumpur: itinerario y presupuesto', 'Planifica tres días en Kuala Lumpur con consejos sobre las mejores fechas, visitas, presupuesto y vuelos.'],
  'jeddah-travel-guide': ['Guía de viaje de Yeda: itinerario, consejos y presupuesto', 'Prepara tu viaje a Yeda, puerta de entrada a La Meca: cuándo ir, qué hacer, cómo organizar la estancia y cuánto cuesta.'],
  'amsterdam-travel-guide': ['Guía de viaje de Ámsterdam: itinerario y presupuesto', 'Planifica tres días en Ámsterdam con consejos sobre la mejor época, los principales lugares y los gastos del viaje.'],
  'london-travel-guide': ['Guía de viaje de Londres: itinerario y presupuesto', 'Organiza cuatro días en Londres: cuándo viajar, qué visitar, cómo ahorrar y dónde encontrar vuelos.'],
  'madrid-travel-guide': ['Guía de viaje de Madrid: itinerario y presupuesto', 'Planifica tres días en Madrid con recomendaciones sobre fechas, visitas, presupuesto y vuelos.'],
  'paris-travel-guide': ['Guía de viaje de París: itinerario y presupuesto', 'Organiza cuatro días en París: descubre cuándo ir, qué visitar, cómo ahorrar y cómo encontrar vuelos.'],
  'new-york-travel-guide': ['Guía de viaje de Nueva York: itinerario y presupuesto', 'Planifica cuatro días en Nueva York con consejos para elegir fechas, organizar visitas y calcular el presupuesto.'],
  'barcelona-travel-guide': ['Guía de viaje de Barcelona: itinerario y presupuesto', 'Organiza tres días en Barcelona: cuándo ir, qué ver, cómo ahorrar y dónde buscar vuelos.'],
  'istanbul-travel-guide': ['Guía de viaje de Estambul: itinerario y presupuesto', 'Planifica tres días en Estambul con consejos sobre fechas, lugares imprescindibles, gastos y vuelos.'],
  'tokyo-travel-guide': ['Guía de viaje de Tokio: itinerario y presupuesto', 'Organiza cuatro días en Tokio: descubre cuándo viajar, qué visitar, cuánto gastar y cómo encontrar vuelos.'],
  'bali-travel-guide': ['Guía de viaje de Bali: itinerario y presupuesto', 'Prepara cinco días en Bali con consejos sobre la mejor época, actividades, gastos y vuelos.'],
  'rome-travel-guide': ['Guía de viaje de Roma: itinerario y presupuesto', 'Planifica tres días en Roma con recomendaciones sobre fechas, visitas, presupuesto y vuelos.'],
  'bangkok-travel-guide': ['Guía de viaje de Bangkok: itinerario y presupuesto', 'Organiza cuatro días en Bangkok: cuándo ir, qué hacer, cuánto cuesta y cómo encontrar vuelos.'],
  'edinburgh-travel-guide': ['Guía de viaje de Edimburgo: castillo, casco antiguo y Highlands', 'Descubre Edimburgo con un itinerario de tres días, consejos para visitar las Highlands y un presupuesto orientativo.'],
  'petra-travel-guide': ['Guía de viaje de Petra: itinerario y presupuesto para Jordania', 'Planifica tu visita a Petra y Jordania: itinerario de cuatro días, gastos, Jordan Pass, Wadi Rum y vuelos.'],
  'how-airport-transfers-work': ['Cómo funcionan los traslados al aeropuerto y cuándo reservar', 'Descubre qué incluye un traslado al aeropuerto, cómo funciona el precio fijo y cuándo conviene reservarlo frente a un taxi.'],
  'best-time-to-visit-switzerland': ['Guía de Suiza: mejor época, itinerario alpino y presupuesto', 'Planifica un viaje por los Alpes suizos con consejos sobre fechas, itinerario, gastos y vuelos.'],
  'dolomites-travel-guide': ['Guía de los Dolomitas: rutas, mejor época y presupuesto', 'Organiza un viaje por los Dolomitas con recomendaciones sobre fechas, rutas, gastos y lugares que no te puedes perder.'],
  'norway-travel-guide': ['Guía de Noruega: fiordos, auroras boreales y presupuesto', 'Descubre cuándo visitar Noruega, cómo organizar una ruta por los fiordos y cuánto presupuestar para el viaje.'],
  'banff-travel-guide': ['Guía de Banff y las Montañas Rocosas de Canadá', 'Planifica una ruta por Banff y las Rocosas canadienses con consejos sobre fechas, itinerario, gastos y lugares imprescindibles.'],
  'best-time-to-visit-austria': ['Mejor época para visitar Austria: itinerario y presupuesto', 'Organiza un viaje por Viena, Salzburgo, Hallstatt y los Alpes con consejos sobre fechas, visitas y presupuesto.'],
  'cheapest-time-to-book-flights-from-morocco': ['Cuándo es más barato reservar vuelos desde Marruecos', 'Descubre con cuánta antelación reservar, qué días volar y qué temporadas evitar para encontrar vuelos más baratos desde Marruecos.'],
  '10-tips-to-find-cheap-flights-from-morocco': ['10 consejos para encontrar vuelos baratos desde Marruecos', 'Diez hábitos que pueden ayudarte a pagar menos por tus vuelos desde Marruecos: fechas, horarios, aeropuertos cercanos y más.'],
  'flight-delay-compensation-morocco-ec261': ['Vuelo retrasado o cancelado: derechos CE 261 para Marruecos', 'Descubre cuánto podrías reclamar por un vuelo retrasado, cancelado o con sobreventa y cuándo se aplica la normativa europea a vuelos con Marruecos.'],
  'travel-esim-vs-roaming': ['eSIM de viaje o roaming: conéctate gastando menos', 'Descubre qué es una eSIM de viaje, cómo se compara con el roaming y cómo instalarla antes de salir.'],
  'umrah-from-morocco-guide': ['Umrah desde Marruecos: vuelos, fechas y consejos prácticos', 'Organiza tu Umrah desde Marruecos: busca vuelos a Yeda, elige cuándo viajar y prepara los detalles del viaje.'],
  'best-time-to-visit-europe-from-morocco': ['Mejor época para viajar a Europa desde Marruecos', 'Compara primavera, verano y otoño para elegir fechas con buen clima, menos aglomeraciones y vuelos más económicos.'],
  'hand-luggage-rules-fly-carry-on-only': ['Equipaje de mano: medidas, líquidos y consejos para viajar ligero', 'Prepara un viaje solo con equipaje de mano desde Marruecos: consulta medidas habituales, reglas para líquidos y trucos para evitar cargos.'],
  'best-time-to-visit-dubai': ['Guía de Dubái: mejor época, itinerario de cuatro días y presupuesto', 'Planifica cuatro días en Dubái: cuándo ir, qué hacer gratis o barato, cuánto gastar y cómo encontrar vuelos.'],
  'how-to-find-cheap-hotels': ['Cómo encontrar hoteles baratos en cualquier destino', 'Consejos prácticos para pagar menos por la misma habitación: compara sitios, elige bien las fechas y reserva en el momento adecuado.'],
  'how-to-set-up-a-travel-esim': ['Cómo configurar una eSIM de viaje paso a paso', 'Aprende a comprar, instalar y activar una eSIM de viaje para tener conexión a Internet nada más aterrizar.'],
  'what-to-do-if-your-flight-is-cancelled': ['Qué hacer si cancelan tu vuelo: cambios, reembolsos y derechos', 'Conoce tus opciones si cancelan tu vuelo: cómo solicitar otro vuelo o un reembolso y cuándo podrías reclamar una indemnización.'],
  'how-to-avoid-jet-lag': ['Cómo evitar el jet lag: consejos prácticos para el viaje', 'Prepara el cuerpo antes del vuelo y descubre qué hacer durante y después del viaje para reducir los efectos del jet lag.'],
  'best-time-to-book-hotels': ['Cuándo reservar un hotel para conseguir mejor precio', 'Descubre con cuánta antelación reservar, cuándo pueden bajar los precios y cómo evitar pagar de más por tu estancia.'],
  'how-to-get-through-airport-security-faster': ['Cómo pasar el control de seguridad del aeropuerto más rápido', 'Consejos para agilizar el control: qué llevar puesto, cómo preparar el equipaje y qué tener a mano.'],
  'travel-money-tips-avoid-fees-abroad': ['Consejos para pagar en el extranjero y evitar comisiones', 'Ahorra al pagar durante tus viajes: evita tipos de cambio desfavorables y comisiones ocultas de las tarjetas.'],
  'best-winter-sun-destinations': ['Destinos cálidos para escapar del invierno', 'Descubre lugares soleados para dejar atrás el frío y disfrutar de una escapada durante el invierno.'],
  'first-time-flyer-tips': ['¿Vuelas por primera vez? Consejos para un viaje tranquilo', 'Guía para tu primer vuelo: desde la reserva y la facturación hasta el control de seguridad y el embarque.']
};
// Human-authored Spanish leads and activity labels for destination guides.
const ES_DESTINATION_COPY = {
  amsterdam: ['Ámsterdam es famosa por sus canales, sus casas de fachadas estrechas y una vida urbana muy ligada a la bicicleta. Su centro se recorre a pie y concentra museos de primer nivel; a finales de primavera llegan los tulipanes y los días se alargan.', ['Visita el Rijksmuseum y el Museo Van Gogh', 'Recorre los canales en barco', 'Alquila una bicicleta como la gente local', 'Visita la Casa de Ana Frank']],
  austria: ['Austria combina la Viena imperial y Salzburgo con pueblos alpinos como Hallstatt y paisajes de montaña. En verano puedes disfrutar de los lagos y las rutas de senderismo; entre diciembre y marzo, de la nieve y los mercados navideños.', ['Pasea por Hallstatt', 'Descubre la Viena imperial y sus cafés', 'Visita Salzburgo, la ciudad de Mozart', 'Haz senderismo o esquía en los Alpes']],
  bali: ['Bali reúne arrozales verdes, playas para surfear, templos sobre acantilados y una hospitalidad muy conocida. Es un destino donde puedes alternar descanso y aventura, con opciones para distintos presupuestos.', ['Contempla el atardecer en el templo de Uluwatu', 'Explora los arrozales de Ubud', 'Surfea o descansa en Canggu', 'Descubre las cascadas del interior']],
  banff: ['El parque nacional de Banff, en las Rocosas canadienses, destaca por sus lagos turquesa —como Louise y Moraine—, sus glaciares y sus bosques de pinos. Se suele volar a Calgary y continuar por carretera. El verano es ideal para caminar y navegar en canoa; el invierno, para esquiar.', ['Visita los lagos Louise y Moraine', 'Sube en teleférico a Sulphur Mountain', 'Observa la fauna en una ruta panorámica', 'Esquía o practica snowboard en invierno']],
  bangkok: ['Bangkok combina templos dorados, mercados flotantes y una de las escenas de comida callejera más conocidas del mundo. La temporada fresca y seca, de noviembre a febrero, suele ser la más agradable para recorrer la ciudad.', ['Visita el Gran Palacio y Wat Pho', 'Prueba la comida callejera de Chinatown', 'Recorre los canales en una barca de cola larga', 'Explora el mercado de fin de semana de Chatuchak']],
  barcelona: ['Barcelona combina la arquitectura modernista de Gaudí con playas mediterráneas y una gran cultura gastronómica. Su centro compacto se recorre fácilmente a pie y tiene días soleados buena parte del año, por lo que es ideal para una escapada.', ['Visita la Sagrada Familia', 'Pasea por el Park Güell y el Barrio Gótico', 'Relájate en la playa de la Barceloneta', 'Prueba las tapas en El Born']],
  cairo: ['El Cairo es la puerta de entrada al antiguo Egipto: las pirámides de Guiza y la Esfinge están a las afueras, mientras el Nilo y miles de años de historia atraviesan la ciudad. Los meses más frescos, de octubre a abril, suelen ser los más cómodos para visitarla.', ['Contempla las pirámides de Guiza', 'Visita el Museo Egipcio', 'Da un paseo en faluca por el Nilo', 'Recorre el bazar de Jan el-Jalili']],
  dolomites: ['Los Dolomitas son uno de los paisajes de montaña más espectaculares del norte de Italia: cumbres escarpadas que se tiñen de color al amanecer, lagos turquesa y refugios alpinos. En verano atraen a senderistas; en invierno, a quienes buscan nieve y esquí.', ['Contempla el amanecer sobre las cumbres', 'Haz una ruta hasta el lago di Braies y Tre Cime', 'Sube en teleférico para disfrutar de las vistas', 'Alójate en un refugio de montaña']],
  dubai: ['Dubái transforma el desierto en un paisaje de rascacielos, zocos y excursiones por las dunas. Entre noviembre y marzo, las temperaturas suelen ser más suaves y permiten disfrutar mejor de la ciudad y sus alrededores.', ['Sube al Burj Khalifa', 'Haz una excursión por el desierto y las dunas', 'Recorre los zocos del Oro y de las Especias', 'Pasa el día en la playa de Jumeirah']],
  edinburgh: ['Edimburgo se alza alrededor de un antiguo volcán: su castillo domina la ciudad y sus callejuelas medievales conducen hasta la Royal Mile. De mayo a septiembre hay días largos; en agosto, el festival Fringe llena la ciudad de espectáculos.', ['Visita el castillo de Edimburgo y la Royal Mile', 'Sube a Arthur’s Seat para ver la ciudad', 'Recorre las callejuelas del casco antiguo', 'Haz una excursión a las Highlands y al lago Ness']],
  istanbul: ['Estambul une Europa y Asia y mezcla el legado bizantino y otomano con una animada escena gastronómica y artística. Un paseo en ferry por el Bósforo ofrece otra forma de descubrir sus barrios y monumentos.', ['Visita Santa Sofía y la Mezquita Azul', 'Recorre el Gran Bazar', 'Navega por el Bósforo al atardecer', 'Prueba la gastronomía de Kadıköy']],
  jeddah: ['Yeda es una puerta de entrada saudí al mar Rojo y un punto habitual de llegada para la Umrah. Su casco histórico de Al-Balad, declarado Patrimonio Mundial, conserva casas de coral; la cornisa ofrece un largo paseo junto al mar.', ['Explora el casco histórico de Al-Balad', 'Pasea por la cornisa de Yeda', 'Descubre los arrecifes del mar Rojo', 'Organiza desde aquí el inicio de tu viaje de Umrah']],
  'kuala-lumpur': ['Kuala Lumpur combina rascacielos, espacios verdes, mezquitas y una gastronomía influida por las culturas malaya, china e india. Es una de las grandes ciudades asiáticas más asequibles para muchos viajeros.', ['Visita las Torres Petronas', 'Sube las escaleras de las cuevas de Batu', 'Prueba la comida del mercado nocturno de Jalan Alor', 'Haz una excursión a las tierras altas']],
  london: ['Londres reúne siglos de historia, museos de primer nivel con entrada gratuita y una escena gastronómica muy diversa. En verano, los días largos permiten aprovechar más la ciudad.', ['Visita gratis el Museo Británico', 'Recorre Westminster y South Bank', 'Explora los mercados de Camden y Borough', 'Ve un espectáculo en el West End']],
  madrid: ['Madrid combina grandes avenidas, arte de distintas épocas y una vida nocturna que se prolonga hasta tarde. La primavera y el otoño suelen ofrecer temperaturas agradables para recorrer la ciudad.', ['Visita el Prado y el Reina Sofía', 'Descansa en el parque del Retiro', 'Asiste a un espectáculo de flamenco', 'Prueba la gastronomía del Mercado de San Miguel']],
  'new-york': ['Nueva York concentra en pocos kilómetros Central Park, Times Square, Broadway y restaurantes de todo el mundo. La primavera y el otoño suelen ofrecer un tiempo más suave para recorrer sus barrios.', ['Pasea por Central Park y admira el horizonte urbano', 'Ve un espectáculo de Broadway', 'Visita el MoMA y el Met', 'Cruza a pie el puente de Brooklyn']],
  norway: ['Noruega ofrece fiordos, cascadas y paisajes costeros espectaculares; en invierno, también es posible ver auroras boreales. Oslo es la principal puerta de entrada y Bergen, un buen punto de partida para explorar los fiordos.', ['Haz un crucero por un fiordo desde Bergen', 'Busca auroras boreales en invierno', 'Viaja en el tren panorámico de Flåm', 'Recorre el muelle histórico de Bryggen']],
  paris: ['París es mucho más que la Torre Eiffel y el Louvre: sus cafés de barrio, paseos junto al Sena y pastelerías forman parte del encanto de la ciudad. La primavera y el inicio del otoño suelen traer temperaturas suaves.', ['Visita el Louvre y el Museo de Orsay', 'Admira la Torre Eiffel', 'Pasea por Montmartre y junto al Sena', 'Haz una excursión a Versalles']],
  petra: ['Petra es una antigua ciudad jordana excavada en roca arenisca rosada. El estrecho desfiladero del Siq desemboca frente al Tesoro; la primavera y el otoño suelen ofrecer días templados y noches frescas para recorrerla a pie.', ['Recorre el Siq hasta llegar al Tesoro', 'Sube al Monasterio de Ad-Deir', 'Pasa la noche bajo las estrellas en Wadi Rum', 'Descubre Petra de noche a la luz de las velas']],
  'rio-de-janeiro': ['En Río de Janeiro, las montañas se encuentran con el mar: Copacabana e Ipanema, el Cristo Redentor y el ritmo de la samba definen la ciudad. La primavera y el otoño suelen evitar parte de las aglomeraciones de la temporada alta.', ['Sube al Cristo Redentor', 'Disfruta de las playas de Copacabana e Ipanema', 'Toma el teleférico al Pan de Azúcar', 'Descubre la música y la vida nocturna de Lapa']],
  rome: ['Roma es un museo al aire libre donde conviven ruinas antiguas, arte renacentista y trattorias. La primavera y el otoño suelen ser épocas más cómodas para visitar la ciudad y evitar parte del calor y las aglomeraciones del verano.', ['Visita el Coliseo y el Foro Romano', 'Descubre el Vaticano y la Capilla Sixtina', 'Pide un deseo en la Fontana di Trevi', 'Prueba la carbonara en Trastevere']],
  tokyo: ['Tokio combina santuarios centenarios con rascacielos iluminados, jardines tranquilos y el bullicio de Shibuya. Es una ciudad extensa y variada, conocida por su transporte público puntual y sus calles cuidadas.', ['Cruza el famoso paso de Shibuya', 'Visita el templo Sensō-ji en Asakusa', 'Prueba sushi en el mercado de Toyosu', 'Haz una excursión al monte Fuji']],
  zurich: ['Zúrich combina un casco antiguo junto al río Limmat con un lago de aguas claras y los Alpes en el horizonte. En verano puedes disfrutar del lago y las rutas de montaña; entre diciembre y marzo, de la nieve y las estaciones de esquí cercanas.', ['Pasea por el casco antiguo y Bahnhofstrasse', 'Navega o báñate en el lago de Zúrich', 'Sube a las cumbres alpinas', 'Prueba el chocolate suizo y la fondue']]
};

function allHtmlFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || EXCLUDED_DIRS.has(entry.name)) continue;
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) allHtmlFiles(abs, out);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) out.push(abs);
  }
  return out;
}

function relOf(file) { return path.relative(ROOT, file).replace(/\\/g, '/'); }
function pageUrl(logicalRel) {
  if (logicalRel === 'index.html') return '/';
  if (logicalRel.endsWith('/index.html')) return '/' + logicalRel.slice(0, -'index.html'.length);
  return '/' + logicalRel.replace(/\.html$/i, '');
}
function logicalRel(rel) {
  return rel.replace(/^(?:fr|ar|es)\//, '');
}
function localizedRel(rel, lang) {
  const logical = logicalRel(rel);
  return lang === 'en' ? logical : `${lang}/${logical}`;
}
function langForRel(rel) {
  if (rel.startsWith('fr/')) return 'fr';
  if (rel.startsWith('ar/')) return 'ar';
  if (rel.startsWith('es/')) return 'es';
  return 'en';
}
function stripLang(pathname) { return pathname.replace(/^\/(?:fr|ar|es)(?=\/|$)/, '/') || '/'; }
function cleanRoute(route) {
  let p = stripLang(route);
  p = p.replace(/\/index\.html$/i, '/').replace(/\.html$/i, '');
  if (p === '/index.html') p = '/';
  return p;
}

function hasVisibleWords(s) {
  return typeof s === 'string' && s.trim().length >= 3 && !SPACE_ONLY.test(s.trim());
}
function skipElement(el, $) {
  const e = $(el), tag = (el.tagName || '').toLowerCase();
  if (['script', 'style', 'svg', 'noscript', 'template'].includes(tag)) return true;
  if (e.closest('script,style,svg,noscript,template').length) return true;
  if ([...SKIP_TEXT_CLASSES].some(c => e.hasClass(c))) return true;
  if (e.closest('.rp-langs,.lang-switch,.language-switch,[data-lang]').length) return true;
  return false;
}

function collectHtmlFragments($) {
  const found = new Set();
  const hasTextBlockDescendant = (el) => $(el).find([...TEXT_BLOCKS].join(',')).length > 0;
  const isShortLeafContainer = (e, el, tag) => {
    const directText = e.contents().toArray().some(n => n.type === 'text' && hasVisibleWords(n.data || ''));
    return ['div', 'span', 'small', 'strong', 'em', 'b'].includes(tag)
      && directText && !hasTextBlockDescendant(el) && e.text().length <= 900;
  };
  $('body *').each((_, el) => {
    const e = $(el), tag = (el.tagName || '').toLowerCase();
    if (skipElement(el, $)) return;
    const isTextBlock = TEXT_BLOCKS.has(tag);
    const isLink = tag === 'a';
    const isLeafText = isShortLeafContainer(e, el, tag);
    if (isTextBlock || isLink || isLeafText) {
      if (e.parents().toArray().some(parent => {
        const p = (parent.tagName || '').toLowerCase(), pe = $(parent);
        return TEXT_BLOCKS.has(p) || p === 'a' && !skipElement(parent, $) || isShortLeafContainer(pe, parent, p);
      })) return;
      if (e.find('svg').length && !isTextBlock) return;
      const html = e.html();
      if (html && hasVisibleWords(e.text())) found.add(html);
    }
  });
  return [...found];
}

function collectExtraStrings($) {
  const found = new Set();
  for (const attr of ATTRS) {
    $(`[${attr}]`).each((_, el) => {
      if (skipElement(el, $)) return;
      const value = $(el).attr(attr);
      if (hasVisibleWords(value)) found.add(value);
    });
  }
  $('meta[name="description"],meta[property="og:title"],meta[property="og:description"],meta[name="twitter:title"],meta[name="twitter:description"],title').each((_, el) => {
    const e = $(el), value = el.tagName.toLowerCase() === 'title' ? e.text() : e.attr('content');
    if (hasVisibleWords(value)) found.add(value);
  });
  $('script[type="application/ld+json"]').each((_, el) => {
    try {
      const obj = JSON.parse($(el).html());
      const visit = (value, key) => {
        if (typeof value === 'string') {
          if (['name', 'headline', 'description', 'text', 'alternateName'].includes(key) && hasVisibleWords(value)) found.add(value);
        } else if (Array.isArray(value)) value.forEach(v => visit(v, key));
        else if (value && typeof value === 'object') Object.entries(value).forEach(([k, v]) => visit(v, k));
      };
      visit(obj, '');
    } catch (_) {}
  });
  $('script:not([src])').each((_, el) => {
    const js = $(el).html() || '';
    const odt = /(?:window\.)?odT\(\s*(['"])((?:\\.|(?!\1)[\s\S])*?)\1\s*,\s*(['"])((?:\\.|(?!\3)[\s\S])*?)\3\s*\)/g;
    let match;
    while ((match = odt.exec(js))) {
      const value = match[4].replace(/\\([\\'"`])/g, '$1');
      if (hasVisibleWords(value)) found.add(value);
    }
    const cities = /\{\s*code:\s*'([^']+)'\s*,\s*city:\s*'([^']+)'\s*\}/g;
    while ((match = cities.exec(js))) found.add(match[2]);
    const perks = /perk:\s*'([^']+)'\s*,\s*perkEn:\s*'([^']+)'/g;
    while ((match = perks.exec(js))) found.add(match[2]);
  });
  return [...found];
}

async function ensureTranslations(strings, cache) {
  const missing = [...new Set(strings)].filter(s => cache[s] == null);
  if (!missing.length) return;
  throw new Error(`${missing.length} Spanish strings have no reviewed translation yet. Add them to the Spanish translation catalog before building.`);
}

function rewriteUrl(value, urlMap, lang) {
  if (typeof value !== 'string' || !value) return value;
  let parsed;
  try { parsed = new URL(value, ORIGIN); } catch (_) { return value; }
  if (parsed.origin !== ORIGIN) return value;
  const logical = cleanRoute(parsed.pathname);
  if (!urlMap.has(logical)) return value;
  const localePrefix = lang === 'en' ? '' : `/${lang}`;
  return ORIGIN + localePrefix + (logical === '/' ? '/' : logical) + parsed.search + parsed.hash;
}

function applyCachedHtml($, cache) {
  $('body *').each((_, el) => {
    const e = $(el), tag = (el.tagName || '').toLowerCase();
    if (skipElement(el, $)) return;
    const isTextBlock = TEXT_BLOCKS.has(tag);
    const isLink = tag === 'a';
    const directText = e.contents().toArray().some(n => n.type === 'text' && hasVisibleWords(n.data || ''));
    const isShortLeafContainer = ['div', 'span', 'small', 'strong', 'em', 'b'].includes(tag)
      && directText && !e.find([...TEXT_BLOCKS].join(',')).length && e.text().length <= 900;
    if (!isTextBlock && !isLink && !isShortLeafContainer) return;
    if (e.parents().toArray().some(parent => {
      const p = (parent.tagName || '').toLowerCase(), pe = $(parent);
      const direct = pe.contents().toArray().some(n => n.type === 'text' && hasVisibleWords(n.data || ''));
      const leaf = ['div', 'span', 'small', 'strong', 'em', 'b'].includes(p) && direct
        && !pe.find([...TEXT_BLOCKS].join(',')).length && pe.text().length <= 900;
      return TEXT_BLOCKS.has(p) || p === 'a' && !skipElement(parent, $) || leaf;
    })) return;
    if (e.find('svg').length && !isTextBlock) return;
    const original = e.html();
    if (original != null && cache[original] != null) e.html(cache[original]);
  });
  for (const attr of ATTRS) {
    $(`[${attr}]`).each((_, el) => {
      if (skipElement(el, $)) return;
      const e = $(el), original = e.attr(attr);
      if (original && cache[original] != null) e.attr(attr, cache[original]);
    });
  }
  $('meta[name="description"],meta[property="og:title"],meta[property="og:description"],meta[name="twitter:title"],meta[name="twitter:description"]').each((_, el) => {
    const e = $(el), original = e.attr('content');
    if (original && cache[original] != null) e.attr('content', cache[original]);
  });
  const originalTitle = $('title').text();
  if (originalTitle && cache[originalTitle] != null) $('title').text(cache[originalTitle]);
}

// Keep recurring terminology and common legacy machine-translation artifacts
// consistent across page bodies. These edits are applied to visible copy only,
// never to scripts or markup attributes.
function applySpanishCopyCorrections($) {
  const corrections = [
    [/\bTransferencias\b/g, 'Traslados'],
    [/\btransferencias\b/g, 'traslados'],
    [/\bPiloto de confianza\b/g, 'Trustpilot'],
    [/\bCómo guardar\b/g, 'Cómo ahorrar'],
    [/^([\s]*)Compare\b/g, '$1Compara'],
    [/([.!?]\s+)Compare\b/g, '$1Compara'],
    [/\bComparemos\b/g, 'Comparamos'],
    [/\ben vivo\b/gi, 'en tiempo real'],
    [/\bRoyal Air Marruecos\b/g, 'Royal Air Maroc'],
    [/\bAir Arabia Marruecos\b/g, 'Air Arabia Maroc']
  ];
  $('body *').contents().each((_, node) => {
    if (node.type !== 'text' || !node.data || ['script', 'style'].includes(node.parent && node.parent.name)) return;
    let value = node.data;
    for (const [pattern, replacement] of corrections) value = value.replace(pattern, replacement);
    node.data = value;
  });
  $('[cargando="lazy"]').each((_, el) => {
    const e = $(el);
    e.attr('loading', 'lazy').removeAttr('cargando');
  });
  $('.od-consent-preference').text('Preferencias de cookies');
  $('img[alt]').each((_, el) => {
    const e = $(el), value = e.attr('alt');
    if (value) {
      let corrected = value;
      for (const [pattern, replacement] of corrections) corrected = corrected.replace(pattern, replacement);
      e.attr('alt', corrected);
    }
  });
}

function buildEsDictionary(englishFiles, cache) {
  const dict = {};
  const toPlainText = value => load(`<div>${value || ''}</div>`)('div').text();
  for (const file of englishFiles) {
    const $ = load(fs.readFileSync(file, 'utf8'));
    $('[data-i18n]').each((_, el) => {
      const e = $(el), key = e.attr('data-i18n'), original = e.html();
      if (key && original && cache[original] != null) dict[key] = toPlainText(cache[original]);
    });
    $('[data-i18n-html]').each((_, el) => {
      const e = $(el), key = e.attr('data-i18n-html'), original = e.html();
      if (key && original && cache[original] != null) dict[key] = cache[original];
    });
    $('[data-i18n-ph]').each((_, el) => {
      const e = $(el), key = e.attr('data-i18n-ph'), original = e.attr('placeholder');
      if (key && original && cache[original] != null) dict[key] = cache[original];
    });
    $('script:not([src])').each((_, el) => {
      const js = $(el).html() || '';
      const odt = /(?:window\.)?odT\(\s*(['"])((?:\\.|(?!\1)[\s\S])*?)\1\s*,\s*(['"])((?:\\.|(?!\3)[\s\S])*?)\3\s*\)/g;
      let match;
      while ((match = odt.exec(js))) {
        const key = match[2].replace(/\\([\\'"`])/g, '$1');
        const value = match[4].replace(/\\([\\'"`])/g, '$1');
        if (key && cache[value] != null) dict[key] = cache[value];
      }
      const cities = /\{\s*code:\s*'([^']+)'\s*,\s*city:\s*'([^']+)'\s*\}/g;
      while ((match = cities.exec(js))) {
        if (cache[match[2]] != null) dict[`city.${match[1]}`] = toPlainText(cache[match[2]]);
      }
      const perks = /perk:\s*'([^']+)'\s*,\s*perkEn:\s*'([^']+)'/g;
      while ((match = perks.exec(js))) {
        if (cache[match[2]] != null) dict[match[1]] = toPlainText(cache[match[2]]);
      }
    });
  }
  return dict;
}

function saveEsDictionary(dict) {
  const source = 'window.OD_ES_DICT=' + JSON.stringify(dict).replace(/</g, '\\u003c') + ';\n';
  fs.writeFileSync(path.join(ROOT, 'assets', 'i18n-es.js'), source);
}

function applyEsOverrides($, dict) {
  $('[data-i18n]').each((_, el) => {
    const key = $(el).attr('data-i18n');
    if (dict[key] != null) $(el).text(dict[key]);
  });
  $('[data-i18n-html]').each((_, el) => {
    const key = $(el).attr('data-i18n-html');
    if (dict[key] != null) $(el).html(dict[key]);
  });
  $('[data-i18n-ph]').each((_, el) => {
    const key = $(el).attr('data-i18n-ph');
    if (dict[key] != null) $(el).attr('placeholder', dict[key]);
  });
}

function addLanguageSwitcher($, logical, lang, available) {
  const route = pageUrl(logical);
  const languageContainers = $('.rp-langs,.lang-switch,.language-switch');
  if (!languageContainers.length) return;
  languageContainers.each((_, container) => {
    const c = $(container);
    c.find('a,button[data-lang]').each((__, node) => {
      const a = $(node), code = (a.attr('data-lang') || a.text()).trim().toLowerCase();
      if (!['en', 'fr', 'ar', 'es'].includes(code) || !available[code].has(logical)) { a.remove(); return; }
      const target = (code === 'en' ? '' : `/${code}`) + (route === '/' ? '/' : route);
      const className = c.hasClass('rp-langs') ? (code === lang ? 'on' : '') : `lang-btn${code === lang ? ' active' : ''}`;
      const link = `<a class="${className}" data-lang="${code}" href="${target}">${code.toUpperCase()}</a>`;
      if (node.tagName.toLowerCase() === 'button') a.replaceWith(link);
      else a.replaceWith(link);
    });
    if (!c.find('a[data-lang="es"]').length && available.es.has(logical)) {
      const target = '/es' + (route === '/' ? '/' : route);
      const className = c.hasClass('rp-langs') ? (lang === 'es' ? 'on' : '') : `lang-btn${lang === 'es' ? ' active' : ''}`;
      c.append(`<a class="${className}" data-lang="es" href="${target}">ES</a>`);
    }
  });
}

function setAlternates($, logical, lang, available) {
  const route = pageUrl(logical);
  const candidates = ['en', 'fr', 'ar', 'es'];
  const found = new Map();
  for (const code of candidates) {
    if (available[code].has(logical)) found.set(code, ORIGIN + (code === 'en' ? '' : `/${code}`) + (route === '/' ? '/' : route));
  }
  $('link[rel="alternate"][hreflang]').each((_, el) => {
    const h = $(el).attr('hreflang');
    if (found.has(h)) $(el).attr('href', found.get(h));
    else if (h === 'x-default' && available.en.has(logical)) $(el).attr('href', ORIGIN + route);
  });
  for (const [code, href] of found) {
    if (!$(`link[rel="alternate"][hreflang="${code}"]`).length) $('head').append(`<link rel="alternate" hreflang="${code}" href="${href}">`);
  }
  if (!$('link[rel="alternate"][hreflang="x-default"]').length && available.en.has(logical)) $('head').append(`<link rel="alternate" hreflang="x-default" href="${ORIGIN + route}">`);
}

async function main() {
  fs.mkdirSync(path.dirname(CACHE_PATH), { recursive: true });
  let cache = {};
  if (fs.existsSync(CACHE_PATH)) cache = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));

  const englishFiles = allHtmlFiles(ROOT).filter(file => !/^(fr|ar|es)\//.test(relOf(file)) && !path.basename(file).toLowerCase().startsWith('google'));
  const logicalPages = new Set(englishFiles.map(relOf));
  const urls = new Set([...logicalPages].map(pageUrl));
  const locales = { en: new Set(logicalPages), fr: new Set(), ar: new Set(), es: new Set(logicalPages) };
  for (const lang of ['fr', 'ar']) {
    const dir = path.join(ROOT, lang);
    if (!fs.existsSync(dir)) continue;
    for (const file of allHtmlFiles(dir)) {
      const rel = relOf(file).replace(new RegExp(`^${lang}/`), '');
      if (logicalPages.has(rel)) locales[lang].add(rel);
    }
  }

  const fragments = new Set();
  for (const file of englishFiles) {
    const $ = load(fs.readFileSync(file, 'utf8'));
    collectHtmlFragments($).forEach(s => fragments.add(s));
    collectExtraStrings($).forEach(s => fragments.add(s));
  }
  await ensureTranslations([...fragments], cache);
  for (const [source, translated] of Object.entries(cache)) {
    if (typeof translated === 'string' && translated.includes('OasisOferta')) cache[source] = translated.replace(/OasisOferta/g, 'OasisDeal');
  }
  fs.writeFileSync(CACHE_PATH, JSON.stringify(cache, null, 2) + '\n');
  const esDictionary = Object.assign(buildEsDictionary(englishFiles, cache), ES_KEY_OVERRIDES, ES_EDITORIAL_STRINGS);
  saveEsDictionary(esDictionary);

  for (const file of englishFiles) {
    const logical = relOf(file);
    const source = fs.readFileSync(file, 'utf8');
    const $ = load(source);
    applyCachedHtml($, cache);
    applySpanishCopyCorrections($);
    applyEsOverrides($, esDictionary);
    const seo = ES_PAGE_SEO[logical];
    if (seo) {
      $('title').text(seo.title);
      $('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]').attr('content', seo.description);
      $('meta[property="og:title"],meta[name="twitter:title"]').attr('content', seo.title);
    }
    const airportSeo = ES_AIRPORT_SEO[logical];
    if (airportSeo) {
      $('h1').first().text(airportSeo.h1);
      $('title').text(airportSeo.title);
      $('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]').attr('content', airportSeo.description);
      $('meta[property="og:title"],meta[name="twitter:title"]').attr('content', airportSeo.title);
    }
    const destinationMatch = logical.match(/^destinations\/([^/]+)\.html$/);
    if (destinationMatch && destinationMatch[1] !== 'index') {
      const destination = $('h1').first().text().trim();
      const destinationCopy = ES_DESTINATION_COPY[destinationMatch[1]];
      const title = `Guía de viaje de ${destination}: qué ver, cuándo ir y vuelos | OasisDeal`;
      const desc = `Planifica tu viaje a ${destination}: descubre qué ver, cuál es la mejor época para ir y cómo llegar. Compara vuelos y consulta consejos prácticos antes de reservar.`;
      $('title').text(title);
      $('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]').attr('content', desc);
      $('meta[property="og:title"],meta[name="twitter:title"]').attr('content', title);
      if (destinationCopy) {
        $('article .dg-lead').first().text(destinationCopy[0]);
        $('article .dg-todo').first().find('li').each((index, el) => {
          if (destinationCopy[1][index]) $(el).text(destinationCopy[1][index]);
        });
      }
      $('article > h2').eq(0).text('Qué hacer');
      $('article > h2').eq(1).text('Cómo llegar');
      $('article > h2').eq(2).text('Planifica tu viaje');
      $('.rp-facts .rp-card').eq(0).find('h2').text('Mejor época para visitar');
      $('.rp-facts .rp-card').eq(1).find('h2').text('Moneda');
      $('.rp-facts .rp-card').eq(2).find('h2').text('Idioma');
      $('.rp-facts .rp-card').eq(3).find('h2').text('Región');
      $('article > p').eq(1).text('Consulta las tarifas disponibles para tus fechas. Los precios pueden cambiar a diario; compara distintas opciones y confirma el importe final en la web de la aerolínea antes de reservar.');
      const tripCards = $('.rp-cross .rp-card');
      const tripCopy = [
        [`Vuelos a ${destination}`, 'Compara tarifas disponibles para tus fechas.', 'Ver vuelos →'],
        [`Hoteles en ${destination}`, 'Compara alojamientos y precios para tu estancia.', 'Comparar hoteles →'],
        ['Traslados desde el aeropuerto', 'Consulta opciones para llegar a la ciudad o a tu alojamiento.', 'Buscar traslados →'],
        [`eSIM para ${destination}`, 'Compara planes de datos para conectarte durante el viaje.', 'Ver planes eSIM →'],
        ['Derechos del pasajero', 'Infórmate sobre tus opciones si tu vuelo se retrasa o se cancela.', 'Conoce tus derechos →']
      ];
      tripCards.each((index, el) => {
        if (!tripCopy[index]) return;
        const card = $(el);
        card.find('h2').text(tripCopy[index][0]);
        card.find('p').text(tripCopy[index][1]);
        card.find('.btn').text(tripCopy[index][2]);
      });
      $('.dg-sec > h2').text('Otros destinos que te pueden interesar');
      $('.dg-card .dg-badge').text('Destino destacado');
      $('.rp-faq > h2').text('Preguntas frecuentes');
      const season = $('.rp-facts .rp-card').eq(0).find('p').text().trim();
      const destinationFaq = [
        { q: `¿Cuál es la mejor época para visitar ${destination}?`, a: `La época recomendada suele ser ${season}. El tiempo puede variar; consulta las previsiones para las fechas de tu viaje.` },
        { q: `¿Cuánto cuesta un vuelo a ${destination}?`, a: 'Las tarifas dependen de la ciudad de salida, las fechas y la disponibilidad. Consulta el precio inicial que aparece arriba y confirma el importe final con la aerolínea.' },
        { q: `¿Necesito visado para viajar a ${destination}?`, a: 'Los requisitos dependen de tu nacionalidad y pueden cambiar. Antes de reservar, confirma las condiciones vigentes para tu pasaporte con la embajada o el consulado oficial.' }
      ];
      $('.rp-faq details').each((index, el) => {
        if (!destinationFaq[index]) return;
        $(el).find('summary').text(destinationFaq[index].q);
        $(el).find('p').text(destinationFaq[index].a);
      });
      $('.rp-note').text('Las tarifas mostradas son orientativas y pueden cambiar. Confirma el precio final con la aerolínea. Los requisitos de entrada también pueden cambiar: consulta siempre fuentes oficiales.');
      $('script[type="application/ld+json"]').each((_, el) => {
        try {
          const json = JSON.parse($(el).html());
          if (json['@type'] !== 'FAQPage' || !Array.isArray(json.mainEntity)) return;
          json.mainEntity.forEach((item, index) => {
            if (!destinationFaq[index]) return;
            item.name = destinationFaq[index].q;
            item.acceptedAnswer = item.acceptedAnswer || { '@type': 'Answer' };
            item.acceptedAnswer.text = destinationFaq[index].a;
          });
          $(el).html(JSON.stringify(json));
        } catch (_) {}
      });
    }
    const blogMatch = logical.match(/^blog\/([^/]+)\.html$/);
    const blogMeta = blogMatch && ES_BLOG_SEO[blogMatch[1]];
    if (blogMeta) {
      const [title, description] = blogMeta;
      $('h1').first().text(title);
      $('title').text(title + ' | OasisDeal');
      $('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]').attr('content', description);
      $('meta[property="og:title"],meta[name="twitter:title"]').attr('content', title + ' | OasisDeal');
    }
    if (logical === 'blog/index.html') {
      $('.blog-card').each((_, card) => {
        const a = $(card), href = a.attr('href') || '';
        const match = href.match(/^\/blog\/([^/?#]+)/);
        const meta = match && ES_BLOG_SEO[match[1]];
        if (meta) { a.find('h2').text(meta[0]); a.find('p').text(meta[1]); }
      });
    }
    if (/^flights\/[^/]+\.html$/.test(logical) && !/\/index\.html$/.test(logical)) {
      const sourceH1 = load(source)('h1').first().text().trim();
      const routeMatch = sourceH1.match(/^Cheap flights\s+(.+?)\s*→\s*(.+)$/i);
      if (routeMatch) {
        const cityNames = {
          tangier: 'Tánger', marrakesh: 'Marrakech', london: 'Londres', brussels: 'Bruselas',
          malaga: 'Málaga', marseille: 'Marsella', milan: 'Milán', amsterdam: 'Ámsterdam',
          istanbul: 'Estambul', dubai: 'Dubái', dusseldorf: 'Düsseldorf', frankfurt: 'Fráncfort',
          lyon: 'Lyon', tunis: 'Túnez', jeddah: 'Yeda', paris: 'París',
          fes: 'Fez', oujda: 'Oujda', nador: 'Nador', agadir: 'Agadir',
          casablanca: 'Casablanca', rabat: 'Rabat', dakhla: 'Dajla',
          laayoune: 'El Aaiún', errachidia: 'Errachidia', barcelona: 'Barcelona',
          madrid: 'Madrid', rome: 'Roma', zurich: 'Zúrich', tokyo: 'Tokio',
          newyork: 'Nueva York'
        };
        const city = name => cityNames[name.trim().toLowerCase()] || name.trim();
        const from = city(routeMatch[1]), to = city(routeMatch[2]);
        const title = `Vuelos baratos de ${from} a ${to} | OasisDeal`;
        const description = `Compara vuelos de ${from} a ${to}. Consulta las tarifas disponibles para tus fechas, revisa las condiciones y confirma el precio final antes de reservar.`;
        const heading = `Vuelos de ${from} a ${to}`;
        const faq = [
          {
            q: `¿Cuánto cuesta volar de ${from} a ${to}?`,
            a: 'El precio más bajo disponible aparece arriba. Las tarifas dependen de las fechas, la disponibilidad y las condiciones del billete; confirma el precio final en la web de la aerolínea.'
          },
          {
            q: `¿Qué aerolíneas vuelan de ${from} a ${to}?`,
            a: 'Consulta la lista de aerolíneas que operan esta ruta al principio de la página. La disponibilidad puede variar según la fecha.'
          },
          {
            q: '¿Cuándo conviene reservar?',
            a: 'Compara varias fechas y revisa las condiciones de cada tarifa. Los precios y la disponibilidad cambian, así que confirma el importe final antes de pagar.'
          }
        ];
        $('h1').first().text(heading);
        $('title').text(title);
        $('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]').attr('content', description);
        $('meta[property="og:title"],meta[name="twitter:title"]').attr('content', title);
        $('.rp-price .pre').text('desde');
        $('.rp-price small').html('Precio más bajo encontrado · <span id="ld"></span>');
        $('.rp-hero .btn-primary').text('Buscar esta ruta →');
        $('.rp-facts .rp-card h2').text('Aerolíneas que operan esta ruta');
        const routeCards = $('main .rp-card');
        routeCards.eq(1).find('h2').text('Precios y fechas');
        routeCards.eq(1).find('p').text(`Las tarifas entre ${from} y ${to} varían según las fechas, la disponibilidad y las condiciones del billete. Compara distintas fechas y comprueba el precio final antes de reservar.`);
        $('.rp-cross .rp-card h2').text(`Hoteles en ${to}`);
        $('.rp-cross .rp-card .btn').text('Comparar hoteles →');
        $('.rp-faq > h2').text('Preguntas frecuentes');
        $('.rp-faq details').each((index, el) => {
          if (!faq[index]) return;
          $(el).find('summary').text(faq[index].q);
          $(el).find('p').text(faq[index].a);
        });
        $('.rp-note').text('Tarifas orientativas de nuestros socios. La aerolínea confirma el precio final; OasisDeal puede recibir una comisión sin coste adicional para ti.');
        $('script[type="application/ld+json"]').each((_, el) => {
          try {
            const json = JSON.parse($(el).html());
            if (json['@type'] !== 'FAQPage' || !Array.isArray(json.mainEntity)) return;
            json.mainEntity.forEach((item, index) => {
              if (!faq[index]) return;
              item.name = faq[index].q;
              item.acceptedAnswer = item.acceptedAnswer || { '@type': 'Answer' };
              item.acceptedAnswer.text = faq[index].a;
            });
            $(el).html(JSON.stringify(json));
          } catch (_) {}
        });
      }
    }
    $('script:not([src])').each((_, el) => {
      const text = $(el).html() || '';
      const months = [
        `['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']`,
        `["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]`
      ];
      const spanishMonths = [
        `['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic']`,
        `["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"]`
      ];
      let translated = text;
      months.forEach((value, index) => { translated = translated.replaceAll(value, spanishMonths[index]); });
      $(el).html(translated);
    });
    if (/^flights\//.test(logical)) {
      $('title').each((_, el) => $(el).text($(el).text().replace(/^Vuelos baratos (?!de )/, 'Vuelos baratos de ')));
      $('h1').each((_, el) => $(el).text($(el).text().replace(/^Vuelos baratos (?!de )/, 'Vuelos baratos de ')));
    }
    const canonicalPath = pageUrl(logical);
    const canonical = ORIGIN + '/es' + (canonicalPath === '/' ? '/' : canonicalPath);
    $('html').attr({ lang: 'es', dir: 'ltr' });
    $('link[rel="canonical"]').attr('href', canonical);
    if (!$('link[rel="canonical"]').length) $('head').append(`<link rel="canonical" href="${canonical}">`);
    $('meta[property="og:url"]').attr('content', canonical);
    $('meta[property="og:locale"]').attr('content', 'es_ES');
    if (!$('meta[property="og:locale"]').length) $('head').append('<meta property="og:locale" content="es_ES">');
    $('meta[name="twitter:site"],meta[name="twitter:creator"]').each((_, el) => {});
    $('script[type="application/ld+json"]').each((_, el) => {
      try {
        const data = JSON.parse($(el).html());
        const visit = (value, key) => {
          if (typeof value === 'string') {
            if (key === 'inLanguage') return 'es';
            if (key === 'url' || key === 'item' || key === '@id' || key === 'mainEntityOfPage') return rewriteUrl(value, urls, 'es');
            if (['name', 'headline', 'description', 'text', 'alternateName'].includes(key)) return cache[value] || value;
            return value;
          }
          if (Array.isArray(value)) return value.map(v => visit(v, key));
          if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, visit(v, k)]));
          return value;
        };
        const localized = visit(data, '');
        if (blogMeta && localized && localized['@type'] === 'BlogPosting') {
          localized.headline = blogMeta[0];
          localized.description = blogMeta[1];
          localized.inLanguage = 'es';
        }
        $(el).text(JSON.stringify(localized));
      } catch (_) {}
    });
    $('a[href]').each((_, el) => {
      const e = $(el);
      if (e.closest('.rp-langs,.lang-switch,.language-switch').length) return;
      const href = e.attr('href');
      if (!href || !href.startsWith('/')) return;
      const rawPath = href.split(/[?#]/, 1)[0];
      const logicalRoute = cleanRoute(rawPath);
      if (!urls.has(logicalRoute)) return;
      const suffix = href.slice(rawPath.length);
      e.attr('href', '/es' + (logicalRoute === '/' ? '/' : logicalRoute) + suffix);
    });
    addLanguageSwitcher($, logical, 'es', locales);
    setAlternates($, logical, 'es', locales);
    const i18nScript = $('script[src="/assets/i18n.js"]');
    if (i18nScript.length && !$('script[src="/assets/i18n-es.js"]').length) {
      i18nScript.first().before('<script src="/assets/i18n-es.js" defer></script>');
    }
    $('.trustpilot-widget[data-locale]').attr('data-locale', 'es-ES');
    const output = path.join(ROOT, 'es', logical);
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.writeFileSync(output, $.html());
  }

  // Add reciprocal Spanish hreflang targets and the ES entry to each existing language page.
  const existingLanguageFiles = [];
  for (const lang of ['en', 'fr', 'ar']) {
    if (lang === 'en') existingLanguageFiles.push(...englishFiles);
    else if (fs.existsSync(path.join(ROOT, lang))) existingLanguageFiles.push(...allHtmlFiles(path.join(ROOT, lang)));
  }
  for (const file of existingLanguageFiles) {
    const rel = relOf(file), logical = logicalRel(rel), lang = langForRel(rel);
    if (!locales[lang].has(logical) || !locales.es.has(logical)) continue;
    const $ = load(fs.readFileSync(file, 'utf8'));
    setAlternates($, logical, lang, locales);
    addLanguageSwitcher($, logical, lang, locales);
    fs.writeFileSync(file, $.html());
  }

  let sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  for (const logical of logicalPages) {
    const htmlFile = path.join(ROOT, 'es', logical);
    if (!fs.existsSync(htmlFile)) continue;
    const $ = load(fs.readFileSync(htmlFile, 'utf8'));
    if (/\bnoindex\b/i.test($('meta[name="robots"]').attr('content') || '')) continue;
    const route = pageUrl(logical);
    const url = ORIGIN + '/es' + (route === '/' ? '/' : route);
    if (!sitemap.includes(`<loc>${url}</loc>`)) sitemap = sitemap.replace('</urlset>', `  <url><loc>${url}</loc></url>\n</urlset>`);
  }
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemap);
  console.log(`Spanish pages generated: ${logicalPages.size}; locale alternatives and sitemap updated.`);
}

main().catch(error => { console.error('Spanish build failed:', error.message); process.exitCode = 1; });
