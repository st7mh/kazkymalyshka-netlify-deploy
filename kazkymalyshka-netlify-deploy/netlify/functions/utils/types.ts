export type AccountType = 'parent' | 'educator';
export type BookStatus = 'pending' | 'generating' | 'completed' | 'failed';
export type Locale = 'uk' | 'en' | 'ru' | 'pl';
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';

export interface User {
  id: string;
  email: string;
  password_hash: string;
  name: string;
  account_type: AccountType;
  tokens: number;
  locale: Locale;
  created_at: string;
  updated_at: string;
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
  status: BookStatus;
  pages: BookPage[];
  cover_image_path: string | null;
  error_message: string | null;
  created_at: string;
  updated_at: string;
}

export interface Payment {
  id: string;
  user_id: string;
  external_id: string | null;
  amount_usd: number;
  tokens: number;
  status: PaymentStatus;
  checkout_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface GenerationLog {
  id: string;
  user_id: string;
  book_id: string;
  created_at: string;
}

export interface StoryJson {
  title: string;
  pages: Array<{ text: string; image_prompt: string }>;
}

export interface AuthPayload {
  userId: string;
  email: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
