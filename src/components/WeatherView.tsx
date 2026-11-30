import React, { useState } from 'react';
import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Droplets,
  Search,
  Sun,
  Thermometer,
  Wind,
} from 'lucide-react';
import { Language, WeatherData } from '../types';
import { UI_COPY } from '../data/translations';

interface WeatherViewProps {
  lang: Language;
  weather: WeatherData | null;
  loading: boolean;
  error: string;
  selectedDistrict: string;
  onSelectDistrict: (district: string) => void;
}

const QUICK_DISTRICTS = [
  'Pune',
  'Nashik',
  'Nagpur',
  'Kolhapur',
  'Satara',
  'Ahmednagar',
  'Solapur',
  'Latur',
  'Jalgaon',
  'Amravati',
];

function renderWeatherIcon(icon: string, className = 'w-6 h-6') {
  switch (icon) {
    case 'sun':
      return <Sun className={`${className} text-amber-500`} />;
    case 'cloud-sun':
      return <CloudSun className={`${className} text-amber-500`} />;
    case 'cloud-fog':
      return <CloudFog className={`${className} text-slate-500`} />;
    case 'cloud-drizzle':
      return <CloudDrizzle className={`${className} text-sky-600`} />;
    case 'cloud-rain':
      return <CloudRain className={`${className} text-sky-700`} />;
    case 'cloud-lightning':
      return <CloudLightning className={`${className} text-indigo-700`} />;
    default:
      return <Cloud className={`${className} text-slate-500`} />;
  }
}

