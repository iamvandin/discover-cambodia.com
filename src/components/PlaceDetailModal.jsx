import { useAppContext } from "../AppContext.jsx";
import {
  Star,
  Heart,
  Phone,
  Globe,
  ExternalLink,
  Clock,
  ChevronLeft,
  ChevronRight,
  Check,
  X,
  Award,
  MessageSquare,
  Navigation,
  MapPin,
} from "lucide-react";
import { getAverageRating } from "../data.js";

export default function PlaceDetailModal() {
  const { t, setPlaces, savedIds, setSelectedPlaceId, activeSlideIndex, setActiveSlideIndex, reviewAuthor, setReviewAuthor, reviewRating, setReviewRating, reviewComment, setReviewComment, selectedPlace, toggleBookmark, handleAddReview } = useAppContext();

  return (
    <>
      {/* MODAL 1: RICH PLACE DETAIL MODAL (Slideshow, Maps, Contact, Reviews)  */}
            {/* ===================================================================== */}
            {selectedPlace && (
              <div
                className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
                onClick={() => setSelectedPlaceId(null)}
              >
                <div
                  className="bg-white w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl my-auto max-h-[92vh] flex flex-col"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Sticky Modal Header */}
                  <div className="px-5 py-3.5 border-b border-stone-200 flex items-center justify-between bg-white shrink-0">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-900 text-white text-xs font-bold shrink-0">
                        {selectedPlace.province}
                      </span>
                      <h2 className="font-extrabold text-base sm:text-lg text-stone-900 truncate">
                        {selectedPlace.name}
                      </h2>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={(e) => toggleBookmark(e, selectedPlace.id)}
                        className="p-2 rounded-full bg-stone-100 hover:bg-rose-50 text-stone-700 transition"
                      >
                        <Heart
                          className={`w-5 h-5 ${
                            savedIds.includes(selectedPlace.id)
                              ? "fill-rose-500 text-rose-500"
                              : "text-stone-600"
                          }`}
                        />
                      </button>
                      <button
                        onClick={() => setSelectedPlaceId(null)}
                        className="p-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
      
                  {/* Scrollable Body */}
                  <div className="overflow-y-auto p-5 sm:p-6 space-y-6">
                    {/* Interactive Image Slideshow */}
                    <div className="space-y-2.5">
                      <div className="relative h-64 sm:h-96 rounded-2xl overflow-hidden bg-stone-900 group">
                        <img
                          src={
                            selectedPlace.images[activeSlideIndex] ||
                            selectedPlace.images[0]
                          }
                          alt={selectedPlace.name}
                          className="w-full h-full object-cover transition-all duration-300"
                        />
      
                        {selectedPlace.images.length > 1 && (
                          <>
                            <button
                              onClick={() =>
                                setActiveSlideIndex((prev) =>
                                  prev === 0
                                    ? selectedPlace.images.length - 1
                                    : prev - 1,
                                )
                              }
                              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-stone-900 flex items-center justify-center shadow-lg transition"
                            >
                              <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() =>
                                setActiveSlideIndex((prev) =>
                                  prev === selectedPlace.images.length - 1
                                    ? 0
                                    : prev + 1,
                                )
                              }
                              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-stone-900 flex items-center justify-center shadow-lg transition"
                            >
                              <ChevronRight className="w-5 h-5" />
                            </button>
                          </>
                        )}
      
                        <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-black/60 text-white text-xs font-semibold">
                          {activeSlideIndex + 1} / {selectedPlace.images.length}
                        </div>
                      </div>
      
                      {/* Thumbnail Strip */}
                      {selectedPlace.images.length > 1 && (
                        <div className="flex items-center gap-2 overflow-x-auto pb-1">
                          {selectedPlace.images.map((img, idx) => (
                            <button
                              key={idx}
                              onClick={() => setActiveSlideIndex(idx)}
                              className={`w-20 h-14 rounded-xl overflow-hidden border-2 shrink-0 transition ${
                                activeSlideIndex === idx
                                  ? "border-emerald-700 scale-105 shadow"
                                  : "border-transparent opacity-65 hover:opacity-100"
                              }`}
                            >
                              <img
                                src={img}
                                alt=""
                                className="w-full h-full object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
      
                    {/* Title, Khmer Subtitle, Rating & Badges */}
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-200 pb-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="text-sm font-bold text-amber-700">
                            {selectedPlace.khmerName}
                          </span>
                          {selectedPlace.isProPartner && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                              <Award className="w-3.5 h-3.5" />
                              {t.proBadge}
                            </span>
                          )}
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
                          {selectedPlace.name}
                        </h1>
                        <p className="text-sm text-stone-500 mt-1 flex items-center gap-2">
                          <span>{selectedPlace.category}</span>
                          <span>•</span>
                          <span className="font-bold text-emerald-800">
                            {selectedPlace.priceTier}
                          </span>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                            <Clock className="w-3.5 h-3.5" />
                            {selectedPlace.hours}
                          </span>
                        </p>
                      </div>
      
                      <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 px-4 py-2.5 rounded-2xl">
                        <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
                        <div>
                          <p className="text-xl font-extrabold text-stone-900 leading-none">
                            {getAverageRating(selectedPlace.reviews)}
                          </p>
                          <p className="text-xs text-stone-500">
                            {(selectedPlace.reviews || []).length} {t.reviews}
                          </p>
                        </div>
                      </div>
                    </div>
      
                    {/* Main Info Grid: Left Description & Amenities | Right Contact & Google Maps */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      <div className="lg:col-span-7 space-y-5">
                        <div>
                          <h3 className="text-base font-bold text-emerald-950 mb-2">
                            {t.description}
                          </h3>
                          <p className="text-sm text-stone-700 leading-relaxed">
                            {selectedPlace.description}
                          </p>
                        </div>
      
                        <div>
                          <h3 className="text-base font-bold text-emerald-950 mb-2.5">
                            {t.highlights}
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {(selectedPlace.amenities || []).map((item, i) => (
                              <span
                                key={i}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-200/70 text-xs font-semibold"
                              >
                                <Check className="w-3.5 h-3.5 text-emerald-700" />
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
      
                      {/* Contact & Google Maps Card */}
                      <div className="lg:col-span-5">
                        <div className="bg-stone-50 rounded-2xl border border-stone-200 p-4 space-y-3.5">
                          <h3 className="text-base font-bold text-emerald-950">
                            {t.contactLocation}
                          </h3>
      
                          <div className="space-y-2.5 text-sm">
                            <div className="flex items-start gap-2.5 text-stone-700">
                              <MapPin className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                              <span>{selectedPlace.contact?.address}</span>
                            </div>
                            <div className="flex items-center gap-2.5 text-stone-700">
                              <Phone className="w-4 h-4 text-emerald-700 shrink-0" />
                              <a
                                href={`tel:${selectedPlace.contact?.phone}`}
                                className="font-semibold hover:text-emerald-800"
                              >
                                {selectedPlace.contact?.phone}
                              </a>
                            </div>
                            {selectedPlace.contact?.website && (
                              <div className="flex items-center gap-2.5 text-stone-700">
                                <Globe className="w-4 h-4 text-teal-700 shrink-0" />
                                <a
                                  href={selectedPlace.contact.website}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-emerald-800 underline truncate"
                                >
                                  Official Website / Social
                                </a>
                              </div>
                            )}
                          </div>
      
                          {/* Visual Map Preview Banner + Direct Google Maps Link */}
                          <div className="pt-2">
                            <a
                              href={selectedPlace.contact?.googleMapsUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={() => {
                                setPlaces((prev) =>
                                  prev.map((p) =>
                                    p.id === selectedPlace.id
                                      ? { ...p, mapClicks: (p.mapClicks || 0) + 1 }
                                      : p,
                                  ),
                                );
                              }}
                              className="w-full py-3 px-4 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white font-bold text-sm shadow flex items-center justify-center gap-2 transition"
                            >
                              <Navigation className="w-4 h-4 text-amber-400" />
                              <span>{t.openInMaps}</span>
                              <ExternalLink className="w-4 h-4 opacity-80" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
      
                    {/* Ratings & Comment Reviews Section */}
                    <div className="border-t border-stone-200 pt-6 space-y-6">
                      <h3 className="text-lg font-extrabold text-emerald-950 flex items-center gap-2">
                        <MessageSquare className="w-5 h-5 text-amber-600" />
                        <span>
                          {t.visitorReviews} ({(selectedPlace.reviews || []).length})
                        </span>
                      </h3>
      
                      {/* Add Review Form */}
                      <form
                        onSubmit={handleAddReview}
                        className="bg-amber-50/60 border border-amber-200/80 rounded-2xl p-4 space-y-3"
                      >
                        <p className="text-sm font-bold text-emerald-950">
                          {t.writeReview}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3">
                          <input
                            type="text"
                            value={reviewAuthor}
                            onChange={(e) => setReviewAuthor(e.target.value)}
                            placeholder={t.yourName}
                            className="flex-1 px-3.5 py-2 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:border-emerald-700"
                          />
                          <div className="flex items-center gap-1 bg-white px-3 py-2 rounded-xl border border-stone-300">
                            <span className="text-xs font-semibold text-stone-500 mr-1">
                              Rating:
                            </span>
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setReviewRating(star)}
                                className="focus:outline-none"
                              >
                                <Star
                                  className={`w-5 h-5 ${
                                    star <= reviewRating
                                      ? "fill-amber-400 text-amber-400"
                                      : "text-stone-300"
                                  }`}
                                />
                              </button>
                            ))}
                          </div>
                        </div>
      
                        <div className="flex flex-col sm:flex-row gap-2">
                          <input
                            type="text"
                            required
                            value={reviewComment}
                            onChange={(e) => setReviewComment(e.target.value)}
                            placeholder={t.yourComment}
                            className="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-sm focus:outline-none focus:border-emerald-700"
                          />
                          <button
                            type="submit"
                            className="px-5 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-sm font-bold transition shrink-0"
                          >
                            {t.submitReview}
                          </button>
                        </div>
                      </form>
      
                      {/* Existing Reviews List */}
                      <div className="space-y-3">
                        {(selectedPlace.reviews || []).length === 0 ? (
                          <p className="text-sm text-stone-500 italic">
                            No reviews yet. Be the first to share your experience!
                          </p>
                        ) : (
                          selectedPlace.reviews.map((rev) => (
                            <div
                              key={rev.id}
                              className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80"
                            >
                              <div className="flex items-center justify-between mb-1.5">
                                <div className="flex items-center gap-2">
                                  <div className="w-7 h-7 rounded-full bg-emerald-900 text-amber-300 flex items-center justify-center text-xs font-bold">
                                    {rev.author.charAt(0).toUpperCase()}
                                  </div>
                                  <span className="font-bold text-sm text-stone-900">
                                    {rev.author}
                                  </span>
                                  <span className="text-xs text-stone-400">
                                    {rev.date}
                                  </span>
                                </div>
                                <div className="flex items-center gap-0.5">
                                  {Array.from({ length: rev.rating }).map(
                                    (_, idx) => (
                                      <Star
                                        key={idx}
                                        className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                                      />
                                    ),
                                  )}
                                </div>
                              </div>
                              <p className="text-sm text-stone-700">{rev.comment}</p>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
      
            {/* ===================================================================== */}
    </>
  );
}
