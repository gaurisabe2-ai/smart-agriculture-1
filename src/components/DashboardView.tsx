import React, { useState } from 'react';
import {
  CheckSquare,
  CloudSun,
  Cpu,
  Droplets,
  Landmark,
  MapPin,
  Phone,
  ScanSearch,
  Sprout,
  Square,
  Thermometer,
  Wind,
} from 'lucide-react';
import { Farmer, Language, LeafAnalysisResult, PageRoute, WeatherData } from '../types';
import { UI_COPY } from '../data/translations';

interface DashboardViewProps {
  lang: Language;
  farmer: Farmer | null;
  weather: WeatherData | null;
  recentScans: Array<{ crop: string; disease: string; status: string; timestamp: string }>;
  onNavigate: (page: PageRoute) => void;
  lastAnalysis?: LeafAnalysisResult | null;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  lang,
  farmer,
  weather,
  recentScans,
  onNavigate,
}) => {
  const t = UI_COPY[lang];
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({ 0: true });

  const toggleCheck = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  if (!farmer) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-4 max-w-xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-900">{t.nav.dashboard}</h1>
        <p className="text-sm text-slate-600">
          {lang === 'en'
            ? 'Register or sign in with your mobile number and village to personalize your farmer dashboard and local weather advisories.'
            : 'तुमचा वैयक्तिक शेतकरी डॅशबोर्ड आणि स्थानिक हवामान सल्ला पाहण्यासाठी कृपया नोंदणी किंवा लॉगिन करा.'}
        </p>
        <button
          type="button"
          onClick={() => onNavigate('auth')}
          className="min-h-[44px] px-6 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold rounded-xl transition-colors"
        >
          {t.nav.loginRegister}
        </button>
      </div>
    );
  }

  const rainMm = weather?.current.rainfallMm ?? 0;
  const windKmh = weather?.current.windKmh ?? 0;
  const tempC = weather?.current.temperatureC ?? 28;

  const smartAdvice =
    rainMm > 2
      ? lang === 'en'
        ? 'Rain detected in your district — pause fertilizer spraying and drip irrigation today.'
        : 'जिल्ह्यात पाऊस नोंदवला आहे — आज फवारणी आणि ठिबक सिंचन तात्पुरते थांबवा.'
      : windKmh > 16
      ? lang === 'en'
        ? 'Moderate wind speeds today — avoid pesticide spraying to prevent chemical drift.'
        : 'आज वाऱ्याचा वेग जास्त आहे — औषध फवारणी टाळा जेणेकरून औषध वाऱ्याने उडून जाणार नाही.'
      : tempC > 34
      ? lang === 'en'
        ? 'Warm afternoon ahead — run drip irrigation during early morning or evening hours.'
        : 'दुपारी उष्णता जास्त राहील — सकाळी लवकर किंवा संध्याकाळी ठिबक सिंचन करा.'
      : lang === 'en'
      ? 'Favorable dry weather — good window for soil moisture inspection, weeding, or scheduled spraying.'
      : 'हवामान अनुकूल आहे — ओलावा तपासणी, तण नियंत्रण किंवा नियोजित फवारणीसाठी योग्य वेळ.';

  return (
    <div className="space-y-8">
      {/* Header Profile Strip */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-emerald-800">{t.dashboard.profileHeading}</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {t.dashboard.welcome}, {farmer.name}
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-700" />
              {farmer.village}, {farmer.district}
            </span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Phone className="w-4 h-4 text-emerald-700" />
              {farmer.mobile}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('disease')}
            className="min-h-[44px] px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold rounded-xl transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <ScanSearch className="w-4 h-4" />
            <span>{t.dashboard.scanNowBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('weather')}
            className="min-h-[44px] px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap"
          >
            {t.home.openWeather}
          </button>
        </div>
      </section>

      {/* Local Weather + Smart Advisory */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-slate-900">{t.dashboard.localWeatherTitle}</h2>
            <span className="text-xs text-slate-500">{weather?.location || farmer.district}</span>
          </div>

          {weather ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-1">
              <div className="space-y-1">
                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <Thermometer className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{t.weather.temperature}</span>
                </p>
                <p className="text-2xl font-bold text-slate-900 tabular-nums">
                  {weather.current.temperatureC}°C
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <Droplets className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{t.weather.humidity}</span>
                </p>
                <p className="text-2xl font-bold text-slate-900 tabular-nums">
                  {weather.current.humidityPct}%
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <CloudSun className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{t.weather.rainfall}</span>
                </p>
                <p className="text-2xl font-bold text-slate-900 tabular-nums">
                  {weather.current.rainfallMm} mm
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <Wind className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{t.weather.wind}</span>
                </p>
                <p className="text-2xl font-bold text-slate-900 tabular-nums">
                  {weather.current.windKmh} km/h
                </p>
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-500">{t.weather.loading}</p>
          )}

          <div className="pt-4 border-t border-slate-100">
            <p className="text-xs font-semibold text-emerald-800 mb-1">{t.dashboard.advisoryTitle}</p>
            <p className="text-sm text-slate-700 leading-relaxed">{smartAdvice}</p>
          </div>
        </div>

        {/* Checklist */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">{t.dashboard.checklistTitle}</h2>
          <div className="divide-y divide-slate-100">
            {t.dashboard.checklistItems.map((item, idx) => {
              const checked = !!checkedItems[idx];
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleCheck(idx)}
                  className="w-full py-3 first:pt-1 last:pb-0 flex items-start gap-3 text-left group"
                >
                  {checked ? (
                    <CheckSquare className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-5 h-5 text-slate-300 group-hover:text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  <span
                    className={`text-sm leading-snug ${
                      checked ? 'line-through text-slate-400' : 'text-slate-700'
                    }`}
                  >
                    {item}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Scans & Quick Actions */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">{t.dashboard.recentScansTitle}</h2>
          {recentScans.length === 0 ? (
            <div className="py-6 text-center space-y-3">
              <p className="text-sm text-slate-500">{t.dashboard.noScansYet}</p>
              <button
                type="button"
                onClick={() => onNavigate('disease')}
                className="min-h-[40px] px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-semibold rounded-lg"
              >
                {t.dashboard.scanNowBtn}
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentScans.map((scan, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{scan.disease}</p>
                    <p className="text-xs text-slate-500">
                      {scan.crop} · {scan.timestamp}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-semibold ${
                      scan.status === 'healthy' ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {scan.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">{t.dashboard.quickActionsTitle}</h2>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onNavigate('crops')}
              className="min-h-[56px] p-3.5 rounded-xl border border-slate-200 hover:border-emerald-600 flex items-center gap-3 text-left transition-colors"
            >
              <Sprout className="w-5 h-5 text-emerald-700 shrink-0" />
              <span className="text-sm font-medium text-slate-800">{t.nav.crops}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('tech')}
              className="min-h-[56px] p-3.5 rounded-xl border border-slate-200 hover:border-emerald-600 flex items-center gap-3 text-left transition-colors"
            >
              <Cpu className="w-5 h-5 text-emerald-700 shrink-0" />
              <span className="text-sm font-medium text-slate-800">{t.nav.tech}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('schemes')}
              className="min-h-[56px] p-3.5 rounded-xl border border-slate-200 hover:border-emerald-600 flex items-center gap-3 text-left transition-colors"
            >
              <Landmark className="w-5 h-5 text-emerald-700 shrink-0" />
              <span className="text-sm font-medium text-slate-800">{t.nav.schemes}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('feedback')}
              className="min-h-[56px] p-3.5 rounded-xl border border-slate-200 hover:border-emerald-600 flex items-center gap-3 text-left transition-colors"
            >
              <CloudSun className="w-5 h-5 text-emerald-700 shrink-0" />
              <span className="text-sm font-medium text-slate-800">{t.nav.feedback}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
