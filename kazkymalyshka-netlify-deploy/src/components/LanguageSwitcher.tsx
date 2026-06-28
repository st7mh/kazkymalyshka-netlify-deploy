import { useAuthStore } from '../stores';
import { LOCALE_LABELS } from '../i18n';
import type { Locale } from '../types';
import { Globe } from 'lucide-react';
import { useState } from 'react';

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { locale, setLocale } = useAuthStore();
  const [open, setOpen] = useState(false);

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors"
      >
        <Globe className="w-4 h-4" />
        {LOCALE_LABELS[locale]}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-1 z-50 bg-white rounded-xl shadow-lg border border-gray-100 py-1 min-w-[140px]">
            {(Object.keys(LOCALE_LABELS) as Locale[]).map((loc) => (
              <button
                key={loc}
                onClick={() => { setLocale(loc); setOpen(false); }}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-brand-50 transition-colors ${
                  locale === loc ? 'text-brand-600 font-semibold' : 'text-gray-700'
                }`}
              >
                {LOCALE_LABELS[loc]}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
