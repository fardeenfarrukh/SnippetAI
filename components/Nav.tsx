import React, { useRef } from 'react';
import { ViewState, User } from '../types';
import { Layout, PlusCircle, LogOut, Upload, Code2, FileJson, FileSpreadsheet, Moon, Sun } from 'lucide-react';

interface Props {
  view: ViewState;
  setView: (v: ViewState) => void;
  onExport: (fmt: 'json' | 'csv') => void;
  onImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
  logout: () => void;
  user: User;
  isDark: boolean;
  toggleDark: () => void;
}

export const Nav: React.FC<Props> = ({ view, setView, onExport, onImport, logout, user, isDark, toggleDark }) => {
  const fileRef = useRef<HTMLInputElement>(null);

  const NavBtn = ({ id, label, icon: Icon }: any) => (
    <button
      onClick={() => setView(id as ViewState)}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
        view === id
          ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20'
          : 'hover:bg-slate-800 hover:text-white border border-transparent'
      }`}
    >
      <Icon className={`w-4 h-4 ${view === id ? 'text-primary-400' : 'text-slate-400'}`} /> {label}
    </button>
  );

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-full border-r border-slate-800 shadow-xl z-10">
      <div className="p-6 flex items-center gap-3 text-white border-b border-slate-800/50">
        <div className="p-2 bg-primary-500/10 rounded-lg">
          <Code2 className="w-6 h-6 text-primary-400" />
        </div>
        <span className="text-lg font-bold tracking-tight text-white">SnippetAI</span>
      </div>

      <nav className="flex-1 p-4 space-y-6 overflow-y-auto">
        <div>
          <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Menu</p>
          <NavBtn id="list" label="Library" icon={Layout} />
          <NavBtn id="create" label="New Snippet" icon={PlusCircle} />
        </div>

        <div>
          <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Data</p>
          <div className="grid grid-cols-2 gap-2 mb-2">
            <button
              onClick={() => onExport('json')}
              className="flex justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium bg-slate-800 hover:bg-slate-700 text-slate-400 border border-slate-800"
            >
              <FileJson className="w-4 h-4" /> JSON
            </button>
            <button
              onClick={() => onExport('csv')}
              className="flex justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium bg-slate-800 hover:bg-slate-700 text-slate-400 border border-slate-800"
            >
              <FileSpreadsheet className="w-4 h-4" /> CSV
            </button>
          </div>
          <button
            onClick={() => fileRef.current?.click()}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 text-slate-400"
          >
            <Upload className="w-4 h-4" /> Import Backup
          </button>
          <input type="file" ref={fileRef} className="hidden" accept=".json,.csv" onChange={onImport} />
        </div>
      </nav>

      <div className="p-4 bg-slate-950 border-t border-slate-800/50 space-y-3">
        <button
          onClick={toggleDark}
          className="w-full flex justify-between px-3 py-2 rounded-lg text-sm font-medium bg-slate-900 hover:bg-slate-800 text-slate-400 border border-slate-800"
        >
          <span className="flex items-center gap-2">
            {isDark ? (
              <Moon className="w-4 h-4 text-primary-400" />
            ) : (
              <Sun className="w-4 h-4 text-yellow-500" />
            )}{' '}
            Mode
          </span>
          <div
            className={`w-8 h-4 rounded-full relative transition-colors ${
              isDark ? 'bg-primary-600' : 'bg-slate-700'
            }`}
          >
            <div
              className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all ${
                isDark ? 'left-[18px]' : 'left-0.5'
              }`}
            />
          </div>
        </button>

        <div className="flex items-center gap-3 pt-3 border-t border-slate-800">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-primary-600 to-primary-400 flex items-center justify-center text-white font-bold text-sm">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{user.name}</p>
            <p className="text-xs text-slate-500 truncate">{user.isGuest ? 'Guest' : user.email}</p>
          </div>
          <button
            onClick={logout}
            className="p-2 hover:bg-red-500/10 rounded-md text-slate-500 hover:text-red-400"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
