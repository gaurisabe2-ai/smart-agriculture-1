import React, { useState } from 'react';
import { ArrowRight, Sparkles, UserCheck } from 'lucide-react';
import { Farmer, Language } from '../types';
import { UI_COPY } from '../data/translations';
import { MAHARASHTRA_DISTRICTS } from '../data/agriData';

interface AuthViewProps {
  lang: Language;
  onSuccess: (farmer: Farmer, token: string) => void;
}

export const AuthView: React.FC<AuthViewProps> = ({ lang, onSuccess }) => {
  const t = UI_COPY[lang];
  const [mode, setMode] = useState<'register' | 'login'>('register');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [village, setVillage] = useState('');
  const [district, setDistrict] = useState('Pune');
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const endpoint = mode === 'register' ? '/api/auth/register' : '/api/auth/login';
      const body =
        mode === 'register'
          ? { name, mobile, village, district, pin }
          : { mobile, pin };
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setError(data.error || 'Authentication failed.');
        return;
      }
      onSuccess(data.farmer, data.token);
    } catch {
      setError(
        lang === 'en'
          ? 'Network error. Please try again.'
          : 'नेटवर्क त्रुटी. कृपया पुन्हा प्रयत्न करा.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setError('');
    setLoading(true);
    try {
      const resp = await fetch('/api/auth/demo', { method: 'POST' });
      const data = await resp.json();
      if (!resp.ok) {
        setError(data.error || 'Unable to start demo session.');
        return;
      }
      onSuccess(data.farmer, data.token);
    } catch {
      setError('Network error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto py-4 space-y-6">
      {/* Mode Switcher */}
      <div className="grid grid-cols-2 gap-1 p-1 bg-slate-200/70 rounded-xl">
        <button
          type="button"
          onClick={() => {
            setMode('register');
            setError('');
          }}
          className={`min-h-[44px] py-2 px-4 rounded-lg text-sm font-semibold transition-colors ${
            mode === 'register'
              ? 'bg-white text-emerald-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {t.auth.registerTab}
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('login');
            setError('');
          }}
          className={`min-h-[44px] py-2 px-4 rounded-lg text-sm font-semibold transition-colors ${
            mode === 'login'
              ? 'bg-white text-emerald-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {t.auth.loginTab}
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {mode === 'register' ? t.auth.registerTitle : t.auth.loginTitle}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {mode === 'register' ? t.auth.registerSubtitle : t.auth.loginSubtitle}
          </p>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-sm font-medium text-slate-800 mb-1.5">
                {t.auth.nameLabel}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.auth.namePlaceholder}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-700"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-800 mb-1.5">
              {t.auth.mobileLabel}
            </label>
            <input
              type="tel"
              required
              inputMode="numeric"
              maxLength={10}
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
              placeholder={t.auth.mobilePlaceholder}
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm tabular-nums focus:outline-none focus:border-emerald-700"
            />
          </div>

          {mode === 'register' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-800 mb-1.5">
                  {t.auth.villageLabel}
                </label>
                <input
                  type="text"
                  required
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  placeholder={t.auth.villagePlaceholder}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-800 mb-1.5">
                  {t.auth.districtLabel}
                </label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-emerald-700"
                >
                  {MAHARASHTRA_DISTRICTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-800 mb-1.5">
              {t.auth.pinLabel}
            </label>
            <input
              type="password"
              required
              inputMode="numeric"
              minLength={4}
              maxLength={8}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder={t.auth.pinPlaceholder}
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm tabular-nums focus:outline-none focus:border-emerald-700"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full min-h-[48px] px-5 py-3 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-60 text-white text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <span>{mode === 'register' ? t.auth.registerBtn : t.auth.loginBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-5 border-t border-slate-100 space-y-2.5">
          <button
            type="button"
            disabled={loading}
            onClick={handleDemoLogin}
            className="w-full min-h-[44px] px-4 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <UserCheck className="w-4 h-4" />
            <span>{t.auth.demoBtn}</span>
          </button>
          <p className="text-xs text-slate-500 text-center flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
            <span>{t.auth.demoNote}</span>
          </p>
        </div>
      </div>
    </div>
  );
};
