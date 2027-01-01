// SEO compartido: Organization sitewide + BreadcrumbList auto por URL.
// Usado desde BaseLayout para que TODAS las paginas indexables emitan
// Organization y BreadcrumbList sin duplicar JSON-LD en cada pagina.
// Trazabilidad: Calendario Sprint 1, S1-C3 (schema base).

export const BASE_URL = 'https://www.gmvsolutions.es';

// Organization unica del sitio (anclada por @id para que el resto de
// nodos schema puedan referenciarla). Antes vivia solo en index.astro.
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${BASE_URL}/#organization`,
  name: 'GMV Solutions',
  alternateName: 'REELEVO',
  url: BASE_URL,
  // PNG cuadrado de 1000 px: Google no siempre acepta SVG como logo de la organizacion.
  logo: {
    '@type': 'ImageObject',
    url: `${BASE_URL}/screenshots/reelevo-brand-logo.png`,
    width: 1000,
    height: 1000,
  },
  // La marca es REELEVO; GMV Solutions es la empresa. Ayuda a que Google no la
  // confunda con "relevo" en las busquedas de marca.
  brand: {
    '@type': 'Brand',
    name: 'REELEVO',
    logo: `${BASE_URL}/screenshots/reelevo-brand-logo.png`,
  },
  description:
    'REELEVO es el software de instrucciones de trabajo digitales para pymes industriales españolas: procedimientos paso a paso en el puesto, con QR, foto y vídeo, ejecución registrada, continuidad ante bajas y trazabilidad, sin la complejidad de un MES.',
  email: 'hola@gmvsolutions.es',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Rua Marola',
    addressLocality: 'A Coruña',
    postalCode: '15002',
    addressCountry: 'ES',
  },
  foundingDate: '2025',
  areaServed: 'ES',
  knowsAbout: [
    'Software de instrucciones de trabajo digitales',
    'Instrucciones de trabajo digitales',
    'Instrucciones de trabajo',
    'Gestión documental industrial',
    'Software SOP industrial',
    'Procedimientos operativos estándar',
    'Continuidad operativa en planta',
    'Visibilidad operativa industrial',
    'Reducción de dependencia operativa',
    'Aprendizaje operativo en planta',
    'Onboarding de operarios',
    'Cobertura de bajas en producción',
    'Personal ETT en fábrica',
    'Pymes industriales españolas',
  ],
  sameAs: [
    'https://www.linkedin.com/company/reelevo',
    'https://www.metalindustria.com/empresas/reelevo',
  ],
  founder: {
    '@type': 'Person',
    name: 'Gonzalo Moldes',
    jobTitle: 'Fundador',
    url: 'https://www.linkedin.com/in/gonzalomoldes/',
    sameAs: ['https://www.linkedin.com/in/gonzalomoldes/'],
  },
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'hola@gmvsolutions.es',
    contactType: 'sales',
    areaServed: 'ES',
    availableLanguage: 'es',
  },
};

// SoftwareApplication unico de REELEVO. Anclado por @id para que TODAS las
// paginas de funcionalidad referencien el MISMO producto (no 14 softwares
// distintos) y sean elegibles para rich result (incluyen offers). El nodo
// rico y completo (featureList, potentialAction, oferta detallada) vive en la
// home (index.astro); aqui basta una referencia consistente con el rango de
// precio. Trazabilidad: Roadmap IA 2026-06, criterio "Rich Results válido".
export function softwareApplicationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${BASE_URL}/#software`,
    name: 'REELEVO',
    description: 'Software de instrucciones de trabajo digitales para pymes industriales.',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Software de instrucciones de trabajo digitales',
    operatingSystem: 'Web, Android, iOS',
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'EUR',
      lowPrice: '49',
      highPrice: '129',
      offerCount: '2',
      url: `${BASE_URL}/precios/`,
    },
  };
}

export interface FaqItem {
  /** Pregunta, tal cual se muestra. */
  q: string;
  /** Respuesta en texto plano, autocontenida (40-60 palabras es lo que mejor se extrae). */
  a: string;
}

