import React, { useState } from 'react';
import { Check, Cpu, Droplets, Gauge, Thermometer } from 'lucide-react';
import { Language } from '../types';
import { SMART_TECH_DATA } from '../data/agriData';
import { UI_COPY } from '../data/translations';

interface SmartTechViewProps {
  lang: Language;
}

export const SmartTechView: React.FC<SmartTechViewProps> = ({ lang }) => {
  const t = UI_COPY[lang];
  const [moisture, setMoisture] = useState(32);
  const [fieldTemp, setFieldTemp] = useState(31);
  const [stage, setStage] = useState<'seedling' | 'vegetative' | 'flowering'>('flowering');

  // Dynamic IoT Threshold Logic
  const thresholdMin = stage === 'flowering' ? 42 : stage === 'vegetative' ? 36 : 38;
  const tempAdjustedThreshold = fieldTemp >= 35 ? thresholdMin + 4 : thresholdMin;

  let decisionType: 'irrigate' | 'optimal' | 'saturated' = 'optimal';
  if (moisture < tempAdjustedThreshold) {
    decisionType = 'irrigate';
  } else if (moisture > 72) {
    decisionType = 'saturated';
  }

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{t.tech.title}</h1>
        <p className="text-sm text-slate-600 max-w-2xl">{t.tech.subtitle}</p>
      </div>

      {/* Interactive IoT Smart Irrigation Simulator */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">{t.tech.simulatorTitle}</h2>
          <p className="text-sm text-slate-600">{t.tech.simulatorSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="flex justify-between text-sm font-medium text-slate-800 mb-2">
                <span className="flex items-center gap-1.5">
                  <Droplets className="w-4 h-4 text-emerald-700" />
                  {t.tech.moistureLabel}
                </span>
                <span className="font-mono tabular-nums font-semibold text-emerald-900">
                  {moisture}%
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={90}
                value={moisture}
                onChange={(e) => setMoisture(Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm font-medium text-slate-800 mb-2">
                <span className="flex items-center gap-1.5">
                  <Thermometer className="w-4 h-4 text-emerald-700" />
                  {t.tech.tempLabel}
                </span>
                <span className="font-mono tabular-nums font-semibold text-emerald-900">
                  {fieldTemp}°C
                </span>
              </div>
              <input
                type="range"
                min={15}
                max={45}
                value={fieldTemp}
                onChange={(e) => setFieldTemp(Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-slate-800">{t.tech.cropStageLabel}</p>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'seedling', label: t.tech.stageSeedling },
                    { id: 'vegetative', label: t.tech.stageVegetative },
                    { id: 'flowering', label: t.tech.stageFlowering },
                  ] as const
                ).map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setStage(st.id)}
                    className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                      stage === st.id
                        ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">{t.tech.pumpStatus}</span>
              <Gauge className="w-5 h-5 text-emerald-700" />
            </div>

            <div className="space-y-2">
              <p
                className={`text-lg font-bold leading-snug ${
                  decisionType === 'irrigate'
                    ? 'text-amber-700'
                    : decisionType === 'saturated'
                    ? 'text-red-700'
                    : 'text-emerald-800'
                }`}
              >
                {decisionType === 'irrigate'
                  ? t.tech.pumpOn
                  : decisionType === 'saturated'
                  ? t.tech.pumpAlert
                  : t.tech.pumpStandby}
              </p>
              <p className="text-xs text-slate-600 tabular-nums">
                {lang === 'en'
                  ? `Target root-zone trigger: ${tempAdjustedThreshold}% moisture (adjusted for ${fieldTemp}°C heat)`
                  : `लक्ष्य ओलावा मर्यादा: ${tempAdjustedThreshold}% (${fieldTemp}°C तापमानानुसार समायोजित)`}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Cards */}
      <section className="space-y-6">
        {SMART_TECH_DATA.map((item, idx) => (
          <article
            key={item.id}
            className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            {item.image ? (
              <div className="lg:col-span-4 relative min-h-[220px] bg-gradient-to-br from-emerald-900 to-emerald-700">
                <img
                  src={item.image}
                  alt={item.title[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                />
              </div>
            ) : (
              <div className="lg:col-span-4 bg-emerald-50/70 p-8 flex flex-col justify-between">
                <div className="w-12 h-12 rounded-xl bg-white border border-emerald-200 flex items-center justify-center">
                  <Cpu className="w-6 h-6 text-emerald-800" />
                </div>
                <div className="mt-8 space-y-1">
                  <p className="text-xs font-medium text-emerald-800">
                    0{idx + 1}. {item.category[lang]}
                  </p>
                  <p className="text-lg font-bold text-slate-900">{item.title[lang]}</p>
                </div>
              </div>
            )}

            <div className="lg:col-span-8 p-6 sm:p-8 space-y-5">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-emerald-800">
                  0{idx + 1}. {item.category[lang]}
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{item.title[lang]}</h2>
                <p className="text-sm text-slate-600">{item.summary[lang]}</p>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2">
                <h3 className="text-sm font-semibold text-slate-900">{t.tech.howItWorks}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.howItWorks[lang]}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-slate-900">{t.tech.keyBenefits}</h3>
                  <ul className="space-y-1.5">
                    {item.benefits[lang].map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-slate-900">{t.tech.costSubsidy}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.costAndSubsidy[lang]}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};
