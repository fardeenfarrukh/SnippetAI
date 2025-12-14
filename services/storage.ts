import { Snippet, User } from '../types';
import { v4 as uuid } from 'uuid';
import { db } from './firebase';
import { collection, query, where, getDocs, addDoc, updateDoc, deleteDoc, doc, Timestamp } from 'firebase/firestore';

const LOCAL_KEY = 'snippet_guest_data';

export const storage = {
  list: async (user: User): Promise<Snippet[]> => {
    if (user.isGuest) {
      return JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]');
    }
    try {
      const q = query(collection(db, 'snippets'), where('userId', '==', user.id));
      const snap = await getDocs(q);
      return snap.docs.map(d => {
        const data = d.data();
        return { 
          id: d.id, ...data, 
          createdAt: data.createdAt?.toDate?.()?.toISOString() || data.createdAt,
          updatedAt: data.updatedAt?.toDate?.()?.toISOString() || data.updatedAt
        } as Snippet;
      });
    } catch (e) { console.error(e); return []; }
  },

  add: async (data: Partial<Snippet>, user: User): Promise<Snippet> => {
    const now = new Date();
    const cleanData = {
      title: data.title || 'Untitled',
      description: data.description || '',
      code: data.code || '',
      language: data.language || 'text',
      tags: data.tags || [],
    };

    if (user.isGuest) {
      const all = JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]');
      const newItem = { 
        id: uuid(), ...cleanData, 
        createdAt: now.toISOString(), updatedAt: now.toISOString() 
      };
      localStorage.setItem(LOCAL_KEY, JSON.stringify([newItem, ...all]));
      return newItem;
    }

    const ref = await addDoc(collection(db, 'snippets'), {
      userId: user.id, ...cleanData,
      createdAt: Timestamp.fromDate(now), updatedAt: Timestamp.fromDate(now)
    });
    
    return { id: ref.id, ...cleanData, createdAt: now.toISOString(), updatedAt: now.toISOString() } as Snippet;
  },

  update: async (item: Snippet, user: User) => {
    if (user.isGuest) {
      const all = JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]');
      const idx = all.findIndex((s: Snippet) => s.id === item.id);
      if (idx > -1) {
        all[idx] = { ...item, updatedAt: new Date().toISOString() };
        localStorage.setItem(LOCAL_KEY, JSON.stringify(all));
      }
    } else {
      await updateDoc(doc(db, 'snippets', item.id), {
        title: item.title, description: item.description, code: item.code,
        language: item.language, tags: item.tags, updatedAt: Timestamp.now()
      });
    }
  },

  remove: async (id: string, user: User) => {
    if (user.isGuest) {
      const all = JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]');
      localStorage.setItem(LOCAL_KEY, JSON.stringify(all.filter((s: Snippet) => s.id !== id)));
    } else {
      await deleteDoc(doc(db, 'snippets', id));
    }
  }
};