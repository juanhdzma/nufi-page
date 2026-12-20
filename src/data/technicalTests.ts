import { repoUrl } from './constants';

export interface TechnicalTest {
  number: string;
  company: string;
  logo: string;
  color: string;
  role: string;
  tagline: string;
  url: string;
  language: string;
  stack: string[];
}

const companies = {
  linktic: { company: 'Linktic', logo: '/assets/logos/linktic.png', color: '#0094ff' },
  mercadolibre: { company: 'MercadoLibre', logo: '/assets/logos/mercadolibre.png', color: '#ffd101' },
  habi: { company: 'Habi', logo: '/assets/logos/habi.png', color: '#6a06fa' },
};

type TechnicalTestInput = Omit<TechnicalTest, 'number' | 'url' | 'company' | 'logo' | 'color'> & {
  repo: string;
  company: keyof typeof companies;
};

const inputs: TechnicalTestInput[] = [
  {
    repo: 'linktic-senior-backend-test',
    company: 'linktic',
    role: 'Senior Backend',
    tagline:
      'Microservicios de catálogo e inventario detrás de un API Gateway — cada uno con su propia base de datos, orquestados con Docker Compose.',
    language: 'Java',
    stack: ['java', 'nginx-gateway', 'postgresql', 'docker-compose', 'microservices'],
  },
  {
    repo: 'mercadolibre-senior-dataengineer-test',
    company: 'mercadolibre',
    role: 'Senior Data Engineer',
    tagline:
      'ETL sobre tres fuentes de datos (pays, prints, taps) para construir un dataset de features por usuario, corrible local o en Airflow.',
    language: 'Python',
    stack: ['python', 'airflow', 'etl', 'data-pipeline'],
  },
  {
    repo: 'mercadolibre-senior-ml-test',
    company: 'mercadolibre',
    role: 'Senior ML / Data Science',
    tagline:
      'EDA para clasificar productos como nuevos o usados con reglas interpretables, sin entrenar un modelo — el análisis exploratorio como solución en sí misma.',
    language: 'Jupyter Notebook',
    stack: ['python', 'pandas', 'eda', 'classification'],
  },
  {
    repo: 'habi-mid-datascience-test',
    company: 'habi',
    role: 'Data Scientist',
    tagline:
      'Descarga y cruce de datos geoespaciales de UPLs (subdivisión urbana de Bogotá) con inmuebles publicados en la web, todo por código.',
    language: 'Jupyter Notebook',
    stack: ['python', 'geopandas', 'eda', 'geospatial'],
  },
];

export const technicalTests: TechnicalTest[] = inputs.map(({ repo, company, ...test }, index) => ({
  ...test,
  ...companies[company],
  url: repoUrl(repo),
  number: String(index + 1).padStart(2, '0'),
}));

export const technicalTestsHero = {
  title: 'Pruebas técnicas',
  subtitle:
    'Ejercicios resueltos para procesos de selección — cada uno con su propio enfoque y trade-offs, documentados en el repo.',
};
