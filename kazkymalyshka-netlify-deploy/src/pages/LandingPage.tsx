import { Link } from 'react-router-dom';
import { useT } from '../hooks/useT';
import { Button } from '../components/Button';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { BookOpen, Sparkles, Heart, Download, ArrowRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export function LandingPage() {
  const T = useT();

  const steps = [
    { num: '1', title: T('step1Title'), desc: T('step1Desc'), icon: Heart },
    { num: '2', title: T('step2Title'), desc: T('step2Desc'), icon: Sparkles },
    { num: '3', title: T('step3Title'), desc: T('step3Desc'), icon: BookOpen },
  ];

  const features = [
    { title: T('feature1Title'), desc: T('feature1Desc'), icon: Heart, color: 'from-pink-400 to-rose-500' },
    { title: T('feature2Title'), desc: T('feature2Desc'), icon: Sparkles, color: 'from-lavender-400 to-purple-500' },
    { title: T('feature3Title'), desc: T('feature3Desc'), icon: Download, color: 'from-sky-400 to-blue-500' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50 via-white to-lavender-50" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-brand-200/30 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-lavender-200/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-100/80 rounded-full text-brand-700 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                {T('tagline')}
              </div>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 leading-tight whitespace-pre-line">
                {T('heroTitle')}
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
                {T('heroSubtitle')}
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/register">
                  <Button size="lg" className="min-w-[200px]">
                    {T('getStarted')}
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="secondary" size="lg" className="min-w-[200px]">
                    {T('login')}
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Decorative book preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16 flex justify-center"
          >
            <div className="relative">
              <div className="w-64 h-80 sm:w-80 sm:h-96 bg-gradient-to-br from-brand-300 to-lavender-400 rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500 flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <BookOpen className="w-16 h-16 mx-auto mb-4 opacity-80" />
                  <p className="font-display text-2xl font-bold">✨</p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-yellow-300 rounded-full flex items-center justify-center shadow-lg animate-float">
                <Star className="w-6 h-6 text-yellow-700" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-16">
            {T('howItWorks')}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-brand-100 to-lavender-100 rounded-2xl flex items-center justify-center">
                  <step.icon className="w-8 h-8 text-brand-600" />
                </div>
                <div className="text-sm font-bold text-brand-500 mb-2">0{step.num}</div>
                <h3 className="font-display text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-16">
            {T('features')}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feat.color} flex items-center justify-center mb-5`}>
                  <feat.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display text-lg font-bold text-gray-900 mb-2">{feat.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-white">
        <div className="max-w-lg mx-auto px-4 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{T('pricing')}</h2>
          <p className="text-gray-600 mb-10">{T('pricingDesc')}</p>
          <div className="bg-gradient-to-br from-brand-50 to-lavender-50 rounded-3xl p-10 border border-brand-100">
            <div className="text-5xl font-display font-black text-gray-900">$7</div>
            <div className="text-gray-600 mt-2">{T('perBook')}</div>
            <div className="mt-6 text-sm text-gray-500">{T('tokenPrice')}</div>
            <Link to="/register" className="block mt-8">
              <Button size="lg" className="w-full">{T('getStarted')}</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-brand-500 to-lavender-600">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">{T('cta')}</h2>
          <p className="text-brand-100 text-lg mb-8">{T('ctaDesc')}</p>
          <Link to="/register">
            <Button size="lg" variant="secondary" className="bg-white text-brand-700 hover:bg-brand-50">
              {T('getStarted')}
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-gray-900 text-gray-400 text-center text-sm">
        <div className="flex items-center justify-center gap-2 mb-4">
          <BookOpen className="w-5 h-5" />
          <span className="font-display font-bold text-white">{T('appName')}</span>
        </div>
        <LanguageSwitcher className="flex justify-center mb-4" />
        <p>&copy; {new Date().getFullYear()} {T('appName')}</p>
      </footer>
    </div>
  );
}
