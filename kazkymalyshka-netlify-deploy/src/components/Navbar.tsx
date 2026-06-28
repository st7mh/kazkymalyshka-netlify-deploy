import { Link } from 'react-router-dom';
import { useAuthStore } from '../stores';
import { useT } from '../hooks/useT';
import { LanguageSwitcher } from './LanguageSwitcher';
import { BookOpen, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const T = useT();
  const { isAuthenticated, user, logout } = useAuthStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gradient-to-br from-brand-400 to-lavender-500 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-lg text-gray-900">{T('appName')}</span>
          </Link>

          <div className="hidden md:flex items-center gap-3">
            <LanguageSwitcher />
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-brand-600 transition-colors">
                  {T('dashboard')}
                </Link>
                <span className="px-3 py-1 bg-brand-50 text-brand-700 rounded-full text-sm font-semibold">
                  {user?.tokens} {T('tokens')}
                </span>
                <button onClick={() => logout()} className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors">
                  {T('logout')}
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-brand-600 transition-colors">
                  {T('login')}
                </Link>
                <Link to="/register" className="px-5 py-2.5 bg-gradient-to-r from-brand-500 to-brand-600 text-white rounded-xl text-sm font-semibold shadow-sm hover:shadow-md transition-all hover:scale-[1.02]">
                  {T('getStarted')}
                </Link>
              </>
            )}
          </div>

          <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3 animate-slide-up">
          <LanguageSwitcher />
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="block py-2 text-gray-700" onClick={() => setMobileOpen(false)}>{T('dashboard')}</Link>
              <button onClick={() => { logout(); setMobileOpen(false); }} className="block py-2 text-gray-500">{T('logout')}</button>
            </>
          ) : (
            <>
              <Link to="/login" className="block py-2 text-gray-700" onClick={() => setMobileOpen(false)}>{T('login')}</Link>
              <Link to="/register" className="block py-2 text-brand-600 font-semibold" onClick={() => setMobileOpen(false)}>{T('getStarted')}</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
