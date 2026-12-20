import { describe, expect, it } from 'vitest';
import { formatTestNumber, technicalTests } from '../technicalTests';
import { repoUrl } from '../site';
import { publicFileExists } from './publicFileExists';

describe('formatTestNumber', () => {
  it('pads to two digits and grows past 99', () => {
    expect(formatTestNumber(0)).toBe('01');
    expect(formatTestNumber(9)).toBe('10');
    expect(formatTestNumber(99)).toBe('100');
  });
});

describe('technical tests', () => {
  it('numbers entries consecutively from 01', () => {
    expect(technicalTests.map((test) => test.number)).toEqual(
      technicalTests.map((_, index) => String(index + 1).padStart(2, '0')),
    );
    expect(technicalTests[0].number).toBe('01');
  });

  it('has unique repo urls under the owner account', () => {
    const urls = technicalTests.map((test) => test.url);
    expect(new Set(urls).size).toBe(urls.length);
    for (const url of urls) expect(url).toBe(repoUrl(url.split('/').pop()!));
  });

  it('has a hex color and an existing logo for every entry', () => {
    for (const test of technicalTests) {
      expect(test.color).toMatch(/^#[0-9a-f]{6}$/i);
      expect(publicFileExists(test.logo)).toBe(true);
    }
  });

  it('has copy, a language and a stack for every entry', () => {
    for (const test of technicalTests) {
      expect(test.tagline.trim()).not.toBe('');
      expect(test.role.trim()).not.toBe('');
      expect(test.language.trim()).not.toBe('');
      expect(test.stack.length).toBeGreaterThan(0);
    }
  });
});