/**
 * Construye el FAQPage a partir de la MISMA lista que renderiza <FaqSection>.
 * Que las dos salgan de una unica fuente es deliberado: un FAQPage cuyo texto no
 * coincide con lo visible en la pagina incumple las directrices de Google y puede
 * costar la elegibilidad para resultados enriquecidos.
 */
export function faqPageSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

// Etiquetas legibles por segmento de URL. Si un slug no esta aqui se
// humaniza automaticamente (guiones -> espacios + mayuscula inicial).
const SEGMENT_LABELS: Record<string, string> = {
  'como-funciona': 'Cómo funciona',
  precios: 'Precios',
  // La miga, el enlace del header y el del footer dicen lo mismo a proposito:
  // el <title> conserva "Por que usar REELEVO" para busqueda, pero en pantalla
  // la pagina se llama igual en todas partes.
  'por-que-usar-reelevo': 'Qué resuelve',
  'sobre-nosotros': 'Sobre nosotros',
  'video-demo': 'Vídeo demo',
  recursos: 'Recursos',
  faqs: 'FAQs',
  'onboarding-software-pymes': 'Onboarding software para pymes',
  'documentacion-procesos': 'Instrucciones de trabajo',
  'plan-de-relevo': 'Plan de relevo',
  'gestion-competencias': 'Gestión de competencias',
  'calidad-y-conformidad': 'Calidad y conformidad',
  'cobertura-turnos': 'Cobertura de turnos',
  'control-produccion': 'Control de producción',
  oee: 'OEE y análisis Lean',
  seguridad: 'Seguridad y RGPD',
  mantenimiento: 'Mantenimiento',
  kaizen: 'Kaizen',
  workflows: 'Workflows',
  'portal-operario': 'Portal del operario',
  'firma-digital': 'Firma digital',
  'modo-offline': 'Modo offline',
  'api-integraciones': 'API e integraciones',
  'integracion-m365': 'Integración Microsoft 365',
  'obras-trazabilidad': 'Obras y trazabilidad',
  'vs-alternativas': 'Alternativas',
  'vs-dozuki': 'REELEVO vs Dozuki',
  'vs-gembadocs': 'REELEVO vs GembaDocs',
  'vs-knowby': 'REELEVO vs Knowby',
  'vs-poka': 'REELEVO vs Poka',
  'para-quien': 'Para quién',
  'gerente-propietario': 'Gerente / Propietario',
  'jefe-de-produccion': 'Jefe de producción',
  'responsable-rrhh': 'Responsable de RRHH',
  'responsable-calidad': 'Responsable de calidad',
  'casos-de-uso': 'Casos de uso',
  'cobertura-bajas': 'Cobertura de bajas',
  'onboarding-operarios': 'Onboarding de operarios',
  'personal-ett': 'Personal ETT',
  'transferencia-conocimiento': 'Transferencia de conocimiento',
  sectores: 'Sectores',
  alimentacion: 'Alimentación',
  'mecanizado-cnc': 'Mecanizado CNC',
  blog: 'Blog',
  'coste-absentismo-pymes-industriales': 'Coste del absentismo en pymes industriales',
  'crisis-perdida-conocimiento-planta-industrial':
    'Crisis por pérdida de conocimiento en planta',
  'documentar-conocimiento-operarios-expertos':
    'Documentar el conocimiento de operarios expertos',
  'gestion-competencias-industria': 'Gestión de competencias en la industria',
  'onboarding-vs-tradicional': 'Onboarding software vs tradicional',
  'que-es-un-sop-industrial': 'Qué es un SOP industrial',
  'trazabilidad-de-un-producto': 'Cómo saber la trazabilidad de un producto',
  'lean-manufacturing': 'Lean Manufacturing: qué es y cómo aplicarlo',
  'digitalizar-produccion-pyme-industrial': 'Cómo digitalizar la producción en una pyme industrial',
  'onboarding-digital-errores-manuales': 'Onboarding digital y reducción de errores manuales',
  'conocimiento-tacito-taller-industrial': 'Conocimiento tácito en el taller industrial',
  'documentar-procesos-mecanizado-cnc': 'Documentar procesos de mecanizado CNC',
  'instrucciones-de-trabajo-vs-sop': 'Instrucciones de trabajo vs SOP',
  'plan-contingencia-bajas-produccion': 'Plan de contingencia para bajas en producción',
  'plantilla-sop-produccion': 'Plantilla de SOP de producción',
  'plantilla-instruccion-de-trabajo': 'Plantilla de instrucción de trabajo',
  'plantilla-gestion-documental-prl': 'Plantilla de gestión documental de PRL',
  'matriz-de-polivalencia': 'Matriz de polivalencia',
  'reducir-onboarding-operarios-cinco-a-un-dia': 'Reducir la curva de onboarding de 5 días a 1',
  'software-sop-para-fabricas-comparativa': 'Software SOP para fábricas: comparativa',
  'sop-mantenimiento-preventivo-guia-plantilla': 'SOP de mantenimiento preventivo: guía y plantilla',
  legal: 'Legal',
  'aviso-legal': 'Aviso legal',
  cookies: 'Política de cookies',
  privacidad: 'Política de privacidad',
};

