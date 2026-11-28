import { useAppContext } from "../AppContext.jsx";
import {
  Star,
  Plus,
  Check,
  Store,
  TrendingUp,
  Eye,
  MousePointerClick,
  Send,
  Crown,
} from "lucide-react";
import { PROVINCES, CATEGORIES, getAverageRating } from "../data.js";

export default function OwnerView() {
  const {
    t,
    activeTab,
    ownerPlan,
    setOwnerPlan,
    newPlaceForm,
    setNewPlaceForm,
    showToast,
    ownerPlaces,
    handleOwnerSubmitPlace,
  } = useAppContext();

  return (
    <>
      {/* ===================================================================== */}
            {/* VIEW 2: BUSINESS OWNER SUBSCRIPTION DASHBOARD ("List Your Place")      */}
            {/* ===================================================================== */}
            {activeTab === "owner" && (
              <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
                {/* Header Banner */}
                <div className="bg-gradient-to-r from-emerald-950 to-teal-900 rounded-3xl p-6 sm:p-8 text-white mb-8 shadow-lg">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold mb-2">
                        <Store className="w-3.5 h-3.5" />
                        <span>Business Partner Portal</span>
                      </div>
                      <h1 className="text-2xl sm:text-3xl font-extrabold">
                        {t.ownerDashboardTitle}
                      </h1>
                      <p className="text-emerald-100/85 text-sm sm:text-base mt-1">
                        {t.ownerDashboardSub}
                      </p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-3">
                      <p className="text-xs text-emerald-200">Active Subscription</p>
                      <p className="text-lg font-extrabold text-amber-300 uppercase tracking-wide">
                        {ownerPlan === "free"
                          ? "Free Starter"
                          : ownerPlan === "pro"
                            ? "Pro Business ($19/mo)"
                            : "Enterprise ($49/mo)"}
                      </p>
                    </div>
                  </div>
                </div>
      
                {/* Subscription Tiers */}
                <section className="mb-10">
                  <h2 className="text-xl font-bold text-emerald-950 mb-4 flex items-center gap-2">
                    <Crown className="w-5 h-5 text-amber-600" />
                    <span>{t.subscriptionPlans}</span>
                  </h2>
      
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      {
                        id: "free",
                        name: "Free Starter",
                        price: "$0",
                        period: "/month",
                        desc: "Great for small local shops & community attractions.",
                        features: [
                          "1 Active Place Listing",
                          "Google Maps Link & Contact Info",
                          "Visitor Reviews & Ratings",
                        ],
                      },
                      {
                        id: "pro",
                        name: "Pro Business",
                        price: "$19",
                        period: "/month",
                        popular: true,
                        desc: "Ideal for cafes, restaurants, boutique hotels & tours.",
                        features: [
                          "Up to 5 Place Listings",
                          "Verified Partner Gold Badge",
                          "Photo Slideshow (Up to 10 HD photos)",
                          "Real-Time Views & Maps Click Analytics",
                        ],
                      },
                      {
                        id: "enterprise",
                        name: "Enterprise Resort",
                        price: "$49",
                        period: "/month",
                        desc: "Maximum visibility across Cambodia for resorts & chains.",
                        features: [
                          "Unlimited Place Listings",
                          "Automatic Homepage Featured Placement",
                          "Priority Admin Approval",
                          "Direct Telegram / WhatsApp Booking CTA",
                        ],
                      },
                    ].map((tier) => {
                      const isSelected = ownerPlan === tier.id;
                      return (
                        <div
                          key={tier.id}
                          className={`rounded-2xl p-6 border transition-all flex flex-col ${
                            isSelected
                              ? "bg-white border-emerald-800 ring-2 ring-emerald-800/20 shadow-lg"
                              : "bg-white border-stone-200 hover:border-stone-300"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-bold text-lg text-stone-900">
                              {tier.name}
                            </h3>
                            {tier.popular && (
                              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                                Most Popular
                              </span>
                            )}
                          </div>
                          <div className="flex items-baseline gap-1 mb-2">
                            <span className="text-3xl font-extrabold text-emerald-950">
                              {tier.price}
                            </span>
                            <span className="text-sm text-stone-500">
                              {tier.period}
                            </span>
                          </div>
                          <p className="text-xs text-stone-500 mb-5">{tier.desc}</p>
      
                          <ul className="space-y-2.5 mb-6 flex-1">
                            {tier.features.map((feat, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-sm text-stone-700"
                              >
                                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
      
                          <button
                            onClick={() => {
                              setOwnerPlan(tier.id);
                              showToast(`Switched to ${tier.name} plan!`);
                            }}
                            className={`w-full py-2.5 rounded-xl text-sm font-bold transition ${
                              isSelected
                                ? "bg-emerald-900 text-white"
                                : "bg-stone-100 hover:bg-stone-200 text-stone-800"
                            }`}
                          >
                            {isSelected
                              ? "✓ Current Active Plan"
                              : `Select ${tier.name}`}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>
      
                {/* Two-Column: Submit New Place Form + Owner's Listed Places */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Submit Form */}
                  <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
                    <h2 className="text-xl font-bold text-emerald-950 mb-1 flex items-center gap-2">
                      <Plus className="w-5 h-5 text-emerald-700" />
                      <span>{t.submitNewPlace}</span>
                    </h2>
                    <p className="text-xs text-stone-500 mb-6">
                      Fill in your place details below. Once submitted, an Admin will
                      review and publish it to the Explore directory.
                    </p>
      
                    <form onSubmit={handleOwnerSubmitPlace} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-stone-700 mb-1">
                            Place / Shop Name (English) *
                          </label>
                          <input
                            type="text"
                            required
                            value={newPlaceForm.name}
                            onChange={(e) =>
                              setNewPlaceForm({
                                ...newPlaceForm,
                                name: e.target.value,
                              })
                            }
                            placeholder="e.g., Kampot Riverfront Boutique"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-emerald-700"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-stone-700 mb-1">
                            Khmer Name (ឈ្មោះជាភាសាខ្មែរ)
                          </label>
                          <input
                            type="text"
                            value={newPlaceForm.khmerName}
                            onChange={(e) =>
                              setNewPlaceForm({
                                ...newPlaceForm,
                                khmerName: e.target.value,
                              })
                            }
                            placeholder="e.g., រមណីយដ្ឋានមាត់ព្រែកកំពត"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-emerald-700"
                          />
                        </div>
                      </div>
      
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-stone-700 mb-1">
                            Province *
                          </label>
                          <select
                            value={newPlaceForm.province}
                            onChange={(e) =>
                              setNewPlaceForm({
                                ...newPlaceForm,
                                province: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-sm bg-white"
                          >
                            {PROVINCES.map((p) => (
                              <option key={p} value={p}>
                                {p}
                              </option>
                            ))}
                          </select>
                        </div>
      
                        <div>
                          <label className="block text-xs font-bold text-stone-700 mb-1">
                            Category *
                          </label>
                          <select
                            value={newPlaceForm.category}
                            onChange={(e) =>
                              setNewPlaceForm({
                                ...newPlaceForm,
                                category: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-sm bg-white"
                          >
                            {CATEGORIES.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.label}
                              </option>
                            ))}
                          </select>
                        </div>
      
                        <div>
                          <label className="block text-xs font-bold text-stone-700 mb-1">
                            Price Tier
                          </label>
                          <select
                            value={newPlaceForm.priceTier}
                            onChange={(e) =>
                              setNewPlaceForm({
                                ...newPlaceForm,
                                priceTier: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-sm bg-white"
                          >
                            <option value="$">$ (Budget / Street)</option>
                            <option value="$$">$$ (Moderate)</option>
                            <option value="$$$">$$$ (Luxury / Resort)</option>
                          </select>
                        </div>
                      </div>
      
                      <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1">
                          Description & Story *
                        </label>
                        <textarea
                          rows={3}
                          required
                          value={newPlaceForm.description}
                          onChange={(e) =>
                            setNewPlaceForm({
                              ...newPlaceForm,
                              description: e.target.value,
                            })
                          }
                          placeholder="Describe what makes your place special, signature menu items, or tour highlights..."
                          className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-emerald-700"
                        />
                      </div>
      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-stone-700 mb-1">
                            Phone / Telegram Contact
                          </label>
                          <input
                            type="text"
                            value={newPlaceForm.phone}
                            onChange={(e) =>
                              setNewPlaceForm({
                                ...newPlaceForm,
                                phone: e.target.value,
                              })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-stone-700 mb-1">
                            Opening Hours
                          </label>
                          <input
                            type="text"
                            value={newPlaceForm.hours}
                            onChange={(e) =>
                              setNewPlaceForm({
                                ...newPlaceForm,
                                hours: e.target.value,
                              })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm"
                          />
                        </div>
                      </div>
      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-stone-700 mb-1">
                            Street Address
                          </label>
                          <input
                            type="text"
                            value={newPlaceForm.address}
                            onChange={(e) =>
                              setNewPlaceForm({
                                ...newPlaceForm,
                                address: e.target.value,
                              })
                            }
                            placeholder="e.g., Riverside Road, Kampot"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-stone-700 mb-1">
                            Google Maps Link
                          </label>
                          <input
                            type="url"
                            value={newPlaceForm.googleMapsUrl}
                            onChange={(e) =>
                              setNewPlaceForm({
                                ...newPlaceForm,
                                googleMapsUrl: e.target.value,
                              })
                            }
                            placeholder="https://maps.google.com/..."
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm"
                          />
                        </div>
                      </div>
      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-stone-700 mb-1">
                            Cover Photo URL (Slideshow 1)
                          </label>
                          <input
                            type="url"
                            value={newPlaceForm.image1}
                            onChange={(e) =>
                              setNewPlaceForm({
                                ...newPlaceForm,
                                image1: e.target.value,
                              })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-stone-700 mb-1">
                            Gallery Photo URL (Slideshow 2)
                          </label>
                          <input
                            type="url"
                            value={newPlaceForm.image2}
                            onChange={(e) =>
                              setNewPlaceForm({
                                ...newPlaceForm,
                                image2: e.target.value,
                              })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm"
                          />
                        </div>
                      </div>
      
                      <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1">
                          Amenities (Comma separated)
                        </label>
                        <input
                          type="text"
                          value={newPlaceForm.amenitiesText}
                          onChange={(e) =>
                            setNewPlaceForm({
                              ...newPlaceForm,
                              amenitiesText: e.target.value,
                            })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm"
                        />
                      </div>
      
                      <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
                      >
                        <Send className="w-4 h-4" />
                        <span>Submit Place for Admin Approval</span>
                      </button>
                    </form>
                  </div>
      
                  {/* Right Column: Owner's Submissions & Analytics */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
                      <h2 className="text-lg font-bold text-emerald-950 mb-4 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-amber-600" />
                        <span>{t.mySubmissions}</span>
                      </h2>
      
                      <div className="space-y-4">
                        {ownerPlaces.map((item) => (
                          <div
                            key={item.id}
                            className="p-4 rounded-xl border border-stone-200 bg-stone-50/70 hover:bg-white transition"
                          >
                            <div className="flex items-start gap-3">
                              <img
                                src={item.images[0]}
                                alt={item.name}
                                className="w-16 h-16 rounded-xl object-cover shrink-0"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2">
                                  <h4 className="font-bold text-sm text-stone-900 truncate">
                                    {item.name}
                                  </h4>
                                  <span
                                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold shrink-0 ${
                                      item.status === "approved"
                                        ? "bg-emerald-100 text-emerald-800"
                                        : item.status === "pending"
                                          ? "bg-amber-100 text-amber-800"
                                          : "bg-rose-100 text-rose-800"
                                    }`}
                                  >
                                    {item.status === "approved"
                                      ? t.approved
                                      : item.status === "pending"
                                        ? t.pending
                                        : t.rejected}
                                  </span>
                                </div>
                                <p className="text-xs text-stone-500 mt-0.5">
                                  {item.province} • {item.category}
                                </p>
      
                                {/* Mini Analytics */}
                                <div className="flex items-center gap-4 mt-3 pt-2 border-t border-stone-200/70 text-xs text-stone-600">
                                  <span className="flex items-center gap-1">
                                    <Eye className="w-3.5 h-3.5 text-emerald-700" />
                                    <strong>{item.views || 0}</strong> views
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <MousePointerClick className="w-3.5 h-3.5 text-amber-600" />
                                    <strong>{item.mapClicks || 0}</strong> map clicks
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                                    <strong>{getAverageRating(item.reviews)}</strong>
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </main>
            )}
    </>
  );
}
