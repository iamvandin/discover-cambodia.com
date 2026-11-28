import React, { useState, useEffect, useMemo } from "react";
// import { useState } from "react";
import "./App.css";
import {
  Search,
  MapPin,
  Star,
  Heart,
  Phone,
  Globe,
  ExternalLink,
  Clock,
  ChevronLeft,
  ChevronRight,
  Plus,
  Check,
  X,
  Edit3,
  Trash2,
  Shield,
  Store,
  Compass,
  Award,
  TrendingUp,
  Eye,
  MousePointerClick,
  Sparkles,
  MessageSquare,
  CheckCircle2,
  Bookmark,
  Send,
  Crown,
  Languages,
  Navigation,
} from "lucide-react";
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

// --- Translations (English / Khmer) ---
const TRANSLATIONS = {
  en: {
    brandName: "Discover Cambodia",
    brandSub: "រុករកកម្ពុជា",
    explore: "Explore",
    savedPlaces: "Trip Planner",
    ownerPortal: "List Your Place",
    adminPanel: "Admin Panel",
    heroBadge: "Kingdom of Wonder • Official Guide",
    heroTitle: "Find the Soul of Cambodia",
    heroSubtitle:
      "Explore ancient temples, hidden islands, specialty coffee roasteries, and vibrant night markets across all provinces.",
    searchPlaceholder: "Search Angkor Wat, Kep crab, coffee, Siem Reap...",
    allProvinces: "All Provinces",
    allCategories: "All Categories",
    featuredSpots: "Popular & Featured Destinations",
    resultsFound: "places found",
    viewDetails: "View Details",
    openNow: "Open Now",
    closed: "Closed",
    reviews: "reviews",
    description: "About This Place",
    highlights: "Amenities & Highlights",
    contactLocation: "Contact & Location",
    openInMaps: "Open in Google Maps",
    writeReview: "Rate & Write a Review",
    yourName: "Your Name",
    yourComment: "Share your experience, tips, or favorite dish...",
    submitReview: "Post Review",
    visitorReviews: "Visitor Reviews",
    noSavedTitle: "Your Trip Planner is Empty",
    noSavedSub:
      "Tap the heart icon on any destination to save it for your Cambodia itinerary.",
    ownerDashboardTitle: "Business & Place Owner Portal",
    ownerDashboardSub:
      "Promote your cafe, hotel, tour, or local shop to thousands of travelers and locals.",
    subscriptionPlans: "Subscription Tiers",
    submitNewPlace: "Submit a New Place",
    mySubmissions: "My Listed Places & Performance",
    adminDashboardTitle: "Platform Administration",
    adminDashboardSub:
      "Manage destinations, approve business listings, and moderate community reviews.",
    approvalQueue: "Approval Queue",
    allPlacesMgmt: "All Destinations",
    reviewModeration: "Review Moderation",
    addPlaceDirect: "+ Add New Place",
    approve: "Approve & Publish",
    reject: "Reject",
    featured: "Featured",
    pending: "Pending Approval",
    approved: "Live & Approved",
    rejected: "Needs Revision",
    saveChanges: "Save Changes",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    proBadge: "Verified Partner",
  },
  km: {
    brandName: "រុករកកម្ពុជា",
    brandSub: "Discover Cambodia",
    explore: "ស្វែងរកទីកន្លែង",
    savedPlaces: "កន្លែងបានរក្សាទុក",
    ownerPortal: "ចុះឈ្មោះអាជីវកម្ម",
    adminPanel: "គ្រប់គ្រងប្រព័ន្ធ",
    heroBadge: "ព្រះរាជាណាចក្រអច្ឆរិយៈ",
    heroTitle: "ស្វែងរកទីកន្លែងដ៏ស្រស់ស្អាតនៅកម្ពុជា",
    heroSubtitle:
      "រុករកប្រាសាទបុរាណ កោះធម្មជាតិ ហាងកាហ្វេទំនើប និងផ្សាររាត្រីដ៏សម្បូរបែបនៅគ្រប់ខេត្តក្រុង។",
    searchPlaceholder: "ស្វែងរក អង្គរវត្ត, ក្តាមកែប, កាហ្វេ, សៀមរាប...",
    allProvinces: "គ្រប់ខេត្ត-ក្រុង",
    allCategories: "គ្រប់ប្រភេទ",
    featuredSpots: "ទីកន្លែងពេញនិយម និងណែនាំ",
    resultsFound: "ទីកន្លែងត្រូវបានរកឃើញ",
    viewDetails: "មើលព័ត៌មានលម្អិត",
    openNow: "កំពុងបើក",
    closed: "បិទទ្វារ",
    reviews: "មតិយោបល់",
    description: "អំពីទីកន្លែងនេះ",
    highlights: "សេវាកម្ម និងលក្ខណៈពិសេស",
    contactLocation: "ទំនាក់ទំនង និងទីតាំង",
    openInMaps: "បើកក្នុង Google Maps",
    writeReview: "ផ្តល់ពិន្ទុ និងបញ្ចេញមតិ",
    yourName: "ឈ្មោះរបស់អ្នក",
    yourComment: "ចែករំលែកបទពិសោធន៍របស់អ្នកនៅទីនេះ...",
    submitReview: "បញ្ជូនមតិយោបល់",
    visitorReviews: "មតិយោបល់ពីភ្ញៀវ",
    noSavedTitle: "មិនទាន់មានទីកន្លែងរក្សាទុកទេ",
    noSavedSub:
      "ចុចលើរូបបេះដូងដើម្បីរក្សាទុកទីកន្លែងសម្រាប់ដំណើរកម្សាន្តរបស់អ្នក។",
    ownerDashboardTitle: "ផ្ទាំងគ្រប់គ្រងម្ចាស់អាជីវកម្ម",
    ownerDashboardSub:
      "ផ្សព្វផ្សាយហាងកាហ្វេ សណ្ឋាគារ ឬរមណីយដ្ឋានរបស់អ្នកទៅកាន់ភ្ញៀវទេសចរ។",
    subscriptionPlans: "កញ្ចប់សេវាកម្មប្រចាំខែ",
    submitNewPlace: "បញ្ចូលទីកន្លែងថ្មី",
    mySubmissions: "ទីកន្លែងដែលបានដាក់ស្នើ",
    adminDashboardTitle: "ផ្ទាំងគ្រប់គ្រងរបស់ Admin",
    adminDashboardSub:
      "គ្រប់គ្រងទីកន្លែង អនុម័តការស្នើសុំ និងត្រួតពិនិត្យមតិយោបល់។",
    approvalQueue: "រង់ចាំការអនុម័ត",
    allPlacesMgmt: "ទីកន្លែងទាំងអស់",
    reviewModeration: "គ្រប់គ្រងមតិយោបល់",
    addPlaceDirect: "+ បន្ថែមទីកន្លែងថ្មី",
    approve: "អនុម័ត និងផ្សព្វផ្សាយ",
    reject: "បដិសេធ",
    featured: "ពិសេស",
    pending: "រង់ចាំពិនិត្យ",
    approved: "បានអនុម័ត",
    rejected: "ត្រូវកែសម្រួល",
    saveChanges: "រក្សាទុក",
    cancel: "បោះបង់",
    delete: "លុប",
    edit: "កែប្រែ",
    proBadge: "ដៃគូផ្លូវការ",
  },
};

