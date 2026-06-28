import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores';
import { useT } from '../hooks/useT';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { PageTransition } from '../components/PageTransition';
import { BookOpen } from 'lucide-react';

export function LoginPage() {
  const T = useT();
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : T('error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageTransition className="min-h-screen flex items-center justify-center px-4 pt-16 bg-gradient-to-br from-brand-50 via-white to-lavender-50">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-brand-400 to-lavender-500 rounded-2xl flex items-center justify-center shadow-lg">
            <BookOpen className="w-7 h-7 text-white" />
          </div>
          <h1 className="font-display text-2xl font-bold text-gray-900">{T('welcomeBack')}</h1>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-5">
          {error && (
            <div className="p-3 bg-red-50 text-red-600 rounded-xl text-sm">{error}</div>
          )}
          <Input label={T('email')} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input label={T('password')} type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <Button type="submit" className="w-full" loading={loading}>{T('login')}</Button>
          <p className="text-center text-sm text-gray-500">
            {T('noAccount')}{' '}
            <Link to="/register" className="text-brand-600 font-semibold hover:underline">{T('register')}</Link>
          </p>
        </form>
      </div>
    </PageTransition>
  );
}
