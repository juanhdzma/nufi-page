export interface Project {
  name: string;
  tagline: string;
  url: string;
  liveUrl?: string;
  liveMock?: boolean;
  language: string;
  topics: string[];
  features: string[];
  screenshots?: { desktop: string; mobile: string };
  api?: { method: string; path: string; request?: string; response: string };
}

export const projects: Project[] = [
  {
    name: 'publi',
    liveUrl: 'https://example.com',
    liveMock: false,
    tagline:
      'Mis resúmenes de los libros que leo, mis ensayos y mis opiniones sueltas — todo escrito por mí, publicado con un .md y un push.',
    url: 'https://github.com/juanhdzma/publi',
    language: 'Astro',
    topics: ['blog', 'docker', 'self-hosted', 'static-site'],
    features: [
      'Resúmenes con mi propia opinión de cada libro, no un abstract genérico',
      'Ensayos y citas sueltas que voy escribiendo, organizados por categoría',
      'Sin CMS ni base de datos: el contenido vive versionado en git como markdown',
    ],
    screenshots: {
      desktop: '/assets/screenshots/publi/desktop.png',
      mobile: '/assets/screenshots/publi/mobile.png',
    },
  },
  {
    name: 'moni',
    liveUrl: 'https://example.com',
    liveMock: true,
    tagline:
      'Tracker de finanzas personales self-hosted — transacciones, deudas, inversiones y activos en un solo dashboard.',
    url: 'https://github.com/juanhdzma/moni',
    language: 'JavaScript',
    topics: ['docker', 'self-hosted', 'personal-finance', 'expense-tracker'],
    features: [
      'Dashboard con patrimonio neto, totales por categoría y próximas operaciones proyectadas',
      'Deudas (créditos y tarjetas) con cuotas, intereses y liquidación',
      'Inversiones fixed-rate y variables con tracking de rendimiento',
    ],
    screenshots: {
      desktop: '/assets/screenshots/moni/desktop.png',
      mobile: '/assets/screenshots/moni/mobile.png',
    },
  },
  {
    name: 'stocki',
    liveUrl: 'https://example.com',
    liveMock: true,
    tagline:
      'Watchlist de research bursátil — fundamentales, insider trades y un score compuesto por ticker.',
    url: 'https://github.com/juanhdzma/stocki',
    language: 'Python',
    topics: ['docker', 'self-hosted', 'investing', 'stock-market'],
    features: [
      'Score compuesto por Growth/Quality/Insiders/Valuation con señal de buy-target',
      'Datos de Yahoo Finance y OpenInsider, refrescables por ticker',
      'Vista de detalle por ticker: price target, revenue/net income, ratios clave',
    ],
    screenshots: {
      desktop: '/assets/screenshots/stocki/desktop.png',
      mobile: '/assets/screenshots/stocki/mobile.png',
    },
  },
  {
    name: 'fondi',
    liveUrl: 'https://example.com',
    liveMock: true,
    tagline:
      'Dashboard para un fondo de inversión mutuo entre varios participantes — shares, valor y retornos en USD/COP.',
    url: 'https://github.com/juanhdzma/fondi',
    language: 'JavaScript',
    topics: ['docker', 'self-hosted', 'dashboard', 'mutual-fund'],
    features: [
      'Modelo de "shares": cada aporte/retiro compra participaciones al precio del momento',
      'Ganancia acumulada del fondo y de cada participante, en USD y COP',
      'Panel admin con registro de movimientos y export/import a .xlsx',
    ],
    screenshots: {
      desktop: '/assets/screenshots/fondi/desktop.png',
      mobile: '/assets/screenshots/fondi/mobile.png',
    },
  },
  {
    name: 'automati',
    tagline:
      'Hub de automatización personal — un API sobre Home Assistant para toggles, timers y datos de widgets iOS.',
    url: 'https://github.com/juanhdzma/automati',
    language: 'Python',
    topics: ['docker', 'home-automation', 'self-hosted', 'ios-widgets'],
    features: [
      'Reemplaza una carpeta de scripts sueltos por un único API con schema fijo',
      'Timers de apagado idempotentes: sin estado que romper si el device ya se apagó a mano',
      'Sin frontend — solo API, consumida por un widget de iOS y Home Assistant',
    ],
    api: {
      method: 'POST',
      path: '/smart-home/timer',
      request: '{ "item": "fan", "seconds": 7200 }',
      response:
        '{ "item": "fan", "label": "Ventilador", "entity_id": "switch.ventilador",\n  "previous_state": "off", "state": "on", "off_at": "2026-08-25T22:15:00Z" }',
    },
  },
];
