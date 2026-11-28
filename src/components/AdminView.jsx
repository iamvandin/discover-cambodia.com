import { useAppContext } from "../AppContext.jsx";
import { Star, Plus, Edit3, Trash2, CheckCircle2 } from "lucide-react";

export default function AdminView() {
  const { t, activeTab, places, adminSubTab, setAdminSubTab, approvedPlaces, pendingPlaces, allReviewsFlat, handleAdminStatusChange, handleAdminToggleFeatured, handleAdminDeletePlace, handleDeleteReview, openAdminEditor, platformAvgRating } = useAppContext();

  return (
    <>
      {/* ===================================================================== */}
            {/* VIEW 3: ADMIN DASHBOARD                                               */}
            {/* ===================================================================== */}
            {activeTab === "admin" && (
              <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
                {/* Header & Add New Place CTA */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
                      {t.adminDashboardTitle}
                    </h1>
                    <p className="text-sm text-stone-600 mt-1">
                      {t.adminDashboardSub}
                    </p>
                  </div>
                  <button
                    onClick={() => openAdminEditor(null)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white font-bold text-sm shadow-md transition"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t.addPlaceDirect}</span>
                  </button>
                </div>
      
                {/* KPI Overview Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
                    <p className="text-xs font-semibold text-stone-500 uppercase">
                      Total Destinations
                    </p>
                    <p className="text-3xl font-extrabold text-emerald-950 mt-1">
                      {places.length}
                    </p>
                    <p className="text-xs text-emerald-700 mt-1">
                      {approvedPlaces.length} live on site
                    </p>
                  </div>
      
                  <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
                    <p className="text-xs font-semibold text-stone-500 uppercase">
                      Pending Approvals
                    </p>
                    <p className="text-3xl font-extrabold text-amber-600 mt-1">
                      {pendingPlaces.length}
                    </p>
                    <p className="text-xs text-stone-500 mt-1">Owner submissions</p>
                  </div>
      
                  <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
                    <p className="text-xs font-semibold text-stone-500 uppercase">
                      Pro Partners
                    </p>
                    <p className="text-3xl font-extrabold text-teal-800 mt-1">
                      {places.filter((p) => p.isProPartner).length}
                    </p>
                    <p className="text-xs text-stone-500 mt-1">
                      Active subscriptions
                    </p>
                  </div>
      
                  <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
                    <p className="text-xs font-semibold text-stone-500 uppercase">
                      Platform Rating
                    </p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <p className="text-3xl font-extrabold text-stone-900">
                        {platformAvgRating}
                      </p>
                      <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
                    </div>
                    <p className="text-xs text-stone-500 mt-1">
                      {allReviewsFlat.length} verified reviews
                    </p>
                  </div>
                </div>
      
                {/* Admin Sub-Tabs */}
                <div className="flex items-center gap-2 border-b border-stone-200 mb-6 overflow-x-auto">
                  <button
                    onClick={() => setAdminSubTab("queue")}
                    className={`px-4 py-3 text-sm font-bold border-b-2 transition whitespace-nowrap flex items-center gap-2 ${
                      adminSubTab === "queue"
                        ? "border-emerald-900 text-emerald-950"
                        : "border-transparent text-stone-500 hover:text-stone-800"
                    }`}
                  >
                    <span>{t.approvalQueue}</span>
                    <span className="px-2 py-0.5 text-xs rounded-full bg-amber-100 text-amber-900">
                      {pendingPlaces.length}
                    </span>
                  </button>
      
                  <button
                    onClick={() => setAdminSubTab("places")}
                    className={`px-4 py-3 text-sm font-bold border-b-2 transition whitespace-nowrap ${
                      adminSubTab === "places"
                        ? "border-emerald-900 text-emerald-950"
                        : "border-transparent text-stone-500 hover:text-stone-800"
                    }`}
                  >
                    {t.allPlacesMgmt} ({places.length})
                  </button>
      
                  <button
                    onClick={() => setAdminSubTab("reviews")}
                    className={`px-4 py-3 text-sm font-bold border-b-2 transition whitespace-nowrap ${
                      adminSubTab === "reviews"
                        ? "border-emerald-900 text-emerald-950"
                        : "border-transparent text-stone-500 hover:text-stone-800"
                    }`}
                  >
                    {t.reviewModeration} ({allReviewsFlat.length})
                  </button>
                </div>
      
                {/* Sub-Tab 1: Approval Queue */}
                {adminSubTab === "queue" && (
                  <div className="space-y-4">
                    {pendingPlaces.length === 0 ? (
                      <div className="bg-white rounded-2xl border border-stone-200 p-10 text-center">
                        <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-2" />
                        <h3 className="font-bold text-lg text-stone-800">
                          All Caught Up!
                        </h3>
                        <p className="text-sm text-stone-500">
                          There are no pending business submissions waiting for
                          review.
                        </p>
                      </div>
                    ) : (
                      pendingPlaces.map((place) => (
                        <div
                          key={place.id}
                          className="bg-white rounded-2xl border border-amber-300 p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                        >
                          <div className="flex items-start gap-4">
                            <img
                              src={place.images[0]}
                              alt={place.name}
                              className="w-24 h-20 rounded-xl object-cover shrink-0"
                            />
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="font-bold text-lg text-stone-900">
                                  {place.name}
                                </h3>
                                <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                                  Pending Review
                                </span>
                              </div>
                              <p className="text-xs font-medium text-stone-500 mt-0.5">
                                {place.province} • {place.category} •{" "}
                                {place.contact?.phone}
                              </p>
                              <p className="text-sm text-stone-600 mt-2 line-clamp-2">
                                {place.description}
                              </p>
                            </div>
                          </div>
      
                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <button
                              onClick={() => openAdminEditor(place)}
                              className="px-3.5 py-2 rounded-xl border border-stone-300 hover:bg-stone-50 text-xs font-bold text-stone-700"
                            >
                              {t.edit}
                            </button>
                            <button
                              onClick={() =>
                                handleAdminStatusChange(place.id, "rejected")
                              }
                              className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold"
                            >
                              {t.reject}
                            </button>
                            <button
                              onClick={() =>
                                handleAdminStatusChange(place.id, "approved")
                              }
                              className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold shadow-sm"
                            >
                              ✓ {t.approve}
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
      
                {/* Sub-Tab 2: All Places Management Table */}
                {adminSubTab === "places" && (
                  <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-stone-50 border-b border-stone-200 text-xs font-bold text-stone-600 uppercase">
                            <th className="py-3.5 px-4">Destination</th>
                            <th className="py-3.5 px-4">Province</th>
                            <th className="py-3.5 px-4">Category</th>
                            <th className="py-3.5 px-4">Status</th>
                            <th className="py-3.5 px-4">Featured</th>
                            <th className="py-3.5 px-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-100 text-sm">
                          {places.map((place) => (
                            <tr key={place.id} className="hover:bg-stone-50/70">
                              <td className="py-3 px-4">
                                <div className="flex items-center gap-3">
                                  <img
                                    src={place.images[0]}
                                    alt={place.name}
                                    className="w-11 h-11 rounded-lg object-cover shrink-0"
                                  />
                                  <div>
                                    <p className="font-bold text-stone-900">
                                      {place.name}
                                    </p>
                                    <p className="text-xs text-stone-500">
                                      {place.khmerName}
                                    </p>
                                  </div>
                                </div>
                              </td>
                              <td className="py-3 px-4 font-medium text-stone-700">
                                {place.province}
                              </td>
                              <td className="py-3 px-4 text-xs text-stone-600">
                                {place.category}
                              </td>
                              <td className="py-3 px-4">
                                <span
                                  className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                                    place.status === "approved"
                                      ? "bg-emerald-100 text-emerald-800"
                                      : place.status === "pending"
                                        ? "bg-amber-100 text-amber-800"
                                        : "bg-rose-100 text-rose-800"
                                  }`}
                                >
                                  {place.status}
                                </span>
                              </td>
                              <td className="py-3 px-4">
                                <button
                                  onClick={() => handleAdminToggleFeatured(place.id)}
                                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition ${
                                    place.featured
                                      ? "bg-amber-100 border-amber-300 text-amber-900"
                                      : "bg-stone-100 border-stone-200 text-stone-500"
                                  }`}
                                >
                                  {place.featured ? "★ Featured" : "Standard"}
                                </button>
                              </td>
                              <td className="py-3 px-4 text-right">
                                <div className="inline-flex items-center gap-1.5">
                                  <button
                                    onClick={() => openAdminEditor(place)}
                                    className="p-2 rounded-lg text-emerald-800 hover:bg-emerald-50"
                                    title="Edit Place"
                                  >
                                    <Edit3 className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => handleAdminDeletePlace(place.id)}
                                    className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"
                                    title="Delete Place"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
      
                {/* Sub-Tab 3: Review Moderation */}
                {adminSubTab === "reviews" && (
                  <div className="space-y-3">
                    {allReviewsFlat.map((rev) => (
                      <div
                        key={rev.id}
                        className="bg-white p-4 rounded-2xl border border-stone-200 flex items-center justify-between gap-4"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-stone-900">
                              {rev.author}
                            </span>
                            <span className="text-xs text-stone-400">on</span>
                            <span className="text-xs font-bold text-emerald-800">
                              {rev.placeName}
                            </span>
                            <span className="inline-flex items-center gap-0.5 text-xs font-bold text-amber-600">
                              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                              {rev.rating}
                            </span>
                          </div>
                          <p className="text-sm text-stone-600 mt-1">{rev.comment}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteReview(rev.placeId, rev.id)}
                          className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold shrink-0"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </main>
            )}
    </>
  );
}
