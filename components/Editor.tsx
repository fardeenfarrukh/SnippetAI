import React, { useState, useEffect } from 'react';
import { Snippet, SUPPORTED_LANGUAGES } from '../types';
import { ai } from '../services/ai';
import { Sparkles, Save, X, Tag as TagIcon, Loader2 } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface Props {
  initial?: Snippet;
  onSave: (s: Snippet) => void;
}

export const Editor: React.FC<Props> = ({ initial, onSave }) => {
  const [data, setData] = useState({
    title: '', description: '', code: '', language: 'JavaScript', tags: [] as string[]
  });
  const [tagInput, setTagInput] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initial) {
      setData({
        title: initial.title, description: initial.description, 
        code: initial.code, language: initial.language, tags: initial.tags
      });
    } else {
      setData({ title: '', description: '', code: '', language: 'JavaScript', tags: [] });
    }
  }, [initial]);

  const update = (field: string, val: any) => setData(prev => ({ ...prev, [field]: val }));

  const addTag = () => {
    const t = tagInput.trim();
    if (t && !data.tags.includes(t)) {
      update('tags', [...data.tags, t]);
      setTagInput('');
    }
  };

  const autoTag = async () => {
    if (!data.code || data.code.length < 10) return toast.error('Code too short for AI.');
    setLoading(true);
    try {
      const tags = await ai.tag(data.code, data.language);
      if (tags.length) {
        update('tags', [...new Set([...data.tags, ...tags])]);
        toast.success(`Found ${tags.length} tags!`);
      } else toast('No tags found.');
    } catch { toast.error('AI unavailable.'); } 
    finally { setLoading(false); }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!data.title.trim() || !data.code.trim()) return toast.error('Title and Code required.');
    onSave({
      id: initial?.id || '',
      ...data,
      createdAt: initial?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  };

  return (
    <form onSubmit={submit} className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
      <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex items-center justify-between">
         <div>
            <h2 className="text-lg font-semibold text-slate-800 dark:text-white">{initial ? 'Edit' : 'New'} Snippet</h2>
            <p className="text-sm text-slate-500">{initial ? 'Refining your code.' : 'Save a new piece of code.'}</p>
         </div>
         <button type="submit" className="flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white px-6 py-2.5 rounded-lg font-medium shadow-sm active:scale-95 transition-all">
            <Save className="w-4 h-4" /> Save
         </button>
      </div>
      
      <div className="p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-3">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Title</label>
            <input type="text" className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" 
              placeholder="e.g. Quick Sort" value={data.title} onChange={(e) => update('title', e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Language</label>
            <select className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              value={data.language} onChange={(e) => update('language', e.target.value)}>
              {SUPPORTED_LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description</label>
          <textarea className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-primary-500 outline-none h-20 resize-none"
            placeholder="What does this code do?" value={data.description} onChange={(e) => update('description', e.target.value)} />
        </div>

        <div className="relative">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Code</label>
          <textarea className="w-full px-4 py-4 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none font-mono text-sm bg-slate-900 text-slate-50 h-80 leading-relaxed"
            spellCheck={false} value={data.code} onChange={(e) => update('code', e.target.value)} placeholder="// Paste code here..." />
        </div>

        <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2"><TagIcon className="w-4 h-4" /> Tags</label>
            <button type="button" onClick={autoTag} disabled={loading || !data.code} 
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${loading || !data.code ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed' : 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-300 hover:bg-primary-100'}`}>
              {loading ? <><Loader2 className="w-3 h-3 animate-spin" /> Thinking...</> : <><Sparkles className="w-3 h-3" /> Auto-Tag</>}
            </button>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-3 min-h-[2rem]">
            {data.tags.map(t => (
              <span key={t} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm shadow-sm">
                {t} <button type="button" onClick={() => update('tags', data.tags.filter(tag => tag !== t))} className="hover:text-red-500"><X className="w-3 h-3" /></button>
              </span>
            ))}
          </div>

          <div className="flex gap-2">
            <input type="text" className="flex-1 px-4 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-sm"
              placeholder="Type tag & Enter" value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())} />
            <button type="button" onClick={addTag} className="px-4 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-700 dark:text-slate-200 rounded-lg text-sm font-medium">Add</button>
          </div>
        </div>
      </div>
    </form>
  );
};