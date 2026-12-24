// Rutas centralizadas: se usan en el nav (Header), en el Footer y en App.jsx.
//
// La estructura se redujo de 10 páginas a 8. Lo que cambió y por qué:
//   - /equipo y /sobre-nosotros contaban lo mismo -> se fusionaron en /el-equipo
//   - /contacto se disolvió: el formulario vive en /sumate y en /sponsors, y
//     los datos de contacto en el footer
//   - /motorsport se renombró a /la-academia (el nombre viejo no decía nada)
//   - /el-auto es nueva
// Stand slideshow: kept out of ROUTES on purpose so it is never prerendered, indexed or in the sitemap.
export const STAND_PATH = '/stand';

export const ROUTES = {
  home: '/',
  news: '/novedades',
  team: '/el-equipo',
  car: '/el-auto',
  campusCircuit: '/circuito',
  academy: '/la-academia',
  aboutFormulaStudent: '/formula-sae',
  joinUs: '/sumate',
  sponsors: '/sponsors',
  legal: '/aviso-legal',
  privacy: '/privacidad',
};

// URLs viejas que ya se compartieron o que puede tener indexadas Google.
// App.jsx las redirige a su destino nuevo para no romper ningún link.
export const LEGACY_REDIRECTS = {
  '/sobre-nosotros': ROUTES.team,
  '/equipo': ROUTES.team,
  '/motorsport': ROUTES.academy,
  '/contacto': ROUTES.joinUs,
  '/formula-student': ROUTES.aboutFormulaStudent,
};

export const CONTACT_EMAIL = 'motorsports@frba.utn.edu.ar';
export const CONTACT_HREF = `mailto:${CONTACT_EMAIL}`;

const COMMERCIAL_SUBJECT = 'Alianza con UTN BA Motorsport';

export function buildCommercialContactHref({ company = '[empresa]' } = {}) {
  const body = `Hola, les escribo de ${company}. ¿Me pasan un WhatsApp para conversar?`;
  return `${CONTACT_HREF}?subject=${encodeURIComponent(COMMERCIAL_SUBJECT)}&body=${encodeURIComponent(body)}`;
}

export const COMMERCIAL_CONTACT_HREF = 'https://calendar.app.google/EvFwD6ZegqKr2mem8';

// Aportes (transferencia / Mercado Pago): vive en la app, no en este repo.
// Si la ruta definitiva cambia, solo hay que actualizar esta constante.
export const DONATE_HREF = 'https://app.utnbamotorsport.com.ar/aportar';
