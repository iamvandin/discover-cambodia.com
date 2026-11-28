import { useAppContext } from "../AppContext.jsx";
import { X } from "lucide-react";
import { PROVINCES, CATEGORIES } from "../data.js";

export default function AdminEditorModal() {
  const { t, places, editingPlace, setEditingPlace, handleAdminSavePlaceModal } = useAppContext();

  return (
    <>
      {/* MODAL 2: ADMIN ADD / EDIT PLACE MODAL                                 */}
            {/* ===================================================================== */}
            {editingPlace && (
              <div
                className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
                onClick={() => setEditingPlace(null)}
              >
                <div
                  className="bg-white w-full max-w-2xl rounded-3xl p-6 shadow-2xl my-auto max-h-[90vh] overflow-y-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-5">
                    <h2 className="text-xl font-extrabold text-emerald-950">
                      {places.some((p) => p.id === editingPlace.id)
                        ? "Edit Destination Details"
                        : "Add New Destination"}
                    </h2>
                    <button
                      onClick={() => setEditingPlace(null)}
                      className="p-2 rounded-full bg-stone-100 hover:bg-stone-200"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
      
                  <form onSubmit={handleAdminSavePlaceModal} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1">
                          Place Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={editingPlace.name}
                          onChange={(e) =>
                            setEditingPlace({ ...editingPlace, name: e.target.value })
                          }
                          className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1">
                          Khmer Name
                        </label>
                        <input
                          type="text"
                          value={editingPlace.khmerName}
                          onChange={(e) =>
                            setEditingPlace({
                              ...editingPlace,
                              khmerName: e.target.value,
                            })
                          }
                          className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
                        />
                      </div>
                    </div>
      
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1">
                          Province
                        </label>
                        <select
                          value={editingPlace.province}
                          onChange={(e) =>
                            setEditingPlace({
                              ...editingPlace,
                              province: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm bg-white"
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
                          Category
                        </label>
                        <select
                          value={editingPlace.category}
                          onChange={(e) =>
                            setEditingPlace({
                              ...editingPlace,
                              category: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm bg-white"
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
                          Status
                        </label>
                        <select
                          value={editingPlace.status}
                          onChange={(e) =>
                            setEditingPlace({
                              ...editingPlace,
                              status: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm bg-white"
                        >
                          <option value="approved">Approved (Live)</option>
                          <option value="pending">Pending Review</option>
                          <option value="rejected">Needs Revision</option>
                        </select>
                      </div>
                    </div>
      
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        Description *
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={editingPlace.description}
                        onChange={(e) =>
                          setEditingPlace({
                            ...editingPlace,
                            description: e.target.value,
                          })
                        }
                        className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
                      />
                    </div>
      
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1">
                          Phone
                        </label>
                        <input
                          type="text"
                          value={editingPlace.contact?.phone || ""}
                          onChange={(e) =>
                            setEditingPlace({
                              ...editingPlace,
                              contact: {
                                ...editingPlace.contact,
                                phone: e.target.value,
                              },
                            })
                          }
                          className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1">
                          Google Maps URL
                        </label>
                        <input
                          type="url"
                          value={editingPlace.contact?.googleMapsUrl || ""}
                          onChange={(e) =>
                            setEditingPlace({
                              ...editingPlace,
                              contact: {
                                ...editingPlace.contact,
                                googleMapsUrl: e.target.value,
                              },
                            })
                          }
                          className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
                        />
                      </div>
                    </div>
      
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        Slideshow Image URLs (One URL per line)
                      </label>
                      <textarea
                        rows={3}
                        value={editingPlace.imagesText || ""}
                        onChange={(e) =>
                          setEditingPlace({
                            ...editingPlace,
                            imagesText: e.target.value,
                          })
                        }
                        className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-xs font-mono"
                      />
                    </div>
      
                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-200">
                      <button
                        type="button"
                        onClick={() => setEditingPlace(null)}
                        className="px-4 py-2.5 rounded-xl border border-stone-300 text-sm font-bold text-stone-700"
                      >
                        {t.cancel}
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-sm font-bold shadow"
                      >
                        {t.saveChanges}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
      
            {/* ===================================================================== */}
    </>
  );
}
