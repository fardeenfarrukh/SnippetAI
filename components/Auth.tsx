import React, { useState } from 'react';
import { User } from '../types';
import { Code2, ArrowRight, Loader2 } from 'lucide-react';
import { auth } from '../services/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { toast } from 'react-hot-toast';

interface Props {
  onLogin: (u: User) => void;
}

// Auth component handles login, registration, and guest mode
export const Auth: React.FC<Props> = ({ onLogin }) => {
  const [register, setRegister] = useState(false); // toggle between login and register
  const [form, setForm] = useState({ email: '', password: '', name: '' }); // form state
  const [loading, setLoading] = useState(false); // show spinner while submitting

  // helper to update form fields
  const update = (k: string, v: string) => setForm(p => ({...p, [k]: v}));

  // handle login/register form submission
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (register) {
        // create new account
        const cred = await createUserWithEmailAndPassword(auth, form.email, form.password);
        await updateProfile(cred.user, { displayName: form.name });
        toast.success("Account created!");
      } else {
        // login existing account
        await signInWithEmailAndPassword(auth, form.email, form.password);
        toast.success("Welcome back!");
      }
    } catch (err: any) {
      // basic error handling with Firebase error codes
      let msg = "Auth failed";
      if (err.code === 'auth/email-already-in-use') msg = "Email taken";
      if (err.code === 'auth/invalid-credential') msg = "Invalid credentials";
      toast.error(msg);
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 px-4">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-8 border border-slate-100 dark:border-slate-800">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-primary-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-primary-600 dark:text-primary-400">
            <Code2 className="w-8 h-8" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-center text-slate-800 dark:text-white mb-2">SnippetAI</h2>
        <p className="text-center text-slate-500 dark:text-slate-400 mb-8">Smart code management.</p>

        <form onSubmit={submit} className="space-y-4">
          {register && (
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Name</label>
              <input type="text" required className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-slate-900 dark:text-white"
                value={form.name} onChange={(e) => update('name', e.target.value)} />
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
            <input type="email" required className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-slate-900 dark:text-white"
              value={form.email} onChange={(e) => update('email', e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Password</label>
            <input type="password" required minLength={6} className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none text-slate-900 dark:text-white"
              value={form.password} onChange={(e) => update('password', e.target.value)} />
          </div>

          <button type="submit" disabled={loading} className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 disabled:opacity-70">
            {loading ? <Loader2 className="w-4 h-4 animate-spin"/> : (register ? 'Sign Up' : 'Sign In')} {!loading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        <div className="mt-4 flex justify-between text-sm">
          <button onClick={() => setRegister(!register)} className="text-primary-600 hover:text-primary-800 dark:hover:text-primary-400 font-medium">
            {register ? 'Login instead' : 'Create account'}
          </button>
          <button onClick={() => onLogin({ id: 'guest', name: 'Guest', email: '', isGuest: true })} className="text-slate-500 hover:text-slate-700">Guest Mode</button>
        </div>
      </div>
    </div>
  );
};