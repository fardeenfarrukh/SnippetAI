import { Snippet } from './types';

export const csv = {
  escape: (field: any): string => {
    const str = String(field || '');
    return (str.includes(',') || str.includes('"') || str.includes('\n')) 
      ? `"${str.replace(/"/g, '""')}"` 
      : str;
  },

  parse: (str: string): Partial<Snippet>[] => {
    const arr: string[][] = [];
    let quote = false, col = 0, row = 0, curr = "";

    for (let c = 0; c < str.length; c++) {
      let cc = str[c], nc = str[c+1];
      arr[row] = arr[row] || [];
      arr[row][col] = arr[row][col] || '';

      if (cc === '"' && quote && nc === '"') { curr += cc; ++c; continue; }
      if (cc === '"') { quote = !quote; continue; }
      if (cc === ',' && !quote) { arr[row][col] = curr; curr = ""; ++col; continue; }
      if ((cc === '\r' || cc === '\n') && !quote) { 
        if (cc === '\r' && nc === '\n') ++c;
        arr[row][col] = curr; curr = ""; ++row; col = 0; continue; 
      }
      curr += cc;
    }
    if(arr[row]) arr[row][col] = curr;
    
    const rows = arr.filter(r => r.length > 0 && r.some(c => c.trim() !== ''));
    if (rows.length < 2) return [];

    return rows.slice(1).map(r => ({
      title: r[0] || 'Imported Snippet',
      description: r[1] || '',
      language: r[2] || 'text',
      code: r[3] || '',
      tags: r[4] ? r[4].split('|') : [],
      createdAt: r[5] || new Date().toISOString()
    })).filter(s => s.code);
  },

  generate: (snippets: Snippet[]): string => {
    const headers = ['title', 'description', 'language', 'code', 'tags', 'createdAt'];
    const rows = snippets.map(s => [
      s.title, s.description, s.language, s.code, s.tags.join('|'), s.createdAt
    ].map(csv.escape).join(','));
    return [headers.join(','), ...rows].join('\n');
  }
};