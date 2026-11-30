import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { AuthView } from './components/AuthView';
import { DashboardView } from './components/DashboardView';
import { WeatherView } from './components/WeatherView';
import { CropsView } from './components/CropsView';
import { SmartTechView } from './components/SmartTechView';
import { DiseaseView } from './components/DiseaseView';
import { SchemesView } from './components/SchemesView';
import { FeedbackView } from './components/FeedbackView';
import { Farmer, Language, LeafAnalysisResult, PageRoute, WeatherData } from './types';
import { UI_COPY } from './data/translations';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');

  // Auth held strictly in React memory (no localStorage token persistence)
  const [farmer, setFarmer] = useState<Farmer | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);

  // Weather state
  const [selectedDistrict, setSelectedDistrict] = useState<string>('Pune');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState<boolean>(false);
  const [weatherError, setWeatherError] = useState<string>('');

  // Session scan log
  const [recentScans, setRecentScans] = useState<
    Array<{ crop: string; disease: string; status: string; timestamp: string }>
  >([]);

  const fetchWeather = useCallback(async (district: string) => {
    setWeatherLoading(true);
    setWeatherError('');
    try {
      const resp = await fetch(`/api/weather?district=${encodeURIComponent(district)}`);
      const data = await resp.json();
      if (!resp.ok) {
        setWeatherError(data.error || 'Could not load weather data.');
        return;
      }
      setWeather(data);
    } catch {
      setWeatherError('Unable to reach weather service.');
    } finally {
      setWeatherLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWeather(selectedDistrict);
  }, [selectedDistrict, fetchWeather]);

  const handleAuthSuccess = (loggedFarmer: Farmer, token: string) => {
    setFarmer(loggedFarmer);
    setAuthToken(token);
    if (loggedFarmer.district) {
      setSelectedDistrict(loggedFarmer.district);
    }
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setFarmer(null);
    setAuthToken(null);
    setCurrentPage('home');
  };

  const handleScanComplete = (analysis: LeafAnalysisResult) => {
    setRecentScans((prev) => [
      {
        crop: analysis.detectedCrop,
        disease: analysis.diseaseName,
        status: analysis.status,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
      ...prev.slice(0, 7),
    ]);
  };

  const t = UI_COPY[lang];

  return (
    <div className="min-h-screen bg-[#F8FAF7] text-slate-900 flex flex-col">
      <Navbar
        currentPage={currentPage}
        onNavigate={(page) => {
          setCurrentPage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        lang={lang}
        onToggleLang={setLang}
        farmer={farmer}
        onLogout={handleLogout}
      />

      <main className="flex-1 lg:pl-64 pb-20 lg:pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {currentPage === 'home' && (
            <HomeView
              lang={lang}
              onNavigate={setCurrentPage}
              farmer={farmer}
              weather={weather}
            />
          )}

          {currentPage === 'auth' && (
            <AuthView lang={lang} onSuccess={handleAuthSuccess} />
          )}

          {currentPage === 'dashboard' && (
            <DashboardView
              lang={lang}
              farmer={farmer}
              weather={weather}
              recentScans={recentScans}
              onNavigate={setCurrentPage}
            />
          )}

          {currentPage === 'weather' && (
            <WeatherView
              lang={lang}
              weather={weather}
              loading={weatherLoading}
              error={weatherError}
              selectedDistrict={selectedDistrict}
              onSelectDistrict={setSelectedDistrict}
            />
          )}

          {currentPage === 'crops' && <CropsView lang={lang} />}

          {currentPage === 'tech' && <SmartTechView lang={lang} />}

          {currentPage === 'disease' && (
            <DiseaseView lang={lang} onScanComplete={handleScanComplete} />
          )}

          {currentPage === 'schemes' && <SchemesView lang={lang} />}

          {currentPage === 'feedback' && (
            <FeedbackView lang={lang} farmer={farmer} authToken={authToken} />
          )}
        </div>
      </main>

      <footer className="lg:pl-64 border-t border-slate-200 bg-white pb-16 lg:pb-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            {t.brandName} ·{' '}
            {lang === 'en'
              ? 'Smart Farming Awareness & Assistance Platform'
              : 'स्मार्ट शेती जागृती आणि सहाय्य व्यासपीठ'}
          </p>
          <p>
            {lang === 'en'
              ? 'Kisan Call Centre: 1800-180-1551'
              : 'किसान कॉल सेंटर: १८००-१८०-१५५१'}
          </p>
        </div>
      </footer>
    </div>
  );
}
