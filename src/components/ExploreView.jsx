import { useAppContext } from "../AppContext.jsx";
import {
  Search,
  MapPin,
  Star,
  Heart,
  X,
  Compass,
  Award,
  Sparkles,
} from "lucide-react";
import { getAverageRating, PROVINCES, CATEGORIES } from "../data.js";

export default function ExploreView() {
  const {
    t,
    activeTab,
    savedIds,
    searchQuery,
    setSearchQuery,
    selectedProvince,
    setSelectedProvince,
    selectedCategory,
    setSelectedCategory,
    onlyFeatured,
    setOnlyFeatured,
    filteredPlaces,
    toggleBookmark,
    openPlaceDetail,
  } = useAppContext();

  return (
    <>
      {/* ===================================================================== */}
            {/* VIEW 1: EXPLORE & DISCOVERY HOME PAGE                                 */}
            {/* ===================================================================== */}
            {activeTab === "explore" && (
              <main>
                {/* Hero Section */}
                <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-teal-900 to-emerald-900 text-white">
                  <div
                    className="absolute inset-0 opacity-20 bg-cover bg-center mix-blend-overlay"
                    style={{
                      backgroundImage:
                        "url('https://images.unsplash.com/photo-1540611025311-01df3cef54b5?auto=format&fit=crop&w=1600&q=80')",
                    }}
                  />
                  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                    <div className="max-w-3xl">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-semibold mb-4">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{t.heroBadge}</span>
                      </div>
                      <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-4">
                        {t.heroTitle}
                      </h1>
                      <p className="text-emerald-100/90 text-base sm:text-lg mb-8 leading-relaxed">
                        {t.heroSubtitle}
                      </p>
                    </div>
      
                    {/* Search & Province Filter Bar */}
                    <div className="bg-white p-2 sm:p-3 rounded-2xl shadow-xl max-w-4xl flex flex-col sm:flex-row gap-2">
                      <div className="flex-1 flex items-center gap-2.5 px-3 py-2 bg-stone-50 rounded-xl border border-stone-200/80">
                        <Search className="w-5 h-5 text-emerald-800 shrink-0" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder={t.searchPlaceholder}
                          className="w-full bg-transparent text-stone-800 placeholder-stone-400 text-sm sm:text-base focus:outline-none"
                        />
                        {searchQuery && (
                          <button
                            onClick={() => setSearchQuery("")}
                            className="text-stone-400 hover:text-stone-600"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
      
                      <div className="flex items-center gap-2 px-3 py-2 bg-stone-50 rounded-xl border border-stone-200/80 sm:w-56">
                        <MapPin className="w-5 h-5 text-amber-600 shrink-0" />
                        <select
                          value={selectedProvince}
                          onChange={(e) => setSelectedProvince(e.target.value)}
                          className="w-full bg-transparent text-stone-800 text-sm font-medium focus:outline-none cursor-pointer"
                        >
                          <option value="All">{t.allProvinces}</option>
                          {PROVINCES.map((prov) => (
                            <option key={prov} value={prov}>
                              {prov}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
      
                    {/* Quick Province Pills */}
                    <div className="flex items-center gap-2 mt-5 overflow-x-auto pb-1">
                      <span className="text-xs text-emerald-200 font-medium shrink-0">
                        Popular:
                      </span>
                      {[
                        "All",
                        "Siem Reap",
                        "Phnom Penh",
                        "Sihanoukville",
                        "Kampot",
                        "Kep",
                        "Battambang",
                      ].map((prov) => (
                        <button
                          key={prov}
                          onClick={() => setSelectedProvince(prov)}
                          className={`px-3 py-1 rounded-full text-xs font-semibold transition whitespace-nowrap ${
                            selectedProvince === prov
                              ? "bg-amber-400 text-emerald-950 shadow"
                              : "bg-white/10 hover:bg-white/20 text-white"
                          }`}
                        >
                          {prov === "All" ? t.allProvinces : prov}
                        </button>
                      ))}
                    </div>
                  </div>
                </section>
      
                {/* Category Filter Strip & Listings */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
                  {/* Category Pills */}
                  <div className="flex items-center gap-2.5 overflow-x-auto pb-3 mb-6">
                    <button
                      onClick={() => setSelectedCategory("All")}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition whitespace-nowrap ${
                        selectedCategory === "All"
                          ? "bg-emerald-900 text-white border-emerald-900 shadow-sm"
                          : "bg-white text-stone-700 border-stone-200 hover:border-emerald-700"
                      }`}
                    >
                      <span>✨</span>
                      <span>{t.allCategories}</span>
                    </button>
      
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition whitespace-nowrap ${
                          selectedCategory === cat.id
                            ? "bg-emerald-900 text-white border-emerald-900 shadow-sm"
                            : "bg-white text-stone-700 border-stone-200 hover:border-emerald-700"
                        }`}
                      >
                        <span>{cat.icon}</span>
                        <span>{cat.label}</span>
                      </button>
                    ))}
                  </div>
      
                  {/* Section Header */}
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-emerald-950">
                        {t.featuredSpots}
                      </h2>
                      <p className="text-sm text-stone-500">
                        {filteredPlaces.length} {t.resultsFound}
                      </p>
                    </div>
      
                    <button
                      onClick={() => setOnlyFeatured(!onlyFeatured)}
                      className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                        onlyFeatured
                          ? "bg-amber-100 border-amber-400 text-amber-950"
                          : "bg-white border-stone-200 text-stone-600 hover:bg-stone-50"
                      }`}
                    >
                      <Award className="w-4 h-4 text-amber-600" />
                      <span>Featured Only</span>
                    </button>
                  </div>
      
                  {/* Places Grid */}
                  {filteredPlaces.length === 0 ? (
                    <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center">
                      <Compass className="w-12 h-12 text-stone-300 mx-auto mb-3" />
                      <h3 className="text-lg font-bold text-stone-800 mb-1">
                        No matching places found
                      </h3>
                      <p className="text-sm text-stone-500 mb-4">
                        Try clearing your search filter or exploring all provinces in
                        Cambodia.
                      </p>
                      <button
                        onClick={() => {
                          setSearchQuery("");
                          setSelectedProvince("All");
                          setSelectedCategory("All");
                          setOnlyFeatured(false);
                        }}
                        className="px-4 py-2 bg-emerald-900 text-white text-sm font-semibold rounded-xl hover:bg-emerald-800"
                      >
                        Reset All Filters
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {filteredPlaces.map((place) => {
                        const avgRating = getAverageRating(place.reviews);
                        const isSaved = savedIds.includes(place.id);
                        return (
                          <article
                            key={place.id}
                            onClick={() => openPlaceDetail(place)}
                            className="group bg-white rounded-2xl border border-stone-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col"
                          >
                            {/* Thumbnail Container */}
                            <div className="relative h-52 overflow-hidden bg-stone-200">
                              <img
                                src={place.images[0]}
                                alt={place.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15" />
      
                              {/* Top Badges */}
                              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                                {place.featured && (
                                  <span className="px-2.5 py-1 rounded-lg bg-amber-400 text-emerald-950 text-[11px] font-extrabold uppercase tracking-wide shadow">
                                    ★ {t.featured}
                                  </span>
                                )}
                                <span className="px-2.5 py-1 rounded-lg bg-emerald-950/80 backdrop-blur-sm text-white text-[11px] font-semibold">
                                  {place.province}
                                </span>
                              </div>
      
                              {/* Save / Heart Button */}
                              <button
                                onClick={(e) => toggleBookmark(e, place.id)}
                                aria-label="Save place"
                                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-md transition-transform active:scale-90"
                              >
                                <Heart
                                  className={`w-4 h-4 transition-colors ${
                                    isSaved
                                      ? "fill-rose-500 text-rose-500"
                                      : "text-stone-600"
                                  }`}
                                />
                              </button>
      
                              {/* Bottom Image Overlay Info */}
                              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                                <span className="px-2 py-0.5 rounded bg-black/50 backdrop-blur-sm font-medium">
                                  {place.category}
                                </span>
                                <span className="font-bold bg-emerald-600/90 px-2 py-0.5 rounded">
                                  {place.priceTier}
                                </span>
                              </div>
                            </div>
      
                            {/* Card Body */}
                            <div className="p-4 flex-1 flex flex-col">
                              <div className="flex items-start justify-between gap-2 mb-1">
                                <h3 className="font-bold text-base text-stone-900 group-hover:text-emerald-800 transition-colors line-clamp-1">
                                  {place.name}
                                </h3>
                              </div>
                              <p className="text-xs font-medium text-amber-700 mb-2">
                                {place.khmerName}
                              </p>
      
                              <p className="text-xs text-stone-600 line-clamp-2 mb-4 leading-relaxed flex-1">
                                {place.description}
                              </p>
      
                              {/* Rating & Status Footer */}
                              <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                                <div className="flex items-center gap-1.5">
                                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                                  <span className="text-sm font-bold text-stone-900">
                                    {avgRating}
                                  </span>
                                  <span className="text-xs text-stone-400">
                                    ({(place.reviews || []).length})
                                  </span>
                                </div>
      
                                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                  {place.isOpen ? t.openNow : t.closed}
                                </span>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </section>
              </main>
            )}
    </>
  );
}
