import { describe, expect, it } from 'vitest';
import { projects } from '../projects';
import { repoUrl } from '../site';
import { publicFileExists } from './publicFileExists';

describe('projects', () => {
  it('has unique names and a repo url derived from each name', () => {
    expect(new Set(projects.map((project) => project.name)).size).toBe(projects.length);
    for (const project of projects) expect(project.url).toBe(repoUrl(project.name));
  });

  it('alternates the layout side starting on the left', () => {
    projects.forEach((project, index) => expect(project.reverse).toBe(index % 2 === 1));
    expect(projects[0].reverse).toBe(false);
    expect(projects[1].reverse).toBe(true);
  });

  it('points every screenshot to an existing file', () => {
    for (const { visual } of projects) {
      if (visual.kind !== 'screenshots') continue;
      expect(publicFileExists(visual.desktop)).toBe(true);
      expect(publicFileExists(visual.mobile)).toBe(true);
    }
  });

  it('gives every project copy, a language and topics', () => {
    for (const project of projects) {
      expect(project.tagline.trim()).not.toBe('');
      expect(project.language.trim()).not.toBe('');
      expect(project.topics.length).toBeGreaterThan(0);
      expect(project.features.length).toBeGreaterThan(0);
    }
  });

  it('gives only publi a live https link', () => {
    for (const project of projects) {
      if (project.live) expect(project.live.url).toMatch(/^https:\/\//);
    }
    expect(projects.filter((project) => project.live).map((project) => project.name)).toEqual(['publi']);
  });
});
