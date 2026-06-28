import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import { useT } from '../hooks/useT';
import { Button } from '../components/Button';
import { PageTransition } from '../components/PageTransition';
import type { Book } from '../types';
import { ArrowLeft, ChevronLeft, ChevronRight, Download, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function BookReaderPage() {
  const T = useT();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [book, setBook] = useState<Book | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    if (id) {
      api.getBook(id).then(setBook).catch(() => navigate('/dashboard')).finally(() => setLoading(false));
    }
  }, [id]);

  const totalPages = book ? book.pages.length + 1 : 0; // +1 for cover

  const goToPage = (page: number) => {
    setDirection(page > currentPage ? 1 : -1);
    setCurrentPage(page);
  };

  const handleDownload = async () => {
    if (!book) return;
    try {
      const blob = await api.downloadPdf(book.id);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${book.title}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      /* handled silently */
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-brand-500 animate-spin" />
      </div>
    );
  }

  if (!book || book.status !== 'completed') {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <Loader2 className="w-10 h-10 text-brand-400 animate-spin mx-auto mb-4" />
          <p className="text-gray-500">{T('generatingBook')}</p>
        </div>
      </div>
    );
  }

  const isCover = currentPage === 0;
  const pageData = isCover ? null : book.pages[currentPage - 1];

  return (
    <PageTransition className="min-h-screen bg-gradient-to-b from-brand-50/30 to-lavender-50/30 flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/80 backdrop-blur border-b border-gray-100">
        <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 text-gray-500 hover:text-gray-700">
          <ArrowLeft className="w-4 h-4" />{T('back')}
        </button>
        <h1 className="font-display font-bold text-gray-900 truncate max-w-[200px] sm:max-w-none">{book.title}</h1>
        <Button size="sm" variant="ghost" onClick={handleDownload}>
          <Download className="w-4 h-4" />
        </Button>
      </div>

      {/* Book viewer */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentPage}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden"
            >
              {isCover ? (
                <div className="aspect-[3/4] flex flex-col">
                  {book.cover_image_path && (
                    <div className="flex-1">
                      <img src={book.cover_image_path} alt={book.title} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="p-8 text-center bg-gradient-to-t from-brand-50">
                    <h2 className="font-display text-3xl font-black text-gray-900">{book.title}</h2>
                  </div>
                </div>
              ) : pageData ? (
                <div className="aspect-[3/4] flex flex-col">
                  {pageData.image_path && (
                    <div className="flex-1 min-h-0">
                      <img src={pageData.image_path} alt="" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="p-6 sm:p-8 bg-white">
                    <p className="text-gray-800 text-base sm:text-lg leading-relaxed text-center font-body">
                      {pageData.text}
                    </p>
                  </div>
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 0}
            >
              <ChevronLeft className="w-4 h-4" />{T('previous')}
            </Button>
            <span className="text-sm text-gray-500">
              {T('page')} {currentPage + 1} {T('of')} {totalPages}
            </span>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage >= totalPages - 1}
            >
              {T('next')}<ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
