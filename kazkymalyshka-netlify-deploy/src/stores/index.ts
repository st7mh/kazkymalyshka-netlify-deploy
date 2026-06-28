import { create } from 'zustand';
import type { User, Child, Book, Locale } from '../types';
import { api } from '../lib/api';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  locale: Locale;
  login: (email: string, password: string) => Promise<void>;
  register: (data: { email: string; password: string; name: string; account_type: string }) => Promise<void>;
  logout: () => Promise<void>;
  fetchUser: () => Promise<void>;
  setLocale: (locale: Locale) => void;
  updateTokens: (tokens: number) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isLoading: true,
  isAuthenticated: false,
  locale: (localStorage.getItem('locale') as Locale) || 'uk',

  login: async (email, password) => {
    const { user, token } = await api.login({ email, password });
    api.setToken(token);
    set({ user: user as User, isAuthenticated: true });
  },

  register: async (data) => {
    const locale = get().locale;
    const { user, token } = await api.register({ ...data, locale });
    api.setToken(token);
    set({ user: user as User, isAuthenticated: true });
  },

  logout: async () => {
    await api.logout().catch(() => {});
    api.setToken(null);
    set({ user: null, isAuthenticated: false });
  },

  fetchUser: async () => {
    try {
      const token = api.getToken();
      if (!token) {
        set({ isLoading: false, isAuthenticated: false });
        return;
      }
      const user = await api.getMe();
      set({ user, isAuthenticated: true, isLoading: false, locale: user.locale });
    } catch {
      api.setToken(null);
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  setLocale: (locale) => {
    localStorage.setItem('locale', locale);
    set({ locale });
    const user = get().user;
    if (user) {
      api.updateMe({ locale }).then((updated) => {
        set({ user: updated });
      }).catch(() => {});
    }
  },

  updateTokens: (tokens) => {
    const user = get().user;
    if (user) set({ user: { ...user, tokens } });
  },
}));

interface AppState {
  children: Child[];
  books: Book[];
  isGenerating: boolean;
  fetchChildren: () => Promise<void>;
  fetchBooks: () => Promise<void>;
  addChild: (formData: FormData) => Promise<Child>;
  deleteChild: (id: string) => Promise<void>;
  generateBook: (childId: string, language: string) => Promise<Book>;
  deleteBook: (id: string) => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  children: [],
  books: [],
  isGenerating: false,

  fetchChildren: async () => {
    const children = await api.getChildren();
    set({ children });
  },

  fetchBooks: async () => {
    const books = await api.getBooks();
    set({ books });
  },

  addChild: async (formData) => {
    const child = await api.createChild(formData);
    set({ children: [...get().children, child] });
    return child;
  },

  deleteChild: async (id) => {
    await api.deleteChild(id);
    set({ children: get().children.filter((c) => c.id !== id) });
  },

  generateBook: async (childId, language) => {
    set({ isGenerating: true });
    try {
      const book = await api.generateBook({ child_id: childId, language });
      set({ books: [book, ...get().books], isGenerating: false });
      const user = useAuthStore.getState().user;
      if (user) {
        useAuthStore.getState().updateTokens(user.tokens - 1);
      }
      return book;
    } catch (err) {
      set({ isGenerating: false });
      throw err;
    }
  },

  deleteBook: async (id) => {
    await api.deleteBook(id);
    set({ books: get().books.filter((b) => b.id !== id) });
  },
}));
