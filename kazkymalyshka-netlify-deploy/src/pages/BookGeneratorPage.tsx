import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuthStore, useAppStore } from '../stores';
import { useT } from '../hooks/useT';
import { LOCALE_LABELS } from '../i18n';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { PageTransition } from '../components/PageTransition';
import type { Child, Locale } from '../types';
import { ArrowLeft, Sparkles, Loader2 } from 'lucide-react';

export function BookGeneratorPage() {
  const T = useT();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuthStore();
  const { children, fetchChildren, generateBook, isGenerating } = useAppStore();
  const [selectedChild, setSelectedChild] = useState(searchParams.get('child') || '');
  const [language, setLanguage] = useState<Locale>('uk');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchChildren();
  }, []);

  const handleGenerate = async () => {
    if (!selectedChild) return;
    if (!user || user.tokens < 1) {
      setError(T('insufficientTokens'));
      return;
    }
    setError('');
    try {
      const book = await generateBook(selectedChild, language);
      navigate(`/book/${book.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : T('error'));
    }
  };

  if (isGenerating) {
    return (
      <PageTransition className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-b from-brand-50/50 to-white">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-brand-100 to-lavender-100 rounded-3xl flex items-center justify-center">
            <Loader2 className="w-10 h-10 text-brand-500 animate-spin" />
          </div>
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">{T('generatingBook')}</h2>
          <p className="text-gray-500">{T('generatingDesc')}</p>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition className="min-h-screen pt-24 pb-12 px-4 bg-gradient-to-b from-brand-50/50 to-white">
      <div className="max-w-lg mx-auto">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" />{T('back')}
        </button>

        <h1 className="font-display text-2xl font-bold text-gray-900 mb-6">{T('generateNewBook')}</h1>

        {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-xl text-sm">{error}</div>}

        <Card className="p-6 space-y-6">
          {/* Select child */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">{T('selectChild')}</label>
            {children.length === 0 ? (
              <p className="text-gray-500 text-sm">{T('noChildren')}</p>
            ) : (
              <div className="space-y-2">
                {children.map((child: Child) => (
                  <button
                    key={child.id}
                    onClick={() => setSelectedChild(child.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${
                      selectedChild === child.id
                        ? 'border-brand-500 bg-brand-50'
                        : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-100 to-lavender-100 flex items-center justify-center overflow-hidden">
                      {child.photo_path ? (
                        <img src={child.photo_path} alt={child.name} className="w-full h-full object-cover" />
                      ) : (
                        <span className="font-bold text-brand-400">{child.name[0]}</span>
                      )}
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-gray-900">{child.name}</div>
                      <div className="text-sm text-gray-500">{child.age}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Select language */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">{T('bookLanguage')}</label>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(LOCALE_LABELS) as Locale[]).map((loc) => (
                <button
                  key={loc}
                  onClick={() => setLanguage(loc)}
                  className={`p-3 rounded-xl border-2 text-sm font-medium transition-all ${
                    language === loc
                      ? 'border-brand-500 bg-brand-50 text-brand-700'
                      : 'border-gray-100 text-gray-600 hover:border-gray-200'
                  }`}
                >
                  {LOCALE_LABELS[loc]}
                </button>
              ))}
            </div>
          </div>

          {/* Token info */}
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl text-sm">
            <span className="text-gray-600">{T('tokens')}: <strong>{user?.tokens || 0}</strong></span>
            <span className="text-gray-500">1 {T('tokens').toLowerCase()} = 1 {T('books').toLowerCase().slice(0, -1)}</span>
          </div>

          <Button
            className="w-full"
            size="lg"
            onClick={handleGenerate}
            disabled={!selectedChild || !user || user.tokens < 1}
          >
            <Sparkles className="w-5 h-5" />
            {T('generateBook')}
          </Button>
        </Card>
      </div>
    </PageTransition>
  );
}
