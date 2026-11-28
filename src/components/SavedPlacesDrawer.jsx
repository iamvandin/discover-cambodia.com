import { useAppContext } from "../AppContext.jsx";
import { Star, Heart, X, Trash2, Bookmark } from "lucide-react";
import { getAverageRating } from "../data.js";

export default function SavedPlacesDrawer() {
  const { t, isSavedDrawerOpen, setIsSavedDrawerOpen, savedPlacesList, toggleBookmark, openPlaceDetail } = useAppContext();

  return (
    <>
      {/* DRAWER: SAVED PLACES / TRIP PLANNER                                   */}
            {/* ===================================================================== */}
            {isSavedDrawerOpen && (
              <div
                className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end"
                onClick={() => setIsSavedDrawerOpen(false)}
              >
                <div
                  className="bg-white w-full max-w-md h-full shadow-2xl p-6 flex flex-col"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-4">
                    <div className="flex items-center gap-2">
                      <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
                      <h2 className="text-lg font-extrabold text-emerald-950">
                        {t.savedPlaces}
                      </h2>
                    </div>
                    <button
                      onClick={() => setIsSavedDrawerOpen(false)}
                      className="p-2 rounded-full bg-stone-100 hover:bg-stone-200"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
      
                  <div className="flex-1 overflow-y-auto space-y-3">
                    {savedPlacesList.length === 0 ? (
                      <div className="text-center py-12">
                        <Bookmark className="w-10 h-10 text-stone-300 mx-auto mb-2" />
                        <h3 className="font-bold text-stone-800">{t.noSavedTitle}</h3>
                        <p className="text-xs text-stone-500 mt-1">{t.noSavedSub}</p>
                      </div>
                    ) : (
                      savedPlacesList.map((place) => (
                        <div
                          key={place.id}
                          onClick={() => {
                            setIsSavedDrawerOpen(false);
                            openPlaceDetail(place);
                          }}
                          className="flex items-center gap-3 p-3 rounded-2xl border border-stone-200 hover:border-emerald-700 cursor-pointer transition"
                        >
                          <img
                            src={place.images[0]}
                            alt={place.name}
                            className="w-16 h-16 rounded-xl object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-sm text-stone-900 truncate">
                              {place.name}
                            </h4>
                            <p className="text-xs text-stone-500">
                              {place.province} • {place.category}
                            </p>
                            <div className="flex items-center gap-1 mt-1 text-xs font-bold text-amber-600">
                              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                              <span>{getAverageRating(place.reviews)}</span>
                            </div>
                          </div>
                          <button
                            onClick={(e) => toggleBookmark(e, place.id)}
                            className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg"
                            title="Remove"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}
    </>
  );
}