const PROVINCES = [
  "Phnom Penh",
  "Siem Reap",
  "Sihanoukville",
  "Kampot",
  "Battambang",
  "Kep",
  "Mondulkiri",
];

const CATEGORIES = [
  { id: "Temples & Heritage", label: "Temples & Heritage", icon: "🏛️" },
  { id: "Cafes & Dining", label: "Cafes & Dining", icon: "☕" },
  { id: "Nature & Islands", label: "Nature & Islands", icon: "🏝️" },
  { id: "Nightlife & Markets", label: "Nightlife & Markets", icon: "🏮" },
  { id: "Hotels & Resorts", label: "Hotels & Resorts", icon: "🏨" },
  { id: "Museums & Culture", label: "Museums & Culture", icon: "🎭" },
];

// --- 8 Authentic Cambodian Destinations ---
const INITIAL_PLACES = [
  {
    id: "place-angkor-wat",
    name: "Angkor Wat Archaeological Park",
    khmerName: "ប្រាសាទអង្គរវត្ត",
    province: "Siem Reap",
    category: "Temples & Heritage",
    priceTier: "$$",
    isOpen: true,
    hours: "05:00 AM – 05:30 PM",
    featured: true,
    isProPartner: true,
    status: "approved",
    ownerId: "system",
    views: 14820,
    mapClicks: 4310,
    description:
      "The crown jewel of Khmer architecture and the largest religious monument in the world. Built in the 12th century by King Suryavarman II, Angkor Wat features intricate bas-reliefs, iconic lotus-bud towers, and breathtaking sunrise reflections over the ancient moat.",
    amenities: [
      "Sunrise Access",
      "Guided Tours",
      "Wheelchair Paths",
      "Restrooms",
      "Local Dining Nearby",
      "Photography Spot",
    ],
    contact: {
      phone: "+855 63 963 409",
      website: "https://www.angkorenterprise.gov.kh",
      address: "Krong Siem Reap, Siem Reap Province, Cambodia",
      googleMapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Angkor+Wat+Siem+Reap+Cambodia",
    },
    images: [
      "https://images.unsplash.com/photo-1540611025311-01df3cef54b5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600240644455-3edc55c375fe?auto=format&fit=crop&w=1200&q=80",
    ],
    reviews: [
      {
        id: "r1",
        author: "Sophea Chan",
        rating: 5,
        date: "2026-11-12",
        comment:
          "Arrived at 5:15 AM for sunrise—truly unforgettable! Bring plenty of water and breathable clothing.",
      },
      {
        id: "r2",
        author: "Marcus Vance",
        rating: 5,
        date: "2026-10-28",
        comment:
          "Hire a licensed local guide at the entrance; the stories carved into the galleries bring history alive.",
      },
    ],
  },
  {
    id: "place-brown-roastery",
    name: "BROWN Coffee Roastery (BKK1)",
    khmerName: "ប្រោន កាហ្វេ រ៉ូស្ទើរី",
    province: "Phnom Penh",
    category: "Cafes & Dining",
    priceTier: "$$",
    isOpen: true,
    hours: "06:30 AM – 09:00 PM",
    featured: true,
    isProPartner: true,
    status: "approved",
    ownerId: "demo-owner",
    views: 8420,
    mapClicks: 2890,
    description:
      "Cambodia’s premier specialty coffee roastery blending contemporary Khmer architectural design with freshly roasted single-origin beans, artisanal pastries, and hearty fusion brunch dishes in the heart of Boeung Keng Kang 1.",
    amenities: [
      "High-Speed Wi-Fi",
      "Power Outlets",
      "Air Conditioned",
      "Specialty Roast",
      "Vegan Options",
      "Motorbike & Car Parking",
    ],
    contact: {
      phone: "+855 23 215 215",
      website: "https://www.browncoffee.com.kh",
      address: "Street 57 corner Street 294, BKK1, Phnom Penh",
      googleMapsUrl:
        "https://www.google.com/maps/search/?api=1&query=BROWN+Coffee+Roastery+BKK1+Phnom+Penh",
    },
    images: [
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
    ],
    reviews: [
      {
        id: "r3",
        author: "Dara Lim",
        rating: 5,
        date: "2026-11-20",
        comment:
          "Best iced palm sugar latte in Phnom Penh! Great natural lighting and quiet upstairs workspace.",
      },
      {
        id: "r4",
        author: "Elena Rostova",
        rating: 4,
        date: "2026-11-05",
        comment:
          "Amazing croissants and friendly baristas. Gets busy around noon on weekends.",
      },
    ],
  },
  {
    id: "place-koh-rong-samloem",
    name: "Saracen Bay, Koh Rong Samloem",
    khmerName: "ឆ្នេរសារ៉ាសេន កោះរ៉ុងសន្លឹម",
    province: "Sihanoukville",
    category: "Nature & Islands",
    priceTier: "$$$",
    isOpen: true,
    hours: "Open 24 Hours (Ferries 8AM–4PM)",
    featured: true,
    isProPartner: true,
    status: "approved",
    ownerId: "system",
    views: 11240,
    mapClicks: 3640,
    description:
      "A crescent-shaped paradise of powdery white silica sand and crystal-clear turquoise waters. Ideal for tranquil beachfront bungalows, bioluminescent plankton night swims, snorkeling, and jungle treks to Lazy Beach.",
    amenities: [
      "White Sand Beach",
      "Snorkeling & Kayaks",
      "Beachfront Bungalows",
      "Bioluminescent Plankton",
      "Family Friendly",
    ],
    contact: {
      phone: "+855 12 889 432",
      website: "https://www.tourismcambodia.com",
      address: "Saracen Bay, Koh Rong Sanloem, Preah Sihanouk",
      googleMapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Saracen+Bay+Koh+Rong+Samloem+Cambodia",
    },
    images: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
    ],
    reviews: [
      {
        id: "r5",
        author: "Liam O’Connor",
        rating: 5,
        date: "2026-11-18",
        comment:
          "Pure serenity. Water is calm like a swimming pool and the sunset walk to Lazy Beach is a must.",
      },
    ],
  },
  {
    id: "place-kampot-pepper",
    name: "La Plantation Kampot Pepper Farm",
    khmerName: "ចម្ការម្រេចកំពត ឡាផ្លេនថេសិន",
    province: "Kampot",
    category: "Nature & Islands",
    priceTier: "$",
    isOpen: true,
    hours: "09:00 AM – 06:00 PM",
    featured: true,
    isProPartner: false,
    status: "approved",
    ownerId: "demo-owner",
    views: 6910,
    mapClicks: 2450,
    description:
      "Nestled in the scenic foothills near Secret Lake, this sustainable organic farm offers free guided tours and pepper tastings of world-famous Geographical Indication (GI) Kampot Pepper alongside traditional Khmer farm-to-table dining.",
    amenities: [
      "Free Guided Tours",
      "Pepper Tasting",
      "Farm-to-Table Restaurant",
      "Organic Shop",
      "Scenic Mountain Views",
    ],
    contact: {
      phone: "+855 17 704 203",
      website: "https://www.laplantation.com",
      address: "Bosjheng Village, Kon Sat, Kampot Province",
      googleMapsUrl:
        "https://www.google.com/maps/search/?api=1&query=La+Plantation+Kampot+Pepper+Farm",
    },
    images: [
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
    ],
    reviews: [
      {
        id: "r6",
        author: "Bopha Meas",
        rating: 5,
        date: "2026-11-02",
        comment:
          "Educational, peaceful, and the fresh green peppercorn beef lok lak at their restaurant is 10/10!",
      },
    ],
  },
  {
    id: "place-bamboo-train",
    name: "Battambang Bamboo Train (Norry)",
    khmerName: "ឡូរីបាត់ដំបង",
    province: "Battambang",
    category: "Museums & Culture",
    priceTier: "$",
    isOpen: true,
    hours: "07:30 AM – 06:00 PM",
    featured: false,
    isProPartner: false,
    status: "approved",
    ownerId: "system",
    views: 5340,
    mapClicks: 1820,
    description:
      "Experience an exhilarating open-air ride on an ingenious bamboo platform powered by a small motor, skimming across scenic rice paddies, rural villages, and lush countryside in Cambodia’s rice bowl province.",
    amenities: [
      "Local Experience",
      "Scenic Countryside",
      "Family Friendly",
      "Souvenir Stalls",
      "Easy Parking",
    ],
    contact: {
      phone: "+855 53 952 110",
      website: "https://www.tourismcambodia.org",
      address: "O Dambang, Sangkae District, Battambang",
      googleMapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Battambang+Bamboo+Train+Cambodia",
    },
    images: [
      "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    ],
    reviews: [
      {
        id: "r7",
        author: "Kevin Tran",
        rating: 4,
        date: "2026-10-19",
        comment:
          "Super fun ride through the fields! Go around 4:30 PM when the golden hour light hits the rice paddies.",
      },
    ],
  },
  {
    id: "place-kep-crab-market",
    name: "Kep Coastal Crab Market (Psar Kdam)",
    khmerName: "ផ្សារក្តាម ខេត្តកែប",
    province: "Kep",
    category: "Cafes & Dining",
    priceTier: "$$",
    isOpen: true,
    hours: "07:00 AM – 08:30 PM",
    featured: true,
    isProPartner: true,
    status: "approved",
    ownerId: "system",
    views: 9120,
    mapClicks: 3120,
    description:
      "Watch local fishermen haul bamboo traps directly from the Gulf of Thailand and savor freshly steamed blue swimmer crab stir-fried with fragrant green Kampot peppercorns right by the ocean breeze.",
    amenities: [
      "Fresh Seafood",
      "Oceanfront Dining",
      "Local Market",
      "Sunset Views",
      "Halal Seafood Options",
    ],
    contact: {
      phone: "+855 36 690 112",
      website: "https://www.visitkep.com",
      address: "Road 33A, Krong Kaeb, Kep Province",
      googleMapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Kep+Crab+Market+Cambodia",
    },
    images: [
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1200&q=80",
    ],
    reviews: [
      {
        id: "r8",
        author: "Sreymom Keo",
        rating: 5,
        date: "2026-11-24",
        comment:
          "Nothing beats fresh crab cooked on the spot with Kampot green pepper! Great prices too.",
      },
    ],
  },
  {
    id: "place-royal-palace",
    name: "Royal Palace & Silver Pagoda",
    khmerName: "ព្រះបរមរាជវាំង និងវត្តព្រះកែវមរកត",
    province: "Phnom Penh",
    category: "Temples & Heritage",
    priceTier: "$$",
    isOpen: true,
    hours: "08:00 AM – 05:00 PM",
    featured: false,
    isProPartner: false,
    status: "approved",
    ownerId: "system",
    views: 10450,
    mapClicks: 3490,
    description:
      "The glittering golden spires of Phnom Penh’s iconic riverside landmark. Explore manicured tropical gardens, the Throne Hall, and the Silver Pagoda floored with over 5,000 solid silver tiles and housing the Emerald Buddha.",
    amenities: [
      "Royal Architecture",
      "Audio Guides",
      "Manicured Gardens",
      "Riverside Location",
      "Dress Code Required",
    ],
    contact: {
      phone: "+855 23 211 912",
      website: "https://www.royalpalace.gov.kh",
      address: "Samdach Sothearos Blvd (3), Phnom Penh",
      googleMapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Royal+Palace+Phnom+Penh+Cambodia",
    },
    images: [
      "https://images.unsplash.com/photo-1563492065599-3520f775eeed?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200&q=80",
    ],
    reviews: [
      {
        id: "r9",
        author: "Hannah Abbott",
        rating: 5,
        date: "2026-11-09",
        comment:
          "Stunning craftsmanship and peaceful courtyards. Remember to cover shoulders and knees!",
      },
    ],
  },
  {
    id: "place-pub-street",
    name: "Siem Reap Pub Street & Old Market",
    khmerName: "ផាប់ស្ទ្រីត និងផ្សារចាស់ សៀមរាប",
    province: "Siem Reap",
    category: "Nightlife & Markets",
    priceTier: "$$",
    isOpen: true,
    hours: "04:00 PM – 02:00 AM",
    featured: false,
    isProPartner: true,
    status: "approved",
    ownerId: "system",
    views: 9870,
    mapClicks: 3210,
    description:
      "The lively evening heartbeat of Siem Reap! After exploring the temples, unwind under colorful neon lanterns with Khmer Amok dining, live acoustic music, night market artisan crafts, and vibrant street energy.",
    amenities: [
      "Live Music",
      "Khmer & International Food",
      "Night Market Shopping",
      "Pedestrian Zone",
      "Tuk-Tuk Hub",
    ],
    contact: {
      phone: "+855 63 760 444",
      website: "https://www.siemreap.net",
      address: "Street 08, Krong Siem Reap, Cambodia",
      googleMapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Pub+Street+Siem+Reap+Cambodia",
    },
    images: [
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
    ],
    reviews: [
      {
        id: "r10",
        author: "Vibol Sok",
        rating: 5,
        date: "2026-11-22",
        comment:
          "Great atmosphere every evening! Lots of local food stalls and rooftop lounges nearby.",
      },
    ],
  },
];

// --- Helper: Compute Average Rating ---
const getAverageRating = (reviews = []) => {
  if (!reviews.length) return "5.0";
  const sum = reviews.reduce((acc, r) => acc + Number(r.rating || 5), 0);
  return (sum / reviews.length).toFixed(1);
};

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

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-800 font-sans selection:bg-amber-200 selection:text-emerald-950">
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

      {/* ===================================================================== */}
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

      {/* Footer */}
      <footer className="bg-emerald-950 text-emerald-200/80 border-t border-emerald-900 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-amber-400" />
            <span className="font-bold text-white text-sm">
              Discover Cambodia • រុករកកម្ពុជា
            </span>
          </div>
          <p>
            Connecting travelers & locals with the Kingdom of Wonder’s finest
            destinations.
          </p>
        </div>
      </footer>
    </div>
  );
}
