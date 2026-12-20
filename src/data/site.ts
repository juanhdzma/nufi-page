import type { Project } from './types';

export const SITE_NAME = 'Nufi';
export const SITE_LANG = 'es';
export const SITE_DOMAIN = 'nufi.com.co';
const GITHUB_OWNER = 'juanhdzma';

export const ASSETS = '/assets';

const GITHUB_URL = `https://github.com/${GITHUB_OWNER}`;
const SELF_HOSTED_TOPIC = 'self-hosted';
const CONTAINER_TOOL = 'Docker';
const LICENSE = 'AGPL-3.0';

export const repoUrl = (name: string) => `${GITHUB_URL}/${name}`;

export const navTabs = [
  { id: 'projects', label: 'Proyectos', href: '/' },
  { id: 'tests', label: 'Pruebas técnicas', href: '/pruebas-tecnicas/' },
] as const;

export type NavTabId = (typeof navTabs)[number]['id'];

const tab = (id: NavTabId) => navTabs.find((candidate) => candidate.id === id)!;

export const homeHref = tab('projects').href;

export const pageTitle = (title: string) => `${SITE_NAME} — ${title}`;

export const pages = {
  projects: {
    title: pageTitle(tab('projects').label),
    description: 'Proyectos personales self-hosted: finanzas, inversiones, automatización y más.',
  },
  tests: {
    title: pageTitle(tab('tests').label),
    description:
      'Pruebas técnicas resueltas para procesos de selección: backend, data engineering y data science.',
  },
  notFound: {
    title: pageTitle('No encontrada'),
    description: 'La página que buscas no existe.',
    heading: 'Página no encontrada',
    subtitle: 'La ruta que buscas no existe o cambió de lugar.',
  },
};

export const labels = {
  projectRepoLink: 'Ver en GitHub →',
  testRepoLink: 'Ver repo →',
  desktopAlt: (name: string) => `${name} — vista de escritorio`,
  mobileAlt: (name: string) => `${name} — vista mobile`,
  logoAlt: (company: string) => `Logo de ${company}`,
  navAriaLabel: 'Principal',
  newTabHint: '(se abre en una pestaña nueva)',
};

const listFormat = new Intl.ListFormat(SITE_LANG, { style: 'long', type: 'conjunction' });

export const projectsHero = (projects: Project[]) => {
  const stackNames = [...new Set([...projects.map((project) => project.language), CONTAINER_TOOL])].sort();
  const selfHosted = projects.filter((project) => project.topics.includes(SELF_HOSTED_TOPIC));
  return {
    title: 'Proyectos personales, self-hosted de punta a punta',
    subtitle: `${listFormat.format(stackNames)} — cada uno corriendo en mi propio servidor, sin depender de nadie más.`,
    stats: [
      { value: String(projects.length), label: 'proyectos' },
      { value: `${projects.length ? Math.round((selfHosted.length / projects.length) * 100) : 0}%`, label: 'self-hosted' },
      { value: LICENSE, label: 'open source' },
    ],
  };
};

export const technicalTestsHero = {
  title: tab('tests').label,
  subtitle:
    'Ejercicios resueltos para procesos de selección — cada uno con su propio enfoque y trade-offs, documentados en el repo.',
};
