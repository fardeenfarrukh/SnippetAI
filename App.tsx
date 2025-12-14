import React, { useState, useEffect } from 'react';
import { User, Snippet, ViewState } from './types';
import { Auth } from './components/Auth';
import { Nav } from './components/Nav';
import { List } from './components/List';
import { Editor } from './components/Editor';
import { storage } from './services/storage';
import { auth } from './services/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { Toaster, toast } from 'react-hot-toast';
import { Plus, Search, Loader2 } from 'lucide-react';
import { csv } from './utils';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<ViewState>('list');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);
  
  // Theme
  const [dark, setDark] = useState(() => {
    if (typeof window !== 'undefined') return localStorage.getItem('theme') === 'dark';
    return false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  // Auth
  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setUser(u ? { id: u.uid, name: u.displayName || 'User', email: u.email || '', isGuest: false } : (user?.isGuest ? user : null));
      setReady(true);
    });
  }, []);

  // Data
  useEffect(() => { if (user) load(); else setSnippets([]); }, [user]);

  const load = async () => {
    if (!user) return;
    setLoading(true);
    try { setSnippets(await storage.list(user)); }
    catch { toast.error("Load failed."); }
    finally { setLoading(false); }
  };

  const logout = async () => {
    if (!user?.isGuest) await signOut(auth);
    setUser(null); setSnippets([]); setView('list');
  };

  const save = async (s: Snippet) => {
    if (!user) return;
    try {
      activeId ? await storage.update(s, user) : await storage.add(s, user);
      toast.success(activeId ? 'Updated' : 'Created');
      load(); setView('list'); setActiveId(null);
    } catch { toast.error('Save failed.'); }
  };

  const del = async (id: string) => {
    if (user && window.confirm('Delete this?')) {
      await storage.remove(id, user);
      toast.success('Deleted'); load();
    }
  };

  const exportData = (fmt: 'json' | 'csv') => {
    const dataStr = fmt === 'json' 
      ? "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(snippets, null, 2))
      : "data:text/csv;charset=utf-8," + encodeURIComponent(csv.generate(snippets));
    
    const link = document.createElement('a');
    link.href = dataStr;
    link.download = `snippets.${fmt}`;
    link.click();
    toast.success(`Exported ${fmt.toUpperCase()}`);
  };

  const importData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    const r = new FileReader();
    r.readAsText(file, "UTF-8");
    r.onload = async (evt) => {
      try {
        const txt = evt.target?.result as string;
        const data = file.name.endsWith('.csv') ? csv.parse(txt) : JSON.parse(txt);
        let count = 0;
        for (const s of data) {
          if (s.code) { await storage.add(s, user); count++; }
        }
        load(); toast.success(`Imported ${count} snippets`);
      } catch { toast.error("Invalid file."); }
      e.target.value = '';
    };
  };

  if (!ready) return <div className="h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950"><Loader2 className="w-10 h-10 animate-spin text-primary-500" /></div>;

  if (!user) return <><Toaster position="top-right" toastOptions={{className:'dark:bg-slate-800 dark:text-white'}} /><Auth onLogin={setUser} /></>;

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100">
      <Toaster position="top-right" toastOptions={{ className: 'dark:bg-slate-800 dark:text-white' }} />
      <Nav
        view={view}
        setView={(v) => { setView(v); if(v==='create') setActiveId(null); }} 
        onExport={exportData}
        onImport={importData}
        logout={logout}
        user={user}
        isDark={dark}
        toggleDark={() => setDark(!dark)}
      />

      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4 flex-1">
            <h1 className="text-xl font-bold tracking-tight">{view==='list'?'Library':view==='create'?'New':'Edit'}</h1>
            {view === 'list' && (
              <div className="relative max-w-md w-full ml-8 group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 py-2 text-sm bg-slate-100 dark:bg-slate-800/50 border-transparent rounded-lg focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-primary-500 outline-none"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            )}
          </div>
          {view === 'list' && (
            <button
              onClick={() => { setActiveId(null); setView('create'); }}
              className="flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm"
            >
              <Plus className="w-4 h-4" /> New
            </button>
          )}
        </header>

        <div className="flex-1 overflow-auto p-6 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800">
          {loading && view === 'list' && snippets.length === 0 ? (
             <div className="h-full flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-primary-500" /></div>
          ) : (
            <>
              {(view === 'create' || view === 'edit') ? (
                <div className="max-w-4xl mx-auto">
                   <button
                     onClick={() => setView('list')}
                     className="mb-4 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-sm font-medium flex items-center gap-1"
                   >
                     ← Library
                   </button>
                   <Editor
                     key={activeId || 'new'}
                     initial={activeId ? snippets.find(s => s.id === activeId) : undefined}
                     onSave={save}
                   />
                </div>
              ) : (
                <List
                  data={snippets}
                  search={search}
                  onEdit={(id) => { setActiveId(id); setView('edit'); }}
                  onDelete={del}
                />
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
