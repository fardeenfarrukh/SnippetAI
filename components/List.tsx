import React, { useMemo } from 'react';
import { Snippet } from '../types';
import { Card } from './Card';
import { SearchX, Filter } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface Props {
  data: Snippet[];
  search: string;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const COLORS = ['#0ea5e9', '#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316', '#eab308', '#22c55e'];

export const List: React.FC<Props> = ({ data, search, onEdit, onDelete }) => {
  const filtered = useMemo(() => {
    const term = search.toLowerCase();
    return data.filter(s => 
      s.title.toLowerCase().includes(term) ||
      s.description.toLowerCase().includes(term) ||
      s.code.toLowerCase().includes(term) ||
      s.tags.some(t => t.toLowerCase().includes(term)) ||
      s.language.toLowerCase().includes(term)
    );
  }, [data, search]);

  const stats = useMemo(() => {
    const counts: Record<string, number> = {};
    data.forEach(s => counts[s.language] = (counts[s.language] || 0) + 1);
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [data]);

  if (data.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-400">
        <Filter className="w-16 h-16 mb-4 opacity-20" />
        <p className="text-lg font-medium">No snippets yet.</p>
        <p className="text-sm">Create your first snippet to get started.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {!search && data.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm col-span-1 lg:col-span-2">
            <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">Quick Stats</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg text-center">
                <span className="block text-3xl font-bold text-primary-600 dark:text-primary-400">{data.length}</span>
                <span className="text-xs text-primary-400 font-medium uppercase">Total Snippets</span>
              </div>
              <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg text-center">
                <span className="block text-3xl font-bold text-indigo-600 dark:text-indigo-400">{stats.length}</span>
                <span className="text-xs text-indigo-400 font-medium uppercase">Languages</span>
              </div>
              <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg text-center">
                <span className="block text-3xl font-bold text-emerald-600 dark:text-emerald-400">{data.reduce((acc, c) => acc + c.tags.length, 0)}</span>
                <span className="text-xs text-emerald-400 font-medium uppercase">Total Tags</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm h-64 flex flex-col">
            <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Languages</h3>
            <div className="flex-1 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={stats} innerRadius={40} outerRadius={60} paddingAngle={5} dataKey="value">
                    {stats.map((_, i) => (
                      <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} strokeWidth={0} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc', fontSize: '12px' }} />
                  <Legend wrapperStyle={{ fontSize: '10px' }} layout="vertical" align="right" verticalAlign="middle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          <SearchX className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No snippets found matching "{search}"</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(s => <Card key={s.id} data={s} onEdit={onEdit} onDelete={onDelete} />)}
        </div>
      )}
    </div>
  );
};
