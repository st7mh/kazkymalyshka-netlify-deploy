import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores';
import { useT } from '../hooks/useT';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { PageTransition } from '../components/PageTransition';
import { BookOpen } from 'lucide-react';

export function RegisterPage() {
  const T = useT();
  const navigate = useNavigate();
  const register = useAuthStore((s) => s.register);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', account_type: 'parent' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 8) {
      setError(T('minPassword'));
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError(T('passwordsNoMatch'));
      return;
    }
    setLoading(true);
    try {
      await register({ email: form.email, password: form.password, name: form.name, account_type: form.account_type });
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : T('error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageTransition className="min-h-screen flex items-center justify-center px-4 pt-16 pb-8 bg-gradient-to-br from-brand-50 via-white to-lavender-50">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-brand-400 to-lavender-500 rounded-2xl flex items-center justify-center shadow-lg">
            <BookOpen className="w-7 h-7 text-white" />
          </div>
          <h1 className="font-display text-2xl font-bold text-gray-900">{T('createAccount')}</h1>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-5">
          {error && (
            <div className="p-3 bg-red-50 text-red-600 rounded-xl text-sm">{error}</div>
          )}
          <Input label={T('name')} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Input label={T('email')} type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <Input label={T('password')} type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          <Input label={T('confirmPassword')} type="password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} required />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{T('accountType')}</label>
            <div className="grid grid-cols-2 gap-3">
              {(['parent', 'educator'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setForm({ ...form, account_type: type })}
                  className={`p-3 rounded-xl border-2 text-sm font-medium transition-all ${
                    form.account_type === type
                      ? 'border-brand-500 bg-brand-50 text-brand-700'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {T(type)}
                </button>
              ))}
            </div>
          </div>

          <Button type="submit" className="w-full" loading={loading}>{T('register')}</Button>
          <p className="text-center text-sm text-gray-500">
            {T('alreadyHaveAccount')}{' '}
            <Link to="/login" className="text-brand-600 font-semibold hover:underline">{T('login')}</Link>
          </p>
        </form>
      </div>
    </PageTransition>
  );
}
