import type { Language } from '../i18n/config';

/*
 * The 8 services, in the order of the landing list and the "SERVICIOS / 0N" numbering.
 * Texts live in the locales (servicesSection.items[n] and servicePages[n]); this table holds what is not text.
 */
type Service = {
  slugs: Record<Language, string>;
  /** Example cases shown in "Proyectos relacionados". */
  related: [string, string];
};

export const SERVICES: ReadonlyArray<Service> = [
  { slugs: { es: 'estrategia-digital', en: 'digital-strategy' }, related: ['tostadora-andina', 'atlas'] },
  { slugs: { es: 'diseno-web', en: 'web-design' }, related: ['tostadora-andina', 'atlas'] },
  { slugs: { es: 'ux-ui', en: 'ux-ui' }, related: ['ruta', 'atlas'] },
  { slugs: { es: 'desarrollo-web', en: 'web-development' }, related: ['tostadora-andina', 'atlas'] },
  { slugs: { es: 'apps-y-plataformas', en: 'apps-and-platforms' }, related: ['ruta', 'atlas'] },
  { slugs: { es: 'comercio-electronico', en: 'e-commerce' }, related: ['tostadora-andina', 'atlas'] },
  { slugs: { es: 'integraciones', en: 'integrations' }, related: ['tostadora-andina', 'atlas'] },
  {
    slugs: { es: 'mantenimiento-y-evolucion', en: 'maintenance-and-evolution' },
    related: ['tostadora-andina', 'atlas'],
  },
];

/** Index of the service with this slug in `language`, or -1. */
export const getServiceIndex = (slug: string | undefined, language: Language) =>
  SERVICES.findIndex(service => service.slugs[language] === slug);

/*
 * Frequent combinations ("Combinaciones frecuentes", Servicios page). Texts live in servicesPage.combos[n];
 * `slugs` go in the Contact URL (?paquete=… / ?package=…) to preselect the package in the form.
 */
type Combo = {
  slugs: Record<Language, string>;
  /** Indexes into SERVICES. */
  services: ReadonlyArray<number>;
};

export const COMBOS: ReadonlyArray<Combo> = [
  { slugs: { es: 'lanzar-marca', en: 'launch-brand' }, services: [0, 1, 3] },
  { slugs: { es: 'vender-en-linea', en: 'sell-online' }, services: [2, 5, 6] },
  { slugs: { es: 'evolucionar-producto', en: 'evolve-product' }, services: [2, 3, 7] },
];

/** Query parameter that carries the package to Contact. */
export const PACKAGE_PARAM: Record<Language, string> = { es: 'paquete', en: 'package' };

/** Index of the combination with this slug in any language (the visitor may switch language), or -1. */
export const getComboIndex = (slug: string | null) =>
  slug ? COMBOS.findIndex(combo => Object.values(combo.slugs).includes(slug)) : -1;
