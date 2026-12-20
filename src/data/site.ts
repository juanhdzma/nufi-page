import { SITE_NAME } from './constants';
import { projects } from './projects';

export const navTabs = [
  { id: 'projects', label: 'Proyectos', href: '/' },
  { id: 'tests', label: 'Pruebas técnicas', href: '/pruebas-tecnicas' },
] as const;

export type NavTabId = (typeof navTabs)[number]['id'];

export const pageTitle = (title: string) => `${SITE_NAME} — ${title}`;

const listFormat = new Intl.ListFormat('es', { style: 'long', type: 'conjunction' });

const stackNames = [...new Set([...projects.map((project) => project.language), 'Docker'])].sort();

export const projectsHero = {
  title: 'Proyectos personales, self-hosted de punta a punta',
  subtitle: `${listFormat.format(stackNames)} — cada uno corriendo en mi propio servidor, sin depender de nadie más.`,
  stats: [
    { value: String(projects.length), label: 'proyectos' },
    { value: '100%', label: 'self-hosted' },
    { value: 'AGPL-3.0', label: 'open source' },
  ],
};
