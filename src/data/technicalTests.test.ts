import { describe, expect, it } from 'vitest';
import { formatTestNumber, technicalTests } from './technicalTests';
import { publicFileExists } from './test-utils';

describe('formatTestNumber', () => {
  it('pads to two digits and grows past 99', () => {
    expect(formatTestNumber(0)).toBe('01');
    expect(formatTestNumber(8)).toBe('09');
    expect(formatTestNumber(9)).toBe('10');
    expect(formatTestNumber(98)).toBe('99');
    expect(formatTestNumber(99)).toBe('100');
  });
});

describe('technical tests', () => {
  it('numbers entries consecutively', () => {
    expect(technicalTests.map((test) => test.number)).toEqual(['01', '02', '03', '04']);
  });

  it('maps each entry to its company, logo, color and repo', () => {
    expect(
      technicalTests.map(({ company, logo, color, url }) => ({ company, logo, color, url })),
    ).toEqual([
      { company: 'Linktic', logo: '/assets/logos/linktic.png', color: '#0094ff', url: 'https://github.com/juanhdzma/linktic-senior-backend-test' },
      { company: 'MercadoLibre', logo: '/assets/logos/mercadolibre.png', color: '#ffd101', url: 'https://github.com/juanhdzma/mercadolibre-senior-dataengineer-test' },
      { company: 'MercadoLibre', logo: '/assets/logos/mercadolibre.png', color: '#ffd101', url: 'https://github.com/juanhdzma/mercadolibre-senior-ml-test' },
      { company: 'Habi', logo: '/assets/logos/habi.png', color: '#6a06fa', url: 'https://github.com/juanhdzma/habi-mid-datascience-test' },
    ]);
    for (const test of technicalTests) expect(publicFileExists(test.logo)).toBe(true);
  });

  it('keeps roles, languages and full stacks', () => {
    expect(technicalTests.map(({ role, language, stack }) => ({ role, language, stack }))).toEqual([
      { role: 'Senior Backend', language: 'Java', stack: ['java', 'nginx-gateway', 'postgresql', 'docker-compose', 'microservices'] },
      { role: 'Senior Data Engineer', language: 'Python', stack: ['python', 'airflow', 'etl', 'data-pipeline'] },
      { role: 'Senior ML / Data Science', language: 'Jupyter Notebook', stack: ['python', 'pandas', 'eda', 'classification'] },
      { role: 'Data Scientist', language: 'Jupyter Notebook', stack: ['python', 'geopandas', 'eda', 'geospatial'] },
    ]);
    for (const test of technicalTests) expect(test.tagline.trim()).not.toBe('');
  });
});
