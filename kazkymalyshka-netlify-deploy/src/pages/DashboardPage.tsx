import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuthStore, useAppStore } from '../stores';
import { useT } from '../hooks/useT';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { PageTransition } from '../components/PageTransition';
import { api } from '../lib/api';
import {
  Plus, BookOpen, Users, Coins, Sparkles, Trash2, Eye, Download, Loader2, CreditCard
} from 'lucide-react';
import type { Child } from '../types';

export function DashboardPage() {
  const T = useT();
  const { user, fetchUser } = useAuthStore();
  const { children, books, fetchChildren, fetchBooks, deleteBook, isGenerating } = useAppStore();
  const [searchParams] = useSearchParams();
  const [showPayment, setShowPayment] = useState(false);
  const [tokenAmount, setTokenAmount] = useState(1);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchChildren();
    fetchBooks();
    const payment = searchParams.get('payment');
    if (payment === 'success') {
      setMessage(T('purchaseSuccess'));
      fetchUser();
    } else if (payment === 'cancelled') {
      setMessage(T('purchaseCancelled'));
    }
  }, []);

  const handleBuyTokens = async () => {
    setPaymentLoading(true);
    try {
      const result = await api.createPayment(tokenAmount);
      window.location.href = result.checkout_url;
    } catch (err) {
      setMessage(err instanceof Error ? err.message : T('error'));
    } finally {
      setPaymentLoading(false);
    }
  };

  const handleDownloadPdf = async (bookId: string, title: string) => {
    try {
      const blob = await api.downloadPdf(bookId);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${title}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      setMessage(T('error'));
    }
  };

  const getChildName = (childId: string) => {
    return children.find((c) => c.id === childId)?.name || '';
  };

  return (
    <PageTransition className="min-h-screen pt-24 pb-12 px-4 bg-gradient-to-b from-brand-50/50 to-white">
      <div className="max-w-6xl mx-auto">
        {message && (
          <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-xl text-sm flex items-center justify-between">
            {message}
            <button onClick={() => setMessage('')} className="text-green-500 hover:text-green-700">✕</button>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold text-gray-900">
              {user?.account_type === 'educator' ? T('educatorDashboard') : T('dashboard')}
            </h1>
            <p className="text-gray-500 mt-1">{user?.name}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-gray-100 shadow-sm">
              <Coins className="w-5 h-5 text-brand-500" />
              <span className="font-bold text-gray-900">{user?.tokens || 0}</span>
              <span className="text-sm text-gray-500">{T('tokens')}</span>
            </div>
            <Button size="sm" onClick={() => setShowPayment(!showPayment)}>
              <CreditCard className="w-4 h-4" />
              {T('buyTokens')}
            </Button>
          </div>
        </div>

        {/* Payment Modal */}
        {showPayment && (
          <Card className="p-6 mb-8 animate-slide-up">
            <h3 className="font-display text-lg font-bold mb-4">{T('buyTokens')}</h3>
            <p className="text-sm text-gray-500 mb-4">{T('tokenPrice')}</p>
            <div className="flex items-center gap-4 mb-4">
              <label className="text-sm font-medium text-gray-700">{T('tokensToBuy')}</label>
              <input
                type="number"
                min={1}
                max={100}
                value={tokenAmount}
                onChange={(e) => setTokenAmount(parseInt(e.target.value) || 1)}
                className="w-20 px-3 py-2 rounded-lg border border-gray-200 text-center"
              />
              <span className="text-gray-500">= ${tokenAmount * 7}</span>
            </div>
            <div className="flex gap-3">
              <Button onClick={handleBuyTokens} loading={paymentLoading}>{T('proceedToPayment')}</Button>
              <Button variant="ghost" onClick={() => setShowPayment(false)}>{T('cancel')}</Button>
            </div>
          </Card>
        )}

        {/* Children Section */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl font-bold text-gray-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-brand-500" />
              {T('myChildren')}
            </h2>
            <Link to="/children/new">
              <Button size="sm"><Plus className="w-4 h-4" />{T('addChild')}</Button>
            </Link>
          </div>

          {children.length === 0 ? (
            <Card className="p-8 text-center">
              <Users className="w-12 h-12 mx-auto text-gray-300 mb-3" />
              <p className="text-gray-500">{T('noChildren')}</p>
              <Link to="/children/new" className="inline-block mt-4">
                <Button size="sm"><Plus className="w-4 h-4" />{T('addChild')}</Button>
              </Link>
            </Card>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {children.map((child: Child) => (
                <Card key={child.id} className="p-5">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-100 to-lavender-100 flex items-center justify-center overflow-hidden flex-shrink-0">
                      {child.photo_path ? (
                        <img src={child.photo_path} alt={child.name} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-2xl font-bold text-brand-400">{child.name[0]}</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 truncate">{child.name}</h3>
                      <p className="text-sm text-gray-500">{child.age} {T('childAge').toLowerCase()}</p>
                    </div>
                  </div>
                  {child.traits.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {child.traits.map((trait) => (
                        <span key={trait} className="px-2 py-0.5 bg-brand-50 text-brand-600 rounded-full text-xs">{trait}</span>
                      ))}
                    </div>
                  )}
                  <Link to={`/generate?child=${child.id}`} className="block mt-4">
                    <Button size="sm" className="w-full" disabled={isGenerating}>
                      <Sparkles className="w-4 h-4" />{T('generateBook')}
                    </Button>
                  </Link>
                </Card>
              ))}
            </div>
          )}
        </section>

        {/* Books Section */}
        <section>
          <h2 className="font-display text-xl font-bold text-gray-900 flex items-center gap-2 mb-4">
            <BookOpen className="w-5 h-5 text-brand-500" />
            {T('myBooks')}
          </h2>

          {isGenerating && (
            <Card className="p-6 mb-4 flex items-center gap-4">
              <Loader2 className="w-6 h-6 text-brand-500 animate-spin" />
              <div>
                <p className="font-semibold text-gray-900">{T('generatingBook')}</p>
                <p className="text-sm text-gray-500">{T('generatingDesc')}</p>
              </div>
            </Card>
          )}

          {books.length === 0 && !isGenerating ? (
            <Card className="p-8 text-center">
              <BookOpen className="w-12 h-12 mx-auto text-gray-300 mb-3" />
              <p className="text-gray-500">{T('noBooks')}</p>
            </Card>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {books.map((book) => (
                <Card key={book.id} className="overflow-hidden">
                  <div className="h-40 bg-gradient-to-br from-brand-100 to-lavender-100 flex items-center justify-center">
                    {book.cover_image_path ? (
                      <img src={book.cover_image_path} alt={book.title} className="w-full h-full object-cover" />
                    ) : book.status === 'generating' ? (
                      <Loader2 className="w-8 h-8 text-brand-400 animate-spin" />
                    ) : (
                      <BookOpen className="w-10 h-10 text-brand-300" />
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 truncate">{book.title || '...'}</h3>
                    <p className="text-sm text-gray-500">{getChildName(book.child_id)}</p>
                    {book.status === 'completed' && (
                      <div className="flex gap-2 mt-3">
                        <Link to={`/book/${book.id}`} className="flex-1">
                          <Button size="sm" variant="secondary" className="w-full">
                            <Eye className="w-4 h-4" />{T('viewBook')}
                          </Button>
                        </Link>
                        <Button size="sm" variant="ghost" onClick={() => handleDownloadPdf(book.id, book.title)}>
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="danger" onClick={() => deleteBook(book.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                    {book.status === 'failed' && (
                      <p className="text-sm text-red-500 mt-2">{book.error_message || T('bookFailed')}</p>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    </PageTransition>
  );
}
