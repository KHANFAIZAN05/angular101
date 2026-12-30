export type DocCategory = 'Architecture' | 'Security' | 'AI' | 'Backend';
export type DocStatus = 'Indexed' | 'Processing' | 'Failed';

export interface DocItem {
  id: string;
  title: string;
  category: DocCategory;
  status: DocStatus;
  pages: number;
  summary: string;
}