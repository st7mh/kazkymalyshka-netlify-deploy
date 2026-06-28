const API_BASE = '/api';

interface ApiOptions {
  method?: string;
  body?: unknown;
  headers?: Record<string, string>;
}

class ApiClient {
  private token: string | null = null;

  setToken(token: string | null) {
    this.token = token;
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }

  getToken(): string | null {
    if (!this.token) {
      this.token = localStorage.getItem('token');
    }
    return this.token;
  }

  async request<T>(endpoint: string, options: ApiOptions = {}): Promise<T> {
    const headers: Record<string, string> = {
      ...options.headers,
    };

    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    let body: BodyInit | undefined;
    if (options.body instanceof FormData) {
      body = options.body;
    } else if (options.body) {
      headers['Content-Type'] = 'application/json';
      body = JSON.stringify(options.body);
    }

    const res = await fetch(`${API_BASE}${endpoint}`, {
      method: options.method || 'GET',
      headers,
      body,
      credentials: 'include',
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Request failed' }));
      throw new Error(err.error || `HTTP ${res.status}`);
    }

    if (res.headers.get('content-type')?.includes('application/pdf')) {
      return res.blob() as unknown as T;
    }

    const data = await res.json();
    return data.data ?? data;
  }

  // Auth
  register(data: { email: string; password: string; name: string; account_type: string; locale: string }) {
    return this.request<{ user: unknown; token: string }>('/auth-register', { method: 'POST', body: data });
  }

  login(data: { email: string; password: string }) {
    return this.request<{ user: unknown; token: string }>('/auth-login', { method: 'POST', body: data });
  }

  logout() {
    return this.request('/auth-logout', { method: 'POST' });
  }

  getMe() {
    return this.request<import('../types').User>('/auth-me');
  }

  updateMe(data: { name?: string; locale?: string }) {
    return this.request<import('../types').User>('/auth-me', { method: 'PUT', body: data });
  }

  // Children
  getChildren() {
    return this.request<import('../types').Child[]>('/children');
  }

  createChild(formData: FormData) {
    return this.request<import('../types').Child>('/children', { method: 'POST', body: formData });
  }

  updateChild(id: string, data: Partial<import('../types').Child>) {
    return this.request<import('../types').Child>(`/children-id?id=${id}`, { method: 'PUT', body: data });
  }

  deleteChild(id: string) {
    return this.request(`/children-id?id=${id}`, { method: 'DELETE' });
  }

  // Books
  getBooks() {
    return this.request<import('../types').Book[]>('/books');
  }

  generateBook(data: { child_id: string; language: string }) {
    return this.request<import('../types').Book>('/books', { method: 'POST', body: data });
  }

  getBook(id: string) {
    return this.request<import('../types').Book>(`/books-id?id=${id}`);
  }

  deleteBook(id: string) {
    return this.request(`/books-id?id=${id}`, { method: 'DELETE' });
  }

  async downloadPdf(id: string): Promise<Blob> {
    const token = this.getToken();
    const res = await fetch(`${API_BASE}/books-id?id=${id}&action=pdf`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      credentials: 'include',
    });
    if (!res.ok) throw new Error('PDF download failed');
    return res.blob();
  }

  // Payments
  getPayments() {
    return this.request<import('../types').Payment[]>('/payments');
  }

  createPayment(tokens: number) {
    return this.request<{ payment_id: string; checkout_url: string; amount: number; tokens: number }>(
      '/payments',
      { method: 'POST', body: { tokens } }
    );
  }
}

export const api = new ApiClient();