// Secciones que agrupan paginas pero NO tienen pagina propia (no existe
// /para-quien/ como URL). Se muestran como texto en el breadcrumb, sin enlace,
// para no generar items que apunten a un 404.
const NON_NAVIGABLE_SECTIONS = new Set(['para-quien', 'casos-de-uso', 'sectores', 'legal']);

function humanize(slug: string): string {
  const text = slug.replace(/-/g, ' ');
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function labelFor(segment: string): string {
  return SEGMENT_LABELS[segment] ?? humanize(segment);
}

export interface BreadcrumbItem {
  name: string;
  /** URL absoluta; ausente en la home, en el item actual y en secciones no navegables. */
  url?: string;
}

/**
 * Devuelve los items del breadcrumb para una ruta (incluye "Inicio").
 * El ultimo item (pagina actual) se devuelve sin url.
 * Devuelve null en la home (un breadcrumb de un solo item no aporta).
 * Reutilizado por el JSON-LD (buildBreadcrumb) y por el componente visible (Breadcrumbs.astro).
 */
/** Sustituye la primera seccion de la ruta en la miga (p. ej. las plantillas que viven en /blog/ pero se listan en Recursos). */
export interface SeccionMiga {
  nombre: string;
  ruta: string;
}

export function breadcrumbItems(pathname: string, baseURL = BASE_URL, seccion?: SeccionMiga): BreadcrumbItem[] | null {
  const clean = pathname.replace(/\/+$/, '');
  if (clean === '') return null; // home

  const segments = clean.split('/').filter(Boolean);

  const items: BreadcrumbItem[] = [{ name: 'Inicio', url: `${baseURL}/` }];

  let acc = '';
  segments.forEach((segment, index) => {
    acc += `/${segment}`;
    const isLast = index === segments.length - 1;
    const navigable = !isLast && !NON_NAVIGABLE_SECTIONS.has(segment);
    if (index === 0 && seccion && !isLast) {
      items.push({ name: seccion.nombre, url: `${baseURL}${seccion.ruta}` });
      return;
    }
    items.push({
      name: labelFor(segment),
      url: navigable ? `${baseURL}${acc}/` : undefined,
    });
  });

  return items;
}

/**
 * Construye el JSON-LD BreadcrumbList para una ruta.
 * Devuelve null en la home.
 */
export function buildBreadcrumb(pathname: string, baseURL = BASE_URL, seccion?: SeccionMiga) {
  const todos = breadcrumbItems(pathname, baseURL, seccion);
  if (!todos) return null;
  // Google exige `item` en todos los elementos menos el ultimo. Las secciones sin
  // pagina propia (para-quien, casos-de-uso, sectores, legal) no tienen URL: se
  // muestran como texto en la miga visible, pero se dejan fuera del JSON-LD.
  // Antes se emitian sin `item` y Search Console las marcaba como problema critico.
  const items = todos.filter((item, index) => item.url || index === todos.length - 1);

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      // El JSON-LD referencia siempre la URL canonica; para el item actual usamos su propia URL.
      ...(item.url
        ? { item: item.url }
        : index === items.length - 1
          ? { item: `${baseURL}${pathname.endsWith('/') ? pathname : pathname + '/'}` }
          : {}),
    })),
  };
}
