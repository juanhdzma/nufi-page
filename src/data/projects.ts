import { repoUrl } from './constants';

export interface ApiExample {
  method: string;
  path: string;
  request?: string;
  response: string;
}

export interface LiveLink {
  url: string;
  kind: 'site' | 'mock';
  label: string;
}

export type ProjectVisual =
  | { kind: 'screenshots'; desktop: string; mobile: string }
  | ({ kind: 'api' } & ApiExample);

export interface Project {
  name: string;
  tagline: string;
  url: string;
  live?: LiveLink;
  language: string;
  topics: string[];
  features: string[];
  visual: ProjectVisual;
  reverse: boolean;
}

const PLACEHOLDER_URL = 'https://example.com';

const liveLabels = { site: 'Ir a la página →', mock: 'Ir al mock →' } as const;

const live = (kind: LiveLink['kind'], url = PLACEHOLDER_URL): LiveLink => ({
  url,
  kind,
  label: liveLabels[kind],
});

const screenshots = (name: string): ProjectVisual => ({
  kind: 'screenshots',
  desktop: `/assets/screenshots/${name}/desktop.png`,
  mobile: `/assets/screenshots/${name}/mobile.png`,
});

type ProjectInput = Omit<Project, 'url' | 'reverse'>;

const projectInputs: ProjectInput[] = [
  {
    name: 'publi',
    live: live('site'),
    tagline:
      'Mis resúmenes de los libros que leo, mis ensayos y mis opiniones sueltas — todo escrito por mí, publicado con un .md y un push.',
    language: 'Astro',
    topics: ['blog', 'docker', 'self-hosted', 'static-site'],
    features: [
      'Resúmenes con mi propia opinión de cada libro, no un abstract genérico',
      'Ensayos y citas sueltas que voy escribiendo, organizados por categoría',
      'Sin CMS ni base de datos: el contenido vive versionado en git como markdown',
    ],
    visual: screenshots('publi'),
  },
  {
    name: 'moni',
    live: live('mock'),
    tagline:
      'Tracker de finanzas personales self-hosted — transacciones, deudas, inversiones y activos en un solo dashboard.',
    language: 'JavaScript',
    topics: ['docker', 'self-hosted', 'personal-finance', 'expense-tracker'],
    features: [
      'Dashboard con patrimonio neto, totales por categoría y próximas operaciones proyectadas',
      'Deudas (créditos y tarjetas) con cuotas, intereses y liquidación',
      'Inversiones fixed-rate y variables con tracking de rendimiento',
    ],
    visual: screenshots('moni'),
  },
  {
    name: 'stocki',
    live: live('mock'),
    tagline:
      'Watchlist de research bursátil — fundamentales, insider trades y un score compuesto por ticker.',
    language: 'Python',
    topics: ['docker', 'self-hosted', 'investing', 'stock-market'],
    features: [
      'Score compuesto por Growth/Quality/Insiders/Valuation con señal de buy-target',
      'Datos de Yahoo Finance y OpenInsider, refrescables por ticker',
      'Vista de detalle por ticker: price target, revenue/net income, ratios clave',
    ],
    visual: screenshots('stocki'),
  },
  {
    name: 'fondi',
    live: live('mock'),
    tagline:
      'Dashboard para un fondo de inversión mutuo entre varios participantes — shares, valor y retornos en USD/COP.',
    language: 'JavaScript',
    topics: ['docker', 'self-hosted', 'dashboard', 'mutual-fund'],
    features: [
      'Modelo de "shares": cada aporte/retiro compra participaciones al precio del momento',
      'Ganancia acumulada del fondo y de cada participante, en USD y COP',
      'Panel admin con registro de movimientos y export/import a .xlsx',
    ],
    visual: screenshots('fondi'),
  },
  {
    name: 'automati',
    tagline:
      'Hub de automatización personal — un API sobre Home Assistant para toggles, timers y datos de widgets iOS.',
    language: 'Python',
    topics: ['docker', 'home-automation', 'self-hosted', 'ios-widgets'],
    features: [
      'Reemplaza una carpeta de scripts sueltos por un único API con schema fijo',
      'Timers de apagado idempotentes: sin estado que romper si el device ya se apagó a mano',
      'Sin frontend — solo API, consumida por un widget de iOS y Home Assistant',
    ],
    visual: {
      kind: 'api',
      method: 'POST',
      path: '/smart-home/timer',
      request: '{ "item": "fan", "seconds": 7200 }',
      response:
        '{ "item": "fan", "label": "Ventilador", "entity_id": "switch.ventilador",\n  "previous_state": "off", "state": "on", "off_at": "2026-08-25T22:15:00Z" }',
    },
  },
];

export const projects: Project[] = projectInputs.map((project, index) => ({
  ...project,
  url: repoUrl(project.name),
  reverse: index % 2 === 1,
}));
