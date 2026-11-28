# Discover Cambodia

Discover Cambodia is a React application for finding destinations across Cambodia. It includes an Explore directory, a business-owner portal, an admin dashboard, place details and reviews, and a saved-places trip planner. The interface supports English and Khmer.

## Getting started

Install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```

Use the local URL printed by Vite (normally `http://localhost:5173/`) to open the app.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with hot module replacement. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run Oxlint on the project. |

## Source layout

The app is split into smaller modules so screens and shared UI are easier to locate and update:

```text
src/
├── App.jsx
├── App.css
├── AppContext.jsx
├── data.js
├── index.css
├── main.jsx
└── components/
    ├── AdminEditorModal.jsx
    ├── AdminView.jsx
    ├── AppFooter.jsx
    ├── AppHeader.jsx
    ├── ExploreView.jsx
    ├── OwnerView.jsx
    ├── PlaceDetailModal.jsx
    └── SavedPlacesDrawer.jsx
```

### App and shared data

- `src/App.jsx` owns application state, Firebase authentication and Firestore synchronization, derived place lists, and event handlers. It provides shared values to the UI components and composes the page.
- `src/AppContext.jsx` defines the React context and `useAppContext` hook used by extracted components.
- `src/data.js` contains English and Khmer translations, province and category options, initial destination records, and the shared average-rating helper.

### UI components

- `src/components/AppHeader.jsx` contains the brand, navigation, trip-planner action, language switcher, and toast notification.
- `src/components/ExploreView.jsx` contains destination search and filters, featured listings, and destination cards.
- `src/components/OwnerView.jsx` contains subscription options, the new-place form, and owner listing analytics.
- `src/components/AdminView.jsx` contains destination metrics, the approval queue, place management, and review moderation.
- `src/components/PlaceDetailModal.jsx` contains the destination slideshow, details, contact links, map action, and review form/list.
- `src/components/AdminEditorModal.jsx` contains the add/edit destination form.
- `src/components/SavedPlacesDrawer.jsx` contains the Trip Planner drawer.
- `src/components/AppFooter.jsx` contains the site footer.

### Styles

- `src/index.css` contains global styles and Tailwind CSS import.
- `src/App.css` contains application-level and responsive layout rules.
- Tailwind CSS utility classes are used throughout the JSX components.

## Data and Firebase

The app starts with sample destination records from `src/data.js`. When Firebase configuration is provided by the hosting environment, the app uses Firebase Authentication and Firestore to synchronize destination data. Without Firebase configuration, it continues with the in-memory sample data.

## Updating the app

- To change sample destinations, translations, provinces, categories, or the rating helper, edit `src/data.js`.
- To update a screen, edit its corresponding component under `src/components/`.
- To update app state, Firebase integration, or shared event handlers, edit `src/App.jsx`.
- To update global or responsive styles, edit `src/index.css` or `src/App.css`.
