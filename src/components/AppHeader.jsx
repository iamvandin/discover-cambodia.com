import { useAppContext } from "../AppContext.jsx";
import {
  Heart,
  Shield,
  Store,
  Compass,
  CheckCircle2,
  Languages,
} from "lucide-react";

export default function AppHeader() {
  const { lang, setLang, t, activeTab, setActiveTab, savedIds, setIsSavedDrawerOpen, toastMessage, pendingPlaces } = useAppContext();

  return (
    <>
      {/* Toast Notification */}
            {toastMessage && (
              <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-emerald-950 text-amber-50 px-4 py-3 rounded-xl shadow-2xl border border-amber-500/30 animate-bounce">
                <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />
                <span className="text-sm font-medium">{toastMessage}</span>
              </div>
            )}
      
            {/* Top Navigation Bar */}
            <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-sm">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-wrap items-center justify-between py-3 gap-3">
                  {/* Brand Logo */}
                  <button
                    onClick={() => setActiveTab("explore")}
                    className="flex items-center gap-3 text-left group focus:outline-none"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-900 via-teal-800 to-emerald-950 flex items-center justify-center text-amber-400 shadow-md group-hover:scale-105 transition-transform">
                      <Compass className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-lg sm:text-xl tracking-tight text-emerald-950">
                          {t.brandName}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-amber-700 -mt-0.5">
                        {t.brandSub}
                      </p>
                    </div>
                  </button>
      
                  {/* Role / Dashboard Switcher Pills */}
                  <nav className="flex items-center bg-stone-100 p-1 rounded-xl border border-stone-200/70 overflow-x-auto max-w-full">
                    <button
                      onClick={() => setActiveTab("explore")}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                        activeTab === "explore"
                          ? "bg-emerald-900 text-white shadow-sm"
                          : "text-stone-600 hover:text-emerald-900"
                      }`}
                    >
                      <Compass className="w-4 h-4" />
                      <span>{t.explore}</span>
                    </button>
      
                    <button
                      onClick={() => setActiveTab("owner")}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                        activeTab === "owner"
                          ? "bg-emerald-900 text-white shadow-sm"
                          : "text-stone-600 hover:text-emerald-900"
                      }`}
                    >
                      <Store className="w-4 h-4" />
                      <span>{t.ownerPortal}</span>
                    </button>
      
                    <button
                      onClick={() => setActiveTab("admin")}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                        activeTab === "admin"
                          ? "bg-emerald-900 text-white shadow-sm"
                          : "text-stone-600 hover:text-emerald-900"
                      }`}
                    >
                      <Shield className="w-4 h-4" />
                      <span>{t.adminPanel}</span>
                      {pendingPlaces.length > 0 && (
                        <span className="ml-1 px-1.5 py-0.5 text-[10px] font-bold bg-amber-500 text-emerald-950 rounded-full">
                          {pendingPlaces.length}
                        </span>
                      )}
                    </button>
                  </nav>
      
                  {/* Right Actions: Trip Planner + Language Switcher */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsSavedDrawerOpen(true)}
                      className="relative flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/80 text-xs sm:text-sm font-semibold transition"
                    >
                      <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                      <span className="hidden md:inline">{t.savedPlaces}</span>
                      <span className="px-1.5 py-0.2 bg-amber-500/20 text-amber-950 rounded-full text-xs font-bold">
                        {savedIds.length}
                      </span>
                    </button>
      
                    <button
                      onClick={() => setLang(lang === "en" ? "km" : "en")}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs sm:text-sm font-semibold border border-stone-200 transition"
                      title="Switch English / Khmer"
                    >
                      <Languages className="w-4 h-4 text-emerald-800" />
                      <span>{lang === "en" ? "ខ្មែរ" : "EN"}</span>
                    </button>
                  </div>
                </div>
              </div>
            </header>
    </>
  );
}
