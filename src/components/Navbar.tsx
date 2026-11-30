import React, { useState } from 'react';
import {
  CloudSun,
  Cpu,
  Home,
  Landmark,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  ScanSearch,
  Sprout,
  UserCheck,
  X,
} from 'lucide-react';
import { Farmer, Language, PageRoute } from '../types';
import { UI_COPY } from '../data/translations';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  lang: Language;
  onToggleLang: (lang: Language) => void;
  farmer: Farmer | null;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  lang,
  onToggleLang,
  farmer,
  onLogout,
}) => {
  const [moreOpen, setMoreOpen] = useState(false);
  const t = UI_COPY[lang];

  const allNavItems: Array<{ id: PageRoute; label: string; icon: React.ReactNode }> = [
    { id: 'home', label: t.nav.home, icon: <Home className="w-4 h-4" /> },
    { id: 'dashboard', label: t.nav.dashboard, icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'weather', label: t.nav.weather, icon: <CloudSun className="w-4 h-4" /> },
    { id: 'crops', label: t.nav.crops, icon: <Sprout className="w-4 h-4" /> },
    { id: 'tech', label: t.nav.tech, icon: <Cpu className="w-4 h-4" /> },
    { id: 'disease', label: t.nav.disease, icon: <ScanSearch className="w-4 h-4" /> },
    { id: 'schemes', label: t.nav.schemes, icon: <Landmark className="w-4 h-4" /> },
    { id: 'feedback', label: t.nav.feedback, icon: <MessageSquareText className="w-4 h-4" /> },
  ];

  const currentTitle = allNavItems.find((i) => i.id === currentPage)?.label || t.nav.loginRegister;

  const handleNav = (id: PageRoute) => {
    onNavigate(id);
    setMoreOpen(false);
  };

  return (
    <>
      {/* Desktop Sidebar (256px) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 bg-white border-r border-slate-200 z-30">
        <div className="h-16 flex items-center px-6 border-b border-slate-200">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="text-xl font-bold tracking-tight text-emerald-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-700 rounded"
          >
            {t.brandName}
          </button>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto" aria-label="Main navigation">
          {allNavItems.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors text-left whitespace-nowrap ${
                  active
                    ? 'bg-emerald-50 text-emerald-900 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className={active ? 'text-emerald-700' : 'text-slate-400'}>{item.icon}</span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Language Switch + Account Footer inside Sidebar */}
        <div className="p-4 border-t border-slate-200 space-y-3">
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Language switcher">
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`py-1.5 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                lang === 'en' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('mr')}
              className={`py-1.5 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                lang === 'mr' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              मराठी
            </button>
          </div>

          {farmer ? (
            <div className="pt-1 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleNav('dashboard')}
                className="min-w-0 text-left group"
              >
                <p className="text-sm font-semibold text-slate-900 truncate group-hover:text-emerald-800">
                  {farmer.name}
                </p>
                <p className="text-xs text-slate-500 truncate">
                  {farmer.village} · {farmer.district}
                </p>
              </button>
              <button
                type="button"
                onClick={onLogout}
                title={t.nav.logout}
                aria-label={t.nav.logout}
                className="p-2 text-slate-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors shrink-0"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => handleNav('auth')}
              className="w-full py-2.5 px-4 bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
            >
              {t.nav.loginRegister}
            </button>
          )}
        </div>
      </aside>

      {/* Desktop Top Bar (Strictly 3 zones: Breadcrumb — 4 quick links — 1 primary CTA) */}
      <header className="hidden lg:flex lg:pl-64 sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="w-full max-w-6xl mx-auto px-8 h-16 flex items-center justify-between gap-8">
          <div className="text-sm font-medium text-slate-500 whitespace-nowrap shrink-0">
            <span>{t.brandName}</span>
            <span className="mx-2 text-slate-300">/</span>
            <span className="text-slate-900 font-semibold">{currentTitle}</span>
          </div>

          <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
            {(['weather', 'crops', 'tech', 'disease', 'schemes'] as PageRoute[]).map((route) => {
              const item = allNavItems.find((n) => n.id === route)!;
              const active = currentPage === route;
              return (
                <button
                  key={route}
                  type="button"
                  onClick={() => handleNav(route)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-emerald-700 text-emerald-900 font-semibold'
                      : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="shrink-0">
            {farmer ? (
              <button
                type="button"
                onClick={() => handleNav('dashboard')}
                className="px-4 py-2 text-xs font-semibold text-emerald-900 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-2"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>{farmer.name}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleNav('auth')}
                className="px-4 py-2 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.loginRegister}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Compact Top Bar (48px height, within 15% cap) */}
      <header className="lg:hidden sticky top-0 z-30 h-12 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="text-base font-bold text-emerald-900 whitespace-nowrap shrink-0"
        >
          {t.brandName}
        </button>

        <span className="text-xs font-medium text-slate-500 truncate">{currentTitle}</span>

        <button
          type="button"
          onClick={() => onToggleLang(lang === 'en' ? 'mr' : 'en')}
          className="px-3 py-1.5 min-h-[36px] text-xs font-semibold text-emerald-900 bg-emerald-50 rounded-md whitespace-nowrap shrink-0"
        >
          {lang === 'en' ? 'मराठी' : 'English'}
        </button>
      </header>

      {/* Mobile Fixed Bottom Tab Bar (56px height) */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 h-14 bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-5 items-center"
        aria-label="Mobile navigation"
      >
        {(
          [
            { id: 'home', label: t.nav.home, icon: Home },
            { id: 'weather', label: t.nav.weather, icon: CloudSun },
            { id: 'crops', label: t.nav.crops, icon: Sprout },
            { id: 'disease', label: t.nav.disease, icon: ScanSearch },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = currentPage === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleNav(tab.id)}
              className={`h-full flex flex-col items-center justify-center gap-0.5 transition-colors ${
                active ? 'text-emerald-800 font-semibold' : 'text-slate-500'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] leading-tight truncate max-w-[68px]">{tab.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setMoreOpen(true)}
          className={`h-full flex flex-col items-center justify-center gap-0.5 transition-colors ${
            moreOpen || ['dashboard', 'tech', 'schemes', 'feedback', 'auth'].includes(currentPage)
              ? 'text-emerald-800 font-semibold'
              : 'text-slate-500'
          }`}
        >
          <Menu className="w-5 h-5" />
          <span className="text-[10px] leading-tight">{t.nav.more}</span>
        </button>
      </nav>

      {/* Mobile More Bottom Sheet */}
      {moreOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex items-end bg-slate-900/40 backdrop-blur-xs">
          <div className="w-full bg-white rounded-t-2xl p-5 pb-8 space-y-4 border-t border-slate-200 max-h-[82vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <span className="text-base font-semibold text-slate-900">{t.brandName}</span>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-500 hover:text-slate-900 rounded-lg"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {allNavItems.map((item) => {
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`min-h-[48px] px-3.5 py-2.5 rounded-xl border text-left flex items-center gap-2.5 text-sm font-medium ${
                      active
                        ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    <span className={active ? 'text-emerald-700' : 'text-slate-400'}>{item.icon}</span>
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
              {farmer ? (
                <>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">{farmer.name}</p>
                    <p className="text-xs text-slate-500 truncate">
                      {farmer.village} · {farmer.district}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onLogout();
                      setMoreOpen(false);
                    }}
                    className="min-h-[44px] px-4 py-2 bg-red-50 text-red-700 text-sm font-medium rounded-lg shrink-0"
                  >
                    {t.nav.logout}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => handleNav('auth')}
                  className="w-full min-h-[48px] bg-emerald-800 text-white text-sm font-semibold rounded-xl"
                >
                  {t.nav.loginRegister}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
