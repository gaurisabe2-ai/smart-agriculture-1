import React, { useMemo, useState } from 'react';
import { CloudRain, Droplets, Search, Sprout, Thermometer } from 'lucide-react';
import { CropInfo, Language } from '../types';
import { CROPS_DATA } from '../data/agriData';
import { UI_COPY } from '../data/translations';

interface CropsViewProps {
  lang: Language;
}

export const CropsView: React.FC<CropsViewProps> = ({ lang }) => {
  const t = UI_COPY[lang];
  const [seasonFilter, setSeasonFilter] = useState<'all' | 'kharif' | 'rabi' | 'annual'>('all');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string>(CROPS_DATA[0].id);

  const filteredCrops = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CROPS_DATA.filter((crop) => {
      if (seasonFilter !== 'all' && crop.season !== seasonFilter) return false;
      if (!q) return true;
      return (
        crop.name.en.toLowerCase().includes(q) ||
        crop.name.mr.toLowerCase().includes(q) ||
        crop.soilType.en.toLowerCase().includes(q) ||
        crop.soilType.mr.toLowerCase().includes(q)
      );
    });
  }, [seasonFilter, search]);

  const activeCrop: CropInfo | undefined =
    filteredCrops.find((c) => c.id === selectedId) || filteredCrops[0];

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{t.crops.title}</h1>
        <p className="text-sm text-slate-600 max-w-2xl">{t.crops.subtitle}</p>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-xl">
          {(
            [
              { id: 'all', label: t.crops.allSeasons },
              { id: 'kharif', label: t.crops.kharif },
              { id: 'rabi', label: t.crops.rabi },
              { id: 'annual', label: t.crops.annual },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSeasonFilter(tab.id)}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                seasonFilter === tab.id
                  ? 'bg-white text-emerald-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.crops.searchPlaceholder}
            className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-700"
          />
        </div>
      </div>

      {filteredCrops.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-sm text-slate-500">
          {lang === 'en'
            ? 'No crops matched your search filter.'
            : 'तुमच्या शोधानुसार कोणतेही पीक सापडले नाही.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Crop List Column */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 overflow-hidden">
            {filteredCrops.map((crop) => {
              const active = activeCrop?.id === crop.id;
              return (
                <button
                  key={crop.id}
                  type="button"
                  onClick={() => setSelectedId(crop.id)}
                  className={`w-full min-h-[60px] px-5 py-4 text-left flex items-center justify-between gap-3 transition-colors ${
                    active ? 'bg-emerald-50/90' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="min-w-0">
                    <p
                      className={`text-base font-semibold truncate ${
                        active ? 'text-emerald-900' : 'text-slate-900'
                      }`}
                    >
                      {crop.name[lang]}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {crop.seasonLabel[lang]} · {crop.duration[lang]}
                    </p>
                  </div>
                  <Sprout
                    className={`w-5 h-5 shrink-0 ${
                      active ? 'text-emerald-700' : 'text-slate-300'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Crop Detail Panel */}
          {activeCrop && (
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-slate-100">
                <div>
                  <p className="text-xs font-medium text-emerald-800">
                    {activeCrop.seasonLabel[lang]} · {activeCrop.duration[lang]}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                    {activeCrop.name[lang]}
                  </h2>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs text-slate-500">{t.crops.yieldLabel}</p>
                  <p className="text-base font-semibold text-emerald-900 tabular-nums">
                    {activeCrop.expectedYield[lang]}
                  </p>
                </div>
              </div>

              {/* Key Climate & Soil Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <p className="text-xs text-slate-500 flex items-center gap-1.5">
                    <Thermometer className="w-3.5 h-3.5 text-emerald-700" />
                    <span>{t.weather.temperature}</span>
                  </p>
                  <p className="text-sm font-semibold text-slate-900 tabular-nums">
                    {activeCrop.tempRange}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-500 flex items-center gap-1.5">
                    <CloudRain className="w-3.5 h-3.5 text-emerald-700" />
                    <span>{t.weather.rainfall}</span>
                  </p>
                  <p className="text-sm font-semibold text-slate-900 tabular-nums">
                    {activeCrop.rainfallRange}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-500 flex items-center gap-1.5">
                    <Droplets className="w-3.5 h-3.5 text-emerald-700" />
                    <span>{t.crops.waterLabel}</span>
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    {activeCrop.waterNeed[lang]}
                  </p>
                </div>
              </div>

              {/* Soil & Climate */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-slate-900">{t.crops.soilLabel}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {activeCrop.soilType[lang]}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-slate-900">{t.crops.climateLabel}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {activeCrop.climate[lang]}
                  </p>
                </div>
              </div>

              {/* Cultivation Steps */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <h3 className="text-base font-semibold text-slate-900">
                  {t.crops.cultivationLabel}
                </h3>
                <ol className="space-y-2.5">
                  {activeCrop.cultivationSteps[lang].map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                      <span className="font-mono text-xs font-semibold text-emerald-800 bg-emerald-50 w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Fertilizer & Harvesting */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {t.crops.fertilizerLabel}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {activeCrop.fertilizerTip[lang]}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {t.crops.harvestLabel}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {activeCrop.harvesting[lang]}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
