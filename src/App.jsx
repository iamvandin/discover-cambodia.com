import React, { useState, useEffect, useMemo } from "react";
import "./App.css";
import ExploreView from "./components/ExploreView.jsx";
import OwnerView from "./components/OwnerView.jsx";
import AdminView from "./components/AdminView.jsx";
import AppHeader from "./components/AppHeader.jsx";
import PlaceDetailModal from "./components/PlaceDetailModal.jsx";
import AdminEditorModal from "./components/AdminEditorModal.jsx";
import SavedPlacesDrawer from "./components/SavedPlacesDrawer.jsx";
import AppFooter from "./components/AppFooter.jsx";
import {
  TRANSLATIONS,
  INITIAL_PLACES,
  getAverageRating,
} from "./data.js";
import { AppContext } from "./AppContext.jsx";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  signInAnonymously,
  signInWithCustomToken,
  onAuthStateChanged,
} from "firebase/auth";
import {
  getFirestore,
  doc,
  setDoc,
  onSnapshot,
  collection,
} from "firebase/firestore";

// --- Safe Firebase Initialization ---
let db = null;
let auth = null;
const appId =
  typeof __app_id !== "undefined" ? __app_id : "discover-cambodia-app";

try {
  if (typeof __firebase_config !== "undefined" && __firebase_config) {
    const firebaseConfig = JSON.parse(__firebase_config);
    const app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
  }
} catch (err) {
  console.warn(
    "Firebase not initialized, running in responsive in-memory mode.",
    err,
  );
}

