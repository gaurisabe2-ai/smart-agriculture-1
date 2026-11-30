import React from 'react';
import {
  ArrowRight,
  CloudSun,
  Cpu,
  Droplets,
  Landmark,
  MessageSquareText,
  ScanSearch,
  Sprout,
  Thermometer,
  Wind,
} from 'lucide-react';
import { Farmer, Language, PageRoute, WeatherData } from '../types';
import { UI_COPY } from '../data/translations';

interface HomeViewProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
  farmer: Farmer | null;
  weather: WeatherData | null;
}

export const HomeView: React.FC<HomeViewProps> = ({ lang, onNavigate, farmer, weather }) => {
  const t = UI_COPY[lang];

  const modules: Array<{
    id: PageRoute;
    title: string;
    desc: string;
    icon: React.ReactNode;
    meta: string;
  }> = [
    {
      id: 'weather',
      title: t.nav.weather,
      desc:
        lang === 'en'
          ? 'Live temperature, humidity, rainfall, and 5-day farm planning forecast.'
          : 'ताजे तापमान, आर्द्रता, पाऊस आणि ५ दिवसांचा शेती हवामान अंदाज.',
      icon: <CloudSun className="w-5 h-5 text-emerald-700" />,
      meta: lang === 'en' ? 'Open-Meteo Live' : 'ताजे हवामान',
    },
    {
      id: 'crops',
      title: t.nav.crops,
      desc:
        lang === 'en'
          ? 'Soil suitability, climate, sowing, nutrition, and harvesting guides for 8 crops.'
          : '८ प्रमुख पिकांची माती, हवामान, लागवड, खत आणि कापणी माहिती.',
      icon: <Sprout className="w-5 h-5 text-emerald-700" />,
      meta: lang === 'en' ? 'Kharif · Rabi · Annual' : 'खरीप · रब्बी · वार्षिक',
    },
    {
      id: 'tech',
      title: t.nav.tech,
      desc:
        lang === 'en'
          ? 'IoT drip automation, agricultural drones, moisture sensors, and live pump simulator.'
          : 'IoT ठिबक सिंचन, कृषी ड्रोन, ओलावा सेन्सर व सिंचन सिम्युलेटर.',
      icon: <Cpu className="w-5 h-5 text-emerald-700" />,
      meta: lang === 'en' ? 'Interactive Simulator' : 'सिंचन सिम्युलेटर',
    },
    {
      id: 'disease',
      title: t.nav.disease,
      desc:
        lang === 'en'
          ? 'Upload a crop leaf photo for AI disease detection and prevention guidance.'
          : 'पानाचा फोटो अपलोड करून AI द्वारे रोग ओळख आणि उपाय मिळवा.',
      icon: <ScanSearch className="w-5 h-5 text-emerald-700" />,
      meta: lang === 'en' ? 'AI Leaf Scanner' : 'AI पान तपासणी',
    },
    {
      id: 'schemes',
      title: t.nav.schemes,
      desc:
        lang === 'en'
          ? 'PM-KISAN, PMFBY, MahaDBT drip & machinery subsidies with official links.'
          : 'PM-KISAN, पीक विमा, महाडीबीटी अनुदान व अधिकृत अर्ज पोर्टल.',
      icon: <Landmark className="w-5 h-5 text-emerald-700" />,
      meta: lang === 'en' ? 'Central & Maharashtra' : 'केंद्र व महाराष्ट्र योजना',
    },
    {
      id: 'feedback',
      title: t.nav.feedback,
      desc:
        lang === 'en'
          ? 'Share suggestions and view community smart farming adoption insights.'
          : 'तुमचा अभिप्राय नोंदवा आणि शेतकऱ्यांचा तंत्रज्ञान वापर पहा.',
      icon: <MessageSquareText className="w-5 h-5 text-emerald-700" />,
      meta: lang === 'en' ? 'Farmer Community' : 'शेतकरी समुदाय',
    },
  ];

  return (
    <div className="space-y-10">
      {/* Hero Split Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="text-xs font-medium text-emerald-800 tracking-wide">
              {t.home.eyebrow}
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight [text-wrap:balance] max-w-2xl">
              {t.home.heroTitle}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-xl">
              {t.home.heroSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('disease')}
              className="min-h-[44px] px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold rounded-xl transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <ScanSearch className="w-4 h-4" />
              <span>{t.home.primaryCta}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('weather')}
              className="min-h-[44px] px-5 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              {t.home.secondaryCta}
            </button>
            {!farmer && (
              <button
                type="button"
                onClick={() => onNavigate('auth')}
                className="min-h-[44px] px-4 py-2.5 text-slate-700 hover:text-emerald-900 text-sm font-medium underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                {t.home.farmerCta}
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-[340px] bg-gradient-to-br from-emerald-900 to-emerald-700">
          <img
            src="/src/assets/images/hero_smart_farm_1796031063165.jpg"
            alt={
              lang === 'en'
                ? 'Lush green agricultural crops with smart drip irrigation mist in morning sunlight'
                : 'सकाळच्या सूर्यप्रकाशात हिरवेगार शेत आणि ठिबक सिंचन'
            }
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover lg:absolute lg:inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex flex-col justify-end p-5 text-white">
            <p className="text-xs text-emerald-200 font-medium">{t.home.weatherCardTitle}</p>
            {weather ? (
              <div className="mt-1 flex items-end justify-between gap-4">
                <div>
                  <p className="text-lg font-semibold leading-snug">{weather.location}</p>
                  <p className="text-xs text-slate-200">
                    {lang === 'mr' ? weather.current.conditionMr : weather.current.condition}
                  </p>
                </div>
                <div className="text-right tabular-nums">
                  <p className="text-2xl font-bold">{weather.current.temperatureC}°C</p>
                  <p className="text-xs text-slate-200">
                    {weather.current.humidityPct}% RH · {weather.current.rainfallMm} mm
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-200 mt-1">{t.weather.loading}</p>
            )}
          </div>
        </div>
      </section>

      {/* Full-Width Quantitative Strip */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
            <Droplets className="w-5 h-5 text-emerald-700" />
          </div>
          <p className="text-sm font-medium text-slate-800 tabular-nums">{t.home.statWater}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
            <Wind className="w-5 h-5 text-emerald-700" />
          </div>
          <p className="text-sm font-medium text-slate-800 tabular-nums">{t.home.statYield}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
            <Thermometer className="w-5 h-5 text-emerald-700" />
          </div>
          <p className="text-sm font-medium text-slate-800">{t.home.statLanguages}</p>
        </div>
      </section>

      {/* Core Modules Grid */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{t.home.modulesHeading}</h2>
            <p className="text-sm text-slate-600 mt-1">{t.home.modulesSubheading}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('weather')}
            className="text-sm font-semibold text-emerald-800 hover:text-emerald-900 flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap"
          >
            <span>{t.home.openWeather}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {modules.map((mod) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => onNavigate(mod.id)}
              className="group text-left bg-white border border-slate-200 hover:border-emerald-600 rounded-xl p-6 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
                    {mod.icon}
                  </div>
                  <span className="text-xs text-slate-500 font-medium">{mod.meta}</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 group-hover:text-emerald-800 transition-colors">
                  {mod.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{mod.desc}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-800">
                <span>{lang === 'en' ? 'Open module' : 'विभाग पहा'}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
