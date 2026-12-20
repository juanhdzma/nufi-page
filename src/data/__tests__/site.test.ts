import { describe, expect, it } from 'vitest';
import { homeHref, labels, navTabs, pages, pageTitle, projectsHero, repoUrl, technicalTestsHero } from '../site';
import type { Project } from '../projects';

const makeProject = (overrides: Partial<Project> = {}): Project => ({
  name: 'demo',
  tagline: 'demo tagline',
  url: 'https://github.com/juanhdzma/demo',
  language: 'Python',
  topics: ['self-hosted'],
  features: ['one'],
  visual: { kind: 'terminal', method: '$', path: 'ls', response: 'ok' },
  reverse: false,
  ...overrides,
});

const withLanguages = (...languages: string[]) => languages.map((language) => makeProject({ language }));

describe('projectsHero', () => {
  it('counts projects and reports the license', () => {
    const { stats } = projectsHero([makeProject(), makeProject(), makeProject()]);
    expect(stats[0]).toEqual({ value: '3', label: 'proyectos' });
    expect(stats[1].label).toBe('self-hosted');
    expect(stats[2]).toEqual({ value: 'AGPL-3.0', label: 'open source' });
  });

  it('derives the self-hosted share from topics', () => {
    const mixed = [makeProject(), makeProject({ topics: ['docker'] })];
    expect(projectsHero(mixed).stats[1].value).toBe('50%');
    expect(projectsHero([makeProject()]).stats[1].value).toBe('100%');
  });

  it('rounds the self-hosted share to the nearest integer', () => {
    const selfHosted = makeProject();
    const other = makeProject({ topics: ['docker'] });
    expect(projectsHero([selfHosted, other, other]).stats[1].value).toBe('33%');
    expect(projectsHero([selfHosted, selfHosted, other]).stats[1].value).toBe('67%');
  });

  it('reports zero projects and 0% self-hosted for an empty list', () => {
    const { stats, subtitle } = projectsHero([]);
    expect(stats[0]).toEqual({ value: '0', label: 'proyectos' });
    expect(stats[1].value).toBe('0%');
    expect(subtitle.startsWith('Docker — ')).toBe(true);
  });

  it('dedups languages and sorts them alphabetically with Docker included', () => {
    const { subtitle } = projectsHero(withLanguages('Python', 'Astro', 'Python'));
    expect(subtitle.startsWith('Astro, Docker y Python — ')).toBe(true);
  });

  it('joins with a Spanish conjunction and no Oxford comma', () => {
    expect(projectsHero(withLanguages('Zig', 'Go')).subtitle).toMatch(/^Docker, Go y Zig — /);
  });
});

describe('pages and navigation', () => {
  it('builds page titles', () => {
    expect(pageTitle('X')).toBe('Nufi — X');
    expect(pages.projects.title).toBe('Nufi — Proyectos');
    expect(pages.tests.title).toBe('Nufi — Pruebas técnicas');
    expect(pages.notFound.title).toBe('Nufi — No encontrada');
    expect(technicalTestsHero.title).toBe('Pruebas técnicas');
  });

  it('builds repo urls under the owner account', () => {
    expect(repoUrl('moni')).toBe('https://github.com/juanhdzma/moni');
  });

  it('has the nav tabs and a home href pointing at the first one', () => {
    expect(navTabs.map((tab) => [tab.id, tab.href])).toEqual([
      ['projects', '/'],
      ['tests', '/pruebas-tecnicas/'],
    ]);
    expect(homeHref).toBe('/');
  });

  it('has the 404 copy', () => {
    expect(pages.notFound.heading).toBe('Página no encontrada');
    expect(pages.notFound.subtitle).toBe('La ruta que buscas no existe o cambió de lugar.');
    expect(pages.notFound.description).toBe('La página que buscas no existe.');
  });

  it('builds labels', () => {
    expect(labels.projectRepoLink).toBe('Ver en GitHub →');
    expect(labels.testRepoLink).toBe('Ver repo →');
    expect(labels.desktopAlt('moni')).toBe('moni — vista de escritorio');
    expect(labels.mobileAlt('moni')).toBe('moni — vista mobile');
    expect(labels.logoAlt('Acme')).toBe('Logo de Acme');
    expect(labels.navAriaLabel).toBe('Principal');
    expect(labels.newTabHint).toBe('(se abre en una pestaña nueva)');
  });
});
