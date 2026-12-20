export interface TerminalExample {
  method: string;
  path: string;
  request?: string;
  response: string;
}

export interface LiveLink {
  url: string;
  label: string;
}

export type ProjectVisual =
  | { kind: 'screenshots'; desktop: string; mobile: string }
  | ({ kind: 'terminal' } & TerminalExample);

export interface Project {
  name: string;
  tagline: string;
  url: string;
  live?: LiveLink;
  language: string;
  topics: string[];
  features: string[];
  visual: ProjectVisual;
  reverse: boolean;
}
