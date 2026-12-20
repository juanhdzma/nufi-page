import { describe, expect, it } from 'vitest';
import { isReversed, projects } from './projects';
import { publicFileExists } from './test-utils';

const byName = (name: string) => projects.find((project) => project.name === name)!;

describe('projects', () => {
  it('lists projects in the expected order with their repo urls', () => {
    expect(projects.map((project) => project.name)).toEqual([
      'publi', 'moni', 'stocki', 'fondi', 'automati', 'home-server',
    ]);
    expect(byName('moni').url).toBe('https://github.com/juanhdzma/moni');
    expect(byName('home-server').url).toBe('https://github.com/juanhdzma/home-server');
  });

  it('alternates layout side starting on the left', () => {
    expect(isReversed(0)).toBe(false);
    expect(isReversed(1)).toBe(true);
    expect(isReversed(2)).toBe(false);
    expect(isReversed(11)).toBe(true);
    expect(projects.map((project) => project.reverse)).toEqual([false, true, false, true, false, true]);
  });

  it('gives only publi a live link', () => {
    expect(projects.filter((project) => project.live).map((project) => project.name)).toEqual(['publi']);
    expect(byName('publi').live).toEqual({ url: 'https://publi.nufi.com.co', label: 'Ir a la página →' });
  });

  it('points screenshot projects to existing files at their conventional paths', () => {
    expect(byName('moni').visual).toEqual({
      kind: 'screenshots',
      desktop: '/assets/screenshots/moni/desktop.png',
      mobile: '/assets/screenshots/moni/mobile.png',
    });
    const shots = projects.flatMap(({ visual }) => (visual.kind === 'screenshots' ? [visual] : []));
    expect(shots).toHaveLength(4);
    for (const shot of shots) {
      expect(publicFileExists(shot.desktop)).toBe(true);
      expect(publicFileExists(shot.mobile)).toBe(true);
    }
  });

  it('keeps the terminal examples of automati and home-server', () => {
    expect(byName('automati').visual).toMatchObject({
      kind: 'terminal',
      method: 'POST',
      path: '/smart-home/timer',
      request: '{ "item": "fan", "seconds": 7200 }',
    });
    expect(byName('home-server').visual).toMatchObject({ kind: 'terminal', method: '$', path: 'ls' });
    const response = (byName('automati').visual as { response: string }).response;
    expect(response).toContain('"entity_id": "switch.ventilador"');
    expect((byName('home-server').visual as { response: string }).response).toContain('portainer');
  });

  it('has languages, topics and copy for every project', () => {
    expect(projects.map((project) => project.language)).toEqual([
      'Astro', 'JavaScript', 'Python', 'JavaScript', 'Python', 'Shell',
    ]);
    for (const project of projects) {
      expect(project.tagline.trim()).not.toBe('');
      expect(project.features).toHaveLength(3);
      expect(project.topics).toContain('self-hosted');
    }
  });
});