export const WeatherView: React.FC<WeatherViewProps> = ({
  lang,
  weather,
  loading,
  error,
  selectedDistrict,
  onSelectDistrict,
}) => {
  const t = UI_COPY[lang];
  const [searchInput, setSearchInput] = useState(selectedDistrict);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = searchInput.trim();
    if (cleaned) {
      onSelectDistrict(cleaned);
    }
  };

  const getFarmAdvisories = (w: WeatherData) => {
    const items: Array<{ title: string; detail: string }> = [];
    const maxRainNext3 = Math.max(...w.daily.slice(0, 3).map((d) => d.rainfallMm), 0);

    if (w.current.rainfallMm > 1 || maxRainNext3 >= 8) {
      items.push({
        title: lang === 'en' ? 'Spray & Irrigation Hold' : 'फवारणी व सिंचन नियोजन',
        detail:
          lang === 'en'
            ? 'Rainfall is expected within the next 72 hours. Delay foliar spraying and skip scheduled drip cycles to avoid runoff.'
            : 'पुढील ७२ तासांत पावसाची शक्यता आहे. औषध फवारणी पुढे ढकला आणि ठिबक सिंचन तात्पुरते बंद ठेवा.',
      });
    } else {
      items.push({
        title: lang === 'en' ? 'Irrigation Schedule' : 'सिंचन वेळापत्रक',
        detail:
          lang === 'en'
            ? 'Dry conditions ahead. Irrigate during cool morning or evening hours to reduce evaporation loss.'
            : 'पुढील काही दिवस हवामान कोरडे राहील. बाष्पीभवन टाळण्यासाठी सकाळी लवकर किंवा संध्याकाळी पाणी द्या.',
      });
    }

    if (w.current.windKmh > 15) {
      items.push({
        title: lang === 'en' ? 'Wind Caution for Spraying' : 'वाऱ्यामुळे फवारणी सावधगिरी',
        detail:
          lang === 'en'
            ? `Wind speed is ${w.current.windKmh} km/h. Wait until wind drops below 12 km/h before drone or manual spraying.`
            : `सध्या वाऱ्याचा वेग ${w.current.windKmh} किमी/तास आहे. १२ किमी/तास पेक्षा कमी वारा असतानाच फवारणी करा.`,
      });
    } else {
      items.push({
        title: lang === 'en' ? 'Calm Spraying Window' : 'फवारणीसाठी अनुकूल वारा',
        detail:
          lang === 'en'
            ? `Low wind (${w.current.windKmh} km/h) supports uniform droplet coverage without chemical drift.`
            : `वाऱ्याचा वेग कमी (${w.current.windKmh} किमी/तास) असल्याने फवारणी एकसमान बसते.`,
      });
    }

    if (w.current.humidityPct >= 75) {
      items.push({
        title: lang === 'en' ? 'Fungal Disease Alert' : 'बुरशीजन्य रोगाचा धोका',
        detail:
          lang === 'en'
            ? `High humidity (${w.current.humidityPct}%) increases blight and powdery mildew risk in Tomato, Onion, and Grapes.`
            : `जास्त आर्द्रतेमुळे (${w.current.humidityPct}%) टोमॅटो, कांदा व द्राक्षांवर करपा व भुरी रोगाचा धोका वाढतो. पानांची तपासणी करा.`,
      });
    } else {
      items.push({
        title: lang === 'en' ? 'Harvesting & Drying' : 'कापणी व धान्य वाळवणे',
        detail:
          lang === 'en'
            ? `Moderate humidity (${w.current.humidityPct}%) is suitable for sun-drying harvested grains, pulses, and onions.`
            : `मध्यम आर्द्रता (${w.current.humidityPct}%) काढणी केलेल्या धान्य, कडधान्य व कांदा सुकवण्यासाठी उपयुक्त आहे.`,
      });
    }

    return items;
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{t.weather.title}</h1>
        <p className="text-sm text-slate-600 max-w-2xl">{t.weather.subtitle}</p>
      </div>

      {/* Search & Quick District Filter */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={t.weather.searchPlaceholder}
              className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-700"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="min-h-[44px] px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0"
          >
            {t.weather.searchBtn}
          </button>
        </form>

        <div className="space-y-2">
          <p className="text-xs font-medium text-slate-500">{t.weather.popularDistricts}</p>
          <div className="flex flex-wrap gap-2">
            {QUICK_DISTRICTS.map((dist) => {
              const active = selectedDistrict.toLowerCase() === dist.toLowerCase();
              return (
                <button
                  key={dist}
                  type="button"
                  onClick={() => {
                    setSearchInput(dist);
                    onSelectDistrict(dist);
                  }}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-emerald-800 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {dist}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800">
          {error}
        </div>
      )}

      {loading && !weather && (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-sm text-slate-500">
          {t.weather.loading}
        </div>
      )}

      {weather && (
        <>
          {/* Current Weather Overview + Advisory Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500">{weather.provider}</p>
                  <h2 className="text-2xl font-bold text-slate-900 mt-0.5">{weather.location}</h2>
                  <p className="text-sm text-emerald-800 font-medium mt-1">
                    {lang === 'mr' ? weather.current.conditionMr : weather.current.condition}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                  {renderWeatherIcon(weather.current.icon, 'w-7 h-7')}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
                <div>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <Thermometer className="w-3.5 h-3.5 text-emerald-700" />
                    <span>{t.weather.temperature}</span>
                  </p>
                  <p className="text-2xl font-bold text-slate-900 tabular-nums mt-1">
                    {weather.current.temperatureC}°C
                  </p>
                  <p className="text-xs text-slate-500 tabular-nums">
                    {t.weather.feelsLike} {weather.current.feelsLikeC}°C
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <Droplets className="w-3.5 h-3.5 text-emerald-700" />
                    <span>{t.weather.humidity}</span>
                  </p>
                  <p className="text-2xl font-bold text-slate-900 tabular-nums mt-1">
                    {weather.current.humidityPct}%
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <CloudRain className="w-3.5 h-3.5 text-emerald-700" />
                    <span>{t.weather.rainfall}</span>
                  </p>
                  <p className="text-2xl font-bold text-slate-900 tabular-nums mt-1">
                    {weather.current.rainfallMm} mm
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <Wind className="w-3.5 h-3.5 text-emerald-700" />
                    <span>{t.weather.wind}</span>
                  </p>
                  <p className="text-2xl font-bold text-slate-900 tabular-nums mt-1">
                    {weather.current.windKmh} km/h
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-semibold text-slate-900">{t.weather.farmingAdviceTitle}</h2>
              <div className="divide-y divide-slate-100">
                {getFarmAdvisories(weather).map((adv, idx) => (
                  <div key={idx} className="py-3 first:pt-0 last:pb-0 space-y-1">
                    <p className="text-sm font-semibold text-emerald-900">{adv.title}</p>
                    <p className="text-sm text-slate-600 leading-relaxed">{adv.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 5-Day Forecast Table */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">{t.weather.forecastTitle}</h2>
              <span className="text-xs text-slate-500 tabular-nums">
                {weather.latitude.toFixed(2)}°N, {weather.longitude.toFixed(2)}°E
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-6">{t.weather.day}</th>
                    <th className="py-3 px-4">{t.weather.condition}</th>
                    <th className="py-3 px-4 text-right">{t.weather.tempRange}</th>
                    <th className="py-3 px-4 text-right">{t.weather.rainChance}</th>
                    <th className="py-3 px-6 text-right">{t.weather.rainfall}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {weather.daily.map((day) => {
                    const formattedDate = new Date(`${day.date}T00:00:00`).toLocaleDateString(
                      lang === 'mr' ? 'mr-IN' : 'en-IN',
                      { weekday: 'short', day: 'numeric', month: 'short' }
                    );
                    return (
                      <tr key={day.date} className="hover:bg-slate-50/70">
                        <td className="py-3.5 px-6 font-medium text-slate-900 whitespace-nowrap">
                          {formattedDate}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2.5 text-slate-700">
                            {renderWeatherIcon(day.icon, 'w-4 h-4 shrink-0')}
                            <span>{lang === 'mr' ? day.conditionMr : day.condition}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-900">
                          {day.tempMin}° / {day.tempMax}°C
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700">
                          {day.rainProbability}%
                        </td>
                        <td className="py-3.5 px-6 text-right font-mono tabular-nums font-semibold text-emerald-800">
                          {day.rainfallMm} mm
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
