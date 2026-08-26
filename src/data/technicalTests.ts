export interface TechnicalTest {
  name: string;
  company: string;
  logo: string;
  color: string;
  role: string;
  tagline: string;
  url: string;
  language: string;
  stack: string[];
}

export const technicalTests: TechnicalTest[] = [
  {
    name: 'linktic-senior-backend-test',
    company: 'Linktic',
    logo: '/assets/logos/linktic.png',
    color: '#0094ff',
    role: 'Senior Backend',
    tagline:
      'Microservicios de catálogo e inventario detrás de un API Gateway — cada uno con su propia base de datos, orquestados con Docker Compose.',
    url: 'https://github.com/juanhdzma/linktic-senior-backend-test',
    language: 'Java',
    stack: ['java', 'nginx-gateway', 'postgresql', 'docker-compose', 'microservices'],
  },
  {
    name: 'mercadolibre-senior-dataengineer-test',
    company: 'MercadoLibre',
    logo: '/assets/logos/mercadolibre.png',
    color: '#ffd101',
    role: 'Senior Data Engineer',
    tagline:
      'ETL sobre tres fuentes de datos (pays, prints, taps) para construir un dataset de features por usuario, corrible local o en Airflow.',
    url: 'https://github.com/juanhdzma/mercadolibre-senior-dataengineer-test',
    language: 'Python',
    stack: ['python', 'airflow', 'etl', 'data-pipeline'],
  },
  {
    name: 'mercadolibre-senior-ml-test',
    company: 'MercadoLibre',
    logo: '/assets/logos/mercadolibre.png',
    color: '#ffd101',
    role: 'Senior ML / Data Science',
    tagline:
      'EDA para clasificar productos como nuevos o usados con reglas interpretables, sin entrenar un modelo — el análisis exploratorio como solución en sí misma.',
    url: 'https://github.com/juanhdzma/mercadolibre-senior-ml-test',
    language: 'Jupyter Notebook',
    stack: ['python', 'pandas', 'eda', 'classification'],
  },
  {
    name: 'habi-mid-datascience-test',
    company: 'Habi',
    logo: '/assets/logos/habi.png',
    color: '#6a06fa',
    role: 'Data Scientist',
    tagline:
      'Descarga y cruce de datos geoespaciales de UPLs (subdivisión urbana de Bogotá) con inmuebles publicados en la web, todo por código.',
    url: 'https://github.com/juanhdzma/habi-mid-datascience-test',
    language: 'Jupyter Notebook',
    stack: ['python', 'geopandas', 'eda', 'geospatial'],
  },
];
