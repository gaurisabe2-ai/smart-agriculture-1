import React, { useEffect, useState } from 'react';
import { Check, MessageSquareText, Star, Users } from 'lucide-react';
import { Farmer, FeedbackItem, FeedbackStats, Language } from '../types';
import { MAHARASHTRA_DISTRICTS, TECH_OPTIONS } from '../data/agriData';
import { UI_COPY } from '../data/translations';

interface FeedbackViewProps {
  lang: Language;
  farmer: Farmer | null;
  authToken: string | null;
}

export const FeedbackView: React.FC<FeedbackViewProps> = ({ lang, farmer, authToken }) => {
  const t = UI_COPY[lang];

  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>([]);
  const [stats, setStats] = useState<FeedbackStats | null>(null);
  const [loadingList, setLoadingList] = useState(true);

  const [farmerName, setFarmerName] = useState(farmer?.name || '');
  const [village, setVillage] = useState(farmer?.village || '');
  const [district, setDistrict] = useState(farmer?.district || 'Pune');
  const [rating, setRating] = useState(5);
  const [awarenessLevel, setAwarenessLevel] = useState<'Beginner' | 'Aware' | 'Practicing'>('Aware');
  const [adoptedTech, setAdoptedTech] = useState<string[]>(['drip_irrigation']);
  const [interestedTech, setInterestedTech] = useState<string[]>(['agri_drones']);
  const [suggestion, setSuggestion] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (farmer) {
      setFarmerName(farmer.name);
      setVillage(farmer.village);
      setDistrict(farmer.district);
    }
  }, [farmer]);

  const loadFeedbacks = async () => {
    setLoadingList(true);
    try {
      const resp = await fetch('/api/feedback');
      if (resp.ok) {
        const data = await resp.json();
        setFeedbacks(data.feedbacks || []);
        setStats(data.stats || null);
      }
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    loadFeedbacks();
  }, []);

  const toggleSelection = (list: string[], setList: (v: string[]) => void, id: string) => {
    if (list.includes(id)) {
      setList(list.filter((item) => item !== id));
    } else {
      setList([...list, id]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setSubmitting(true);
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (authToken) {
        headers.Authorization = `Bearer ${authToken}`;
      }
      const resp = await fetch('/api/feedback', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          farmerName,
          village,
          district,
          rating,
          awarenessLevel,
          adoptedTech,
          interestedTech,
          suggestion,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setError(data.error || 'Could not submit feedback.');
        return;
      }
      setSuggestion('');
      setSuccessMsg(t.feedback.submittedSuccess);
      await loadFeedbacks();
    } catch {
      setError('Network error submitting feedback.');
    } finally {
      setSubmitting(false);
    }
  };

  const totalResp = stats?.totalResponses || 1;

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{t.feedback.title}</h1>
        <p className="text-sm text-slate-600 max-w-2xl">{t.feedback.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Feedback Form */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
          <h2 className="text-xl font-bold text-slate-900">{t.feedback.formTitle}</h2>

          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800">
              {error}
            </div>
          )}
          {successMsg && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-900 flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-800 mb-1.5">
                {t.feedback.nameLabel}
              </label>
              <input
                type="text"
                required
                value={farmerName}
                onChange={(e) => setFarmerName(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-700"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-800 mb-1.5">
                  {t.feedback.villageLabel}
                </label>
                <input
                  type="text"
                  required
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-800 mb-1.5">
                  {t.feedback.districtLabel}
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

            {/* Star Rating */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-800">
                {t.feedback.ratingLabel}
              </label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`${star} stars`}
                    className={`min-w-[44px] min-h-[44px] rounded-xl border flex items-center justify-center transition-colors ${
                      rating >= star
                        ? 'border-amber-400 bg-amber-50 text-amber-500'
                        : 'border-slate-200 bg-white text-slate-300'
                    }`}
                  >
                    <Star className="w-5 h-5 fill-current" />
                  </button>
                ))}
              </div>
            </div>

            {/* Awareness Level */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-800">
                {t.feedback.awarenessLabel}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'Beginner', label: t.feedback.beginner },
                    { id: 'Aware', label: t.feedback.aware },
                    { id: 'Practicing', label: t.feedback.practicing },
                  ] as const
                ).map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => setAwarenessLevel(lvl.id)}
                    className={`min-h-[42px] px-2.5 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                      awarenessLevel === lvl.id
                        ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {lvl.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Adopted Tech */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-800">
                {t.feedback.adoptedLabel}
              </label>
              <div className="flex flex-wrap gap-2">
                {TECH_OPTIONS.map((opt) => {
                  const selected = adoptedTech.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleSelection(adoptedTech, setAdoptedTech, opt.id)}
                      className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                        selected
                          ? 'border-emerald-700 bg-emerald-800 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {opt[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interested Tech */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-800">
                {t.feedback.interestedLabel}
              </label>
              <div className="flex flex-wrap gap-2">
                {TECH_OPTIONS.map((opt) => {
                  const selected = interestedTech.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleSelection(interestedTech, setInterestedTech, opt.id)}
                      className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                        selected
                          ? 'border-emerald-700 bg-emerald-50 text-emerald-900 font-semibold'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {opt[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-800 mb-1.5">
                {t.feedback.suggestionLabel}
              </label>
              <textarea
                required
                rows={3}
                value={suggestion}
                onChange={(e) => setSuggestion(e.target.value)}
                placeholder={t.feedback.suggestionPlaceholder}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-700"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-[48px] px-5 py-3 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-60 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              {t.feedback.submitBtn}
            </button>
          </form>
        </section>

        {/* Adoption Analytics & Recent Feedback */}
        <section className="lg:col-span-6 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <h2 className="text-xl font-bold text-slate-900">{t.feedback.adoptionStatsTitle}</h2>

            <div className="grid grid-cols-2 gap-4 pb-5 border-b border-slate-100">
              <div>
                <p className="text-xs text-slate-500 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{t.feedback.totalFarmers}</span>
                </p>
                <p className="text-3xl font-bold text-slate-900 tabular-nums mt-1">
                  {stats?.totalResponses ?? 0}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-amber-500" />
                  <span>{t.feedback.avgRating}</span>
                </p>
                <p className="text-3xl font-bold text-slate-900 tabular-nums mt-1">
                  {stats?.averageRating ?? 0} / 5
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-900">
                {t.feedback.techAdoptionHeading}
              </h3>
              <div className="space-y-3">
                {TECH_OPTIONS.map((opt) => {
                  const count = stats?.techAdoption[opt.id] ?? 0;
                  const pct = Math.round((count / totalResp) * 100);
                  return (
                    <div key={opt.id} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-slate-700">{opt[lang]}</span>
                        <span className="font-mono tabular-nums text-slate-600">
                          {count} ({pct}%)
                        </span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-700 rounded-full transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {stats && (
              <div className="pt-4 border-t border-slate-100 space-y-2">
                <h3 className="text-sm font-semibold text-slate-900">
                  {t.feedback.awarenessDistHeading}
                </h3>
                <div className="grid grid-cols-3 gap-3 text-center pt-1">
                  <div>
                    <p className="text-xl font-bold text-slate-900 tabular-nums">
                      {stats.awarenessDistribution.Beginner}
                    </p>
                    <p className="text-xs text-slate-500">{t.feedback.beginner}</p>
                  </div>
                  <div>
                    <p className="text-xl font-bold text-emerald-800 tabular-nums">
                      {stats.awarenessDistribution.Aware}
                    </p>
                    <p className="text-xs text-slate-500">{t.feedback.aware}</p>
                  </div>
                  <div>
                    <p className="text-xl font-bold text-emerald-900 tabular-nums">
                      {stats.awarenessDistribution.Practicing}
                    </p>
                    <p className="text-xs text-slate-500">{t.feedback.practicing}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <MessageSquareText className="w-5 h-5 text-emerald-700" />
              <span>{t.feedback.recentFeedbackHeading}</span>
            </h2>

            {loadingList ? (
              <p className="text-sm text-slate-500">Loading...</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {feedbacks.slice(0, 6).map((fb) => (
                  <div key={fb.id} className="py-4 first:pt-1 last:pb-0 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-900">
                        {fb.farmerName}
                        <span className="font-normal text-slate-500">
                          {' '}
                          · {fb.village}, {fb.district}
                        </span>
                      </p>
                      <span className="text-xs font-mono tabular-nums font-semibold text-amber-600 shrink-0">
                        {fb.rating}/5 ★
                      </span>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">{fb.suggestion}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
