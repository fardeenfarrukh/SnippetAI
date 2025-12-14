export type ViewState = 'list' | 'create' | 'edit';

export interface User {
  id: string;
  name: string;
  email: string;
  isGuest: boolean;
}

export interface Snippet {
  id: string;
  title: string;
  description: string;
  language: string;
  code: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export const SUPPORTED_LANGUAGES = [
  'JavaScript', 'TypeScript', 'Python', 'HTML', 'CSS', 'Java', 'C++', 'C#', 'Go', 'Rust', 'SQL', 'JSON', 'Markdown', 'Shell'
];