export default function App() {
  // Language & Navigation Role
  const [lang, setLang] = useState("en");
  const t = TRANSLATIONS[lang];
  const [activeTab, setActiveTab] = useState("explore"); // 'explore' | 'owner' | 'admin'
  const [user, setUser] = useState(null);

  // Core Data State
  const [places, setPlaces] = useState(INITIAL_PLACES);
  const [savedIds, setSavedIds] = useState([
    "place-angkor-wat",
    "place-brown-roastery",
  ]);
  const [ownerPlan, setOwnerPlan] = useState("pro"); // 'free' | 'pro' | 'enterprise'

  // Filter & Discovery State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProvince, setSelectedProvince] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [onlyFeatured, setOnlyFeatured] = useState(false);

  // Modals & Drawers
  const [selectedPlaceId, setSelectedPlaceId] = useState(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Review Form State
  const [reviewAuthor, setReviewAuthor] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  // Business Owner Submission Form State
  const [newPlaceForm, setNewPlaceForm] = useState({
    name: "",
    khmerName: "",
    province: "Phnom Penh",
    category: "Cafes & Dining",
    priceTier: "$$",
    hours: "08:00 AM – 09:00 PM",
    description: "",
    amenitiesText: "Free Wi-Fi, Air Conditioned, Parking, Family Friendly",
    phone: "+855 ",
    website: "",
    address: "",
    googleMapsUrl: "",
    image1:
      "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1200&q=80",
    image2:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
  });

  // Admin Edit/Create Modal State
  const [editingPlace, setEditingPlace] = useState(null);
  const [adminSubTab, setAdminSubTab] = useState("queue"); // 'queue' | 'places' | 'reviews'

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // --- Firebase Auth Setup (Mandatory Pattern) ---
  useEffect(() => {
    if (!auth) return;
    const initAuth = async () => {
      try {
        if (
          typeof __initial_auth_token !== "undefined" &&
          __initial_auth_token
        ) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (e) {
        console.warn("Auth fallback active:", e);
      }
    };
    initAuth();
    const unsubscribe = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsubscribe();
  }, []);

  // --- Firebase Firestore Real-Time Sync (When Configured) ---
  useEffect(() => {
    if (!db || !user) return;
    const placesCol = collection(
      db,
      "artifacts",
      appId,
      "public",
      "data",
      "places",
    );
    const unsubscribe = onSnapshot(
      placesCol,
      (snapshot) => {
        if (!snapshot.empty) {
          const loaded = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
          setPlaces(loaded);
        }
      },
      (err) => console.warn("Firestore sync notice:", err),
    );
    return () => unsubscribe();
  }, [user]);

  // Helper to persist place updates to Firestore if connected
  const persistPlaceToCloud = async (placeObj) => {
    if (!db || !user) return;
    try {
      const ref = doc(
        db,
        "artifacts",
        appId,
        "public",
        "data",
        "places",
        placeObj.id,
      );
      await setDoc(ref, placeObj);
    } catch (e) {
      console.warn("Cloud save skipped:", e);
    }
  };

  // --- Derived Lists ---
  const approvedPlaces = useMemo(() => {
    return places.filter((p) => p.status === "approved");
  }, [places]);

  const filteredPlaces = useMemo(() => {
    return approvedPlaces.filter((place) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !q ||
        place.name.toLowerCase().includes(q) ||
        (place.khmerName && place.khmerName.toLowerCase().includes(q)) ||
        place.province.toLowerCase().includes(q) ||
        place.category.toLowerCase().includes(q) ||
        place.description.toLowerCase().includes(q);
      const matchesProvince =
        selectedProvince === "All" || place.province === selectedProvince;
      const matchesCategory =
        selectedCategory === "All" || place.category === selectedCategory;
      const matchesFeatured = !onlyFeatured || place.featured;
      return (
        matchesQuery && matchesProvince && matchesCategory && matchesFeatured
      );
    });
  }, [
    approvedPlaces,
    searchQuery,
    selectedProvince,
    selectedCategory,
    onlyFeatured,
  ]);

  const selectedPlace = useMemo(
    () => places.find((p) => p.id === selectedPlaceId) || null,
    [places, selectedPlaceId],
  );

  const pendingPlaces = useMemo(
    () => places.filter((p) => p.status === "pending"),
    [places],
  );
  const ownerPlaces = useMemo(
    () => places.filter((p) => p.ownerId === "demo-owner"),
    [places],
  );
  const savedPlacesList = useMemo(
    () => places.filter((p) => savedIds.includes(p.id)),
    [places, savedIds],
  );

  const allReviewsFlat = useMemo(() => {
    const list = [];
    places.forEach((p) => {
      (p.reviews || []).forEach((r) => {
        list.push({ ...r, placeId: p.id, placeName: p.name });
      });
    });
    return list;
  }, [places]);

  // --- Handlers ---
  const toggleBookmark = (e, placeId) => {
    if (e) e.stopPropagation();
    setSavedIds((prev) => {
      const exists = prev.includes(placeId);
      const next = exists
        ? prev.filter((id) => id !== placeId)
        : [...prev, placeId];
      showToast(
        exists
          ? "Removed from Trip Planner"
          : "Saved to your Cambodia Trip Planner!",
      );
      return next;
    });
  };

  const openPlaceDetail = (place) => {
    setSelectedPlaceId(place.id);
    setActiveSlideIndex(0);
    // Increment view counter
    const updated = { ...place, views: (place.views || 0) + 1 };
    setPlaces((prev) => prev.map((p) => (p.id === place.id ? updated : p)));
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!selectedPlace || !reviewComment.trim()) return;
    const newReview = {
      id: `rev-${Date.now()}`,
      author: reviewAuthor.trim() || "Traveler in Cambodia",
      rating: Number(reviewRating),
      date: new Date().toISOString().split("T")[0],
      comment: reviewComment.trim(),
    };
    const updatedPlace = {
      ...selectedPlace,
      reviews: [newReview, ...(selectedPlace.reviews || [])],
    };
    setPlaces((prev) =>
      prev.map((p) => (p.id === selectedPlace.id ? updatedPlace : p)),
    );
    persistPlaceToCloud(updatedPlace);
    setReviewAuthor("");
    setReviewComment("");
    setReviewRating(5);
    showToast("Thank you! Your review has been published.");
  };

  const handleOwnerSubmitPlace = (e) => {
    e.preventDefault();
    if (!newPlaceForm.name.trim() || !newPlaceForm.description.trim()) return;

    const images = [
      newPlaceForm.image1.trim(),
      newPlaceForm.image2.trim(),
    ].filter(Boolean);
    if (!images.length) {
      images.push(
        "https://images.unsplash.com/photo-1540611025311-01df3cef54b5?auto=format&fit=crop&w=1200&q=80",
      );
    }

    const mapsUrl =
      newPlaceForm.googleMapsUrl.trim() ||
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${newPlaceForm.name} ${newPlaceForm.province} Cambodia`,
      )}`;

    const created = {
      id: `place-${Date.now()}`,
      name: newPlaceForm.name.trim(),
      khmerName: newPlaceForm.khmerName.trim() || "ទីកន្លែងថ្មី",
      province: newPlaceForm.province,
      category: newPlaceForm.category,
      priceTier: newPlaceForm.priceTier,
      isOpen: true,
      hours: newPlaceForm.hours || "08:00 AM – 08:00 PM",
      featured: ownerPlan === "enterprise",
      isProPartner: ownerPlan !== "free",
      status: "pending",
      ownerId: "demo-owner",
      views: 1,
      mapClicks: 0,
      description: newPlaceForm.description.trim(),
      amenities: newPlaceForm.amenitiesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      contact: {
        phone: newPlaceForm.phone.trim() || "+855 12 000 000",
        website:
          newPlaceForm.website.trim() || "https://www.tourismcambodia.com",
        address:
          newPlaceForm.address.trim() || `${newPlaceForm.province}, Cambodia`,
        googleMapsUrl: mapsUrl,
      },
      images,
      reviews: [],
    };

    setPlaces((prev) => [created, ...prev]);
    persistPlaceToCloud(created);
    setNewPlaceForm({
      ...newPlaceForm,
      name: "",
      khmerName: "",
      description: "",
      website: "",
      address: "",
      googleMapsUrl: "",
    });
    showToast("Submitted! Your place is now in the Admin Approval Queue.");
  };

  const handleAdminStatusChange = (placeId, newStatus) => {
    setPlaces((prev) =>
      prev.map((p) => {
        if (p.id !== placeId) return p;
        const updated = { ...p, status: newStatus };
        persistPlaceToCloud(updated);
        return updated;
      }),
    );
    showToast(
      newStatus === "approved"
        ? "Destination approved and published live!"
        : "Submission marked as Needs Revision.",
    );
  };

  const handleAdminToggleFeatured = (placeId) => {
    setPlaces((prev) =>
      prev.map((p) => {
        if (p.id !== placeId) return p;
        const updated = { ...p, featured: !p.featured };
        persistPlaceToCloud(updated);
        return updated;
      }),
    );
    showToast("Updated featured placement.");
  };

  const handleAdminDeletePlace = (placeId) => {
    setPlaces((prev) => prev.filter((p) => p.id !== placeId));
    if (selectedPlaceId === placeId) setSelectedPlaceId(null);
    showToast("Destination removed from platform.");
  };

  const handleAdminSavePlaceModal = (e) => {
    e.preventDefault();
    if (!editingPlace || !editingPlace.name.trim()) return;

    const cleanImages = (editingPlace.imagesText || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const formatted = {
      ...editingPlace,
      images: cleanImages.length
        ? cleanImages
        : [
            "https://images.unsplash.com/photo-1540611025311-01df3cef54b5?auto=format&fit=crop&w=1200&q=80",
          ],
      amenities:
        typeof editingPlace.amenitiesText === "string"
          ? editingPlace.amenitiesText
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : editingPlace.amenities || [],
    };
    delete formatted.imagesText;
    delete formatted.amenitiesText;

    setPlaces((prev) => {
      const exists = prev.some((p) => p.id === formatted.id);
      if (exists) {
        return prev.map((p) => (p.id === formatted.id ? formatted : p));
      }
      return [formatted, ...prev];
    });
    persistPlaceToCloud(formatted);
    setEditingPlace(null);
    showToast("Destination details saved successfully!");
  };

  const handleDeleteReview = (placeId, reviewId) => {
    setPlaces((prev) =>
      prev.map((p) => {
        if (p.id !== placeId) return p;
        const updated = {
          ...p,
          reviews: (p.reviews || []).filter((r) => r.id !== reviewId),
        };
        persistPlaceToCloud(updated);
        return updated;
      }),
    );
    showToast("Comment removed by moderator.");
  };

  const openAdminEditor = (place = null) => {
    if (place) {
      setEditingPlace({
        ...place,
        imagesText: (place.images || []).join("\n"),
        amenitiesText: (place.amenities || []).join(", "),
      });
    } else {
      setEditingPlace({
        id: `place-${Date.now()}`,
        name: "",
        khmerName: "",
        province: "Siem Reap",
        category: "Temples & Heritage",
        priceTier: "$$",
        isOpen: true,
        hours: "08:00 AM – 06:00 PM",
        featured: true,
        isProPartner: true,
        status: "approved",
        ownerId: "system",
        views: 120,
        mapClicks: 35,
        description: "",
        amenitiesText: "Guided Tours, Photography Spot, Parking",
        contact: {
          phone: "+855 12 345 678",
          website: "https://www.tourismcambodia.com",
          address: "Siem Reap, Cambodia",
          googleMapsUrl:
            "https://www.google.com/maps/search/?api=1&query=Cambodia",
        },
        imagesText:
          "https://images.unsplash.com/photo-1540611025311-01df3cef54b5?auto=format&fit=crop&w=1200&q=80",
        reviews: [],
      });
    }
  };

  // Platform KPI stats
  const platformAvgRating = useMemo(() => {
    if (!places.length) return "4.9";
    const sum = places.reduce(
      (acc, p) => acc + parseFloat(getAverageRating(p.reviews)),
      0,
    );
    return (sum / places.length).toFixed(2);
  }, [places]);

  const appContext = {
    lang,
    setLang,
    t,
    activeTab,
    setActiveTab,
    user,
    places,
    setPlaces,
    savedIds,
    setSavedIds,
    ownerPlan,
    setOwnerPlan,
    searchQuery,
    setSearchQuery,
    selectedProvince,
    setSelectedProvince,
    selectedCategory,
    setSelectedCategory,
    onlyFeatured,
    setOnlyFeatured,
    selectedPlaceId,
    setSelectedPlaceId,
    activeSlideIndex,
    setActiveSlideIndex,
    isSavedDrawerOpen,
    setIsSavedDrawerOpen,
    toastMessage,
    setToastMessage,
    reviewAuthor,
    setReviewAuthor,
    reviewRating,
    setReviewRating,
    reviewComment,
    setReviewComment,
    newPlaceForm,
    setNewPlaceForm,
    editingPlace,
    setEditingPlace,
    adminSubTab,
    setAdminSubTab,
    showToast,
    persistPlaceToCloud,
    approvedPlaces,
    filteredPlaces,
    selectedPlace,
    pendingPlaces,
    ownerPlaces,
    savedPlacesList,
    allReviewsFlat,
    toggleBookmark,
    openPlaceDetail,
    handleAddReview,
    handleOwnerSubmitPlace,
    handleAdminStatusChange,
    handleAdminToggleFeatured,
    handleAdminDeletePlace,
    handleAdminSavePlaceModal,
    handleDeleteReview,
    openAdminEditor,
    platformAvgRating,
  };

  return (
    <AppContext.Provider value={appContext}>
      <div className="min-h-screen bg-[#FAF8F5] text-stone-800 font-sans selection:bg-amber-200 selection:text-emerald-950">
        <AppHeader />

        <ExploreView />

        <OwnerView />

        <AdminView />

        <PlaceDetailModal />

        <AdminEditorModal />

        <SavedPlacesDrawer />

        <AppFooter />
      </div>
    </AppContext.Provider>
  );
}
