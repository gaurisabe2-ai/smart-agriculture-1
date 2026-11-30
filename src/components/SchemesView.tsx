import React, { useMemo, useState } from 'react';
import { Check, ExternalLink, PhoneCall } from 'lucide-react';
import { Language } from '../types';
import { SCHEMES_DATA } from '../data/agriData';
import { UI_COPY } from '../data/translations';

interface SchemesViewProps {
  lang: Language;
}

export const SchemesView: React.FC<SchemesViewProps> = ({ lang }) => {
  const t = UI_COPY[lang];
  const [category, setCategory] = useState<'all' | 'income' | 'insurance' | 'irrigation' | 'soil_machinery'>('all');

  const filtered = useMemo(() => {
    if (category === 'all') return SCHEMES_DATA;
    return SCHEMES_DATA.filter((s) => s.category === category);
  }, [category]);

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{t.schemes.title}</h1>
        <p className="text-sm text-slate-600 max-w-2xl">{t.schemes.subtitle}</p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1 bg-slate-200/60 rounded-xl w-fit">
        {(
          [
            { id: 'all', label: t.schemes.all },
            { id: 'income', label: t.schemes.income },
            { id: 'insurance', label: t.schemes.insurance },
            { id: 'irrigation', label: t.schemes.irrigation },
            { id: 'soil_machinery', label: t.schemes.soilMachinery },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setCategory(tab.id)}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              category === tab.id
                ? 'bg-white text-emerald-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Schemes Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filtered.map((scheme) => (
          <article
            key={scheme.id}
            className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div>
                <p className="text-xs font-medium text-emerald-800">
                  {scheme.categoryLabel[lang]} · {scheme.portalName}
                </p>
                <h2 className="text-xl font-bold text-slate-900 mt-1">{scheme.name[lang]}</h2>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-1">
                <p className="text-xs font-semibold text-slate-900">{t.schemes.benefitLabel}</p>
                <p className="text-sm text-slate-700 leading-relaxed">{scheme.benefit[lang]}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-2">
                <p className="text-xs font-semibold text-slate-900">{t.schemes.eligibilityLabel}</p>
                <ul className="space-y-1.5">
                  {scheme.eligibility[lang].map((el, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                      <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{el}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-1">
                <p className="text-xs font-semibold text-slate-900">{t.schemes.documentsLabel}</p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {scheme.documents[lang].join(' · ')}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100">
              <a
                href={scheme.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold rounded-xl transition-colors"
              >
                <span>{t.schemes.applyBtn}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Kisan Call Centre Resource */}
      <section className="bg-emerald-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <PhoneCall className="w-5 h-5 text-emerald-300" />
            <span>{t.schemes.helplineHeading}</span>
          </h2>
          <p className="text-sm text-emerald-100 max-w-2xl">{t.schemes.helplineText}</p>
        </div>
        <a
          href="tel:18001801551"
          className="min-h-[44px] px-5 py-2.5 bg-white text-emerald-900 hover:bg-emerald-50 text-sm font-bold rounded-xl inline-flex items-center justify-center whitespace-nowrap shrink-0 tabular-nums"
        >
          1800-180-1551
        </a>
      </section>
    </div>
  );
};
