import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { navTabs, projectsHero } from './site';
import { projects } from './projects';
import { technicalTests } from './technicalTests';

const publicFile = (assetPath: string) => join(process.cwd(), 'public', assetPath);

describe('projects', () => {
  it('has unique names and repo urls under the owner account', () => {
    const names = projects.map((project) => project.name);
    expect(new Set(names).size).toBe(names.length);
    for (const project of projects) {
      expect(project.url).toBe(`https://github.com/juanhdzma/${project.name}`);
    }
  });

  it('points every screenshot to an existing file', () => {
    for (const { visual } of projects) {
      if (visual.kind !== 'screenshots') continue;
      expect(existsSync(publicFile(visual.desktop))).toBe(true);
      expect(existsSync(publicFile(visual.mobile))).toBe(true);
    }
  });

  it('alternates layout side starting on the left', () => {
    expect(projects.map((project) => project.reverse)).toEqual(
      projects.map((_, index) => index % 2 === 1),
    );
  });

  it('has no empty copy', () => {
    for (const project of projects) {
      expect(project.tagline.trim()).not.toBe('');
      expect(project.features.length).toBeGreaterThan(0);
      expect(project.topics.length).toBeGreaterThan(0);
    }
  });
});

describe('technical tests', () => {
  it('numbers entries consecutively with two digits', () => {
    expect(technicalTests.map((test) => test.number)).toEqual(
      technicalTests.map((_, index) => String(index + 1).padStart(2, '0')),
    );
  });

  it('uses existing logos and hex colors', () => {
    for (const test of technicalTests) {
      expect(existsSync(publicFile(test.logo))).toBe(true);
      expect(test.color).toMatch(/^#[0-9a-f]{6}$/i);
      expect(test.url).toMatch(/^https:\/\/github\.com\/juanhdzma\/.+/);
    }
  });
});

describe('site', () => {
  it('counts projects in the hero stats and lists their languages', () => {
    expect(projectsHero.stats[0]).toEqual({ value: String(projects.length), label: 'proyectos' });
    expect(projectsHero.subtitle).toMatch(/^Astro, Docker, JavaScript, Python y Shell — /);
  });

  it('has unique nav tab ids and hrefs', () => {
    expect(new Set(navTabs.map((tab) => tab.id)).size).toBe(navTabs.length);
    expect(new Set(navTabs.map((tab) => tab.href)).size).toBe(navTabs.length);
  });
});
