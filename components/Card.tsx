import React from 'react';
import { Snippet } from '../types';
import { Tag, Trash2, Edit2, Copy } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface Props {
  data: Snippet;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export const Card: React.FC<Props> = ({ data, onEdit, onDelete }) => {
  const copy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(data.code);
    toast.success('Copied!');
  };

  return (
    <div className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-primary-500/30 transition-all flex flex-col overflow-hidden">
      <div className="p-5 flex-1">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
              {data.language}
            </span>
            <span className="text-xs text-slate-400">
              {new Date(data.updatedAt).toLocaleDateString()}
            </span>
          </div>
          <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
            <button onClick={(e) => { e.stopPropagation(); onEdit(data.id); }} className="p-1.5 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded text-slate-400 hover:text-primary-600 transition-colors">
              <Edit2 className="w-3.5 h-3.5" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); onDelete(data.id); }} className="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded text-slate-400 hover:text-red-500 transition-colors">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-1 line-clamp-1 cursor-pointer hover:text-primary-600 dark:hover:text-primary-400" onClick={() => onEdit(data.id)}>
          {data.title}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 line-clamp-2 min-h-[2.5rem]">
          {data.description || "No description provided."}
        </p>

        <div className="relative bg-slate-50 dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800 p-3 mb-4 group/code">
          <button onClick={copy} className="absolute top-2 right-2 p-1.5 bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 rounded text-slate-500 hover:text-primary-600 opacity-0 group-hover/code:opacity-100 transition-opacity">
            <Copy className="w-3 h-3" />
          </button>
          <pre className="text-xs font-mono text-slate-600 dark:text-slate-400 overflow-hidden line-clamp-4 leading-relaxed">
            {data.code}
          </pre>
        </div>
      </div>

      <div className="px-5 py-3 bg-slate-50/50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2">
        {data.tags.length > 0 ? (
          data.tags.slice(0, 4).map(t => (
            <span key={t} className="inline-flex items-center gap-1 text-[10px] px-2 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400">
              <Tag className="w-2.5 h-2.5 text-slate-400" /> {t}
            </span>
          ))
        ) : <span className="text-[10px] text-slate-400 italic">No tags</span>}
        {data.tags.length > 4 && <span className="text-[10px] px-1 py-1 text-slate-400">+{data.tags.length - 4}</span>}
      </div>
    </div>
  );
};