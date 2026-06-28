export type Locale = 'uk' | 'en' | 'ru' | 'pl';

export interface User {
  id: string;
  email: string;
  name: string;
  account_type: 'parent' | 'educator';
  tokens: number;
  locale: Locale;
  created_at: string;
}

export interface Child {
  id: string;
  user_id: string;
  name: string;
  age: number;
  photo_path: string | null;
  traits: string[];
  created_at: string;
  updated_at: string;
}

export interface BookPage {
  text: string;
  image_prompt: string;
  image_path: string | null;
}

export interface Book {
  id: string;
  user_id: string;
  child_id: string;
  title: string;
  language: Locale;
  status: 'pending' | 'generating' | 'completed' | 'failed';
  pages: BookPage[];
  cover_image_path: string | null;
  error_message: string | null;
  created_at: string;
  updated_at: string;
}

export interface Payment {
  id: string;
  amount_usd: number;
  tokens: number;
  status: string;
  created_at: string;
}
