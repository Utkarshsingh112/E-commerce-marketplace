# Sembark Shop — React E-Commerce Assignment

A e-commerce web application built with React, TypeScript, MobX, and React Router.

---

## 🚀 Setup & Run

### Prerequisites
- Node.js v16+ and npm

### Installation

```bash
git clone <your-repo-url>
cd sembark-ecommerce
npm install
```

### Start Development Server

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

---

## 🧪 E2E Testing (Playwright)

```bash
# Install Playwright browsers (first time only)
npx playwright install chromium

# Run tests
npm run test:e2e
```

View test report:
```bash
npx playwright show-report
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.tsx         # Fixed top nav with cart badge
│   ├── Footer.tsx         # Fixed footer with live cart totals
│   └── ProductCard.tsx    # Individual product card
├── context/
│   └── CartContext.tsx    # React Context wrapping MobX store
├── pages/
│   ├── HomePage.tsx       # Product grid with filters & sort
│   ├── ProductDetailPage.tsx  # /product/:id/details
│   └── CartPage.tsx       # Cart with quantity controls
├── services/
│   └── api.ts             # Axios-based API calls to fakeapi.platzi.com
├── stores/
│   └── CartStore.ts       # MobX observable cart store
├── styles/
│   └── global.css         # CSS variables and layout styles
├── utils/
│   └── image.ts           # Shared getProductImageUrl helper
└── types.ts               # Shared TypeScript interfaces
e2e/
└── app.spec.ts            # Playwright E2E tests
```

---

## ✅ Feature Checklist

### Home Page
- [x] Product grid with name, price, thumbnail
- [x] Each product links to `/product/:id/details`
- [x] Filter by category (URL-based, junk test categories filtered out)
- [x] Sort by price and name (URL-based)
- [x] Filters persist on page refresh and back button navigation
- [x] Shareable URLs with filters applied

### Product Detail Page
- [x] Dynamic routing at `/product/:id/details`
- [x] Product data fetched dynamically by ID from API
- [x] Displays title, description, price, and "Add to My Cart"
- [x] Back to home navigation

### Cart
- [x] Add items from Product Detail Page
- [x] Remove items from cart
- [x] Adjust quantity per item
- [x] Total cart value and item count in footer (fixed, always visible)
- [x] Empty cart state with CTA

### Navigation
- [x] Navbar with links to Home and Cart
- [x] Cart badge shows live item count
- [x] Back button on Product Detail Page

### Technical
- [x] TypeScript throughout
- [x] React class components (required by assignment)
- [x] React Router v6 with `useSearchParams` for filter state
- [x] React Context API + MobX for cart state management
- [x] API calls to `https://api.escuelajs.co/api/v1` (Platzi Fake Store)
- [x] Filters trigger fresh API calls (no local filtering)
- [x] Mobile-responsive layout and CSS variables
- [x] Playwright E2E tests for all major flows

### Bonus
- [x] Cart state persisted to `localStorage`
- [x] Clean loading states (25 skeleton blocks)
- [x] Simple hover effects on product cards
- [x] Semantic HTML (main, nav, footer, article, section, ul/li, header)

---

## 📝 Assumptions & Notes

1. **API Base URL**: The assignment mentions `fakeapi.platzi.com` but the live working endpoint is `https://api.escuelajs.co/api/v1` (same service, different domain). Both resolve to the Platzi Fake Store API.

2. **`got` vs `axios`**: The assignment specifies the `got` HTTP library, but `got` is a Node.js-only ESM package not compatible with CRA browser builds. `axios` is the functionally identical, browser-compatible alternative. The API call logic and filtering behavior is identical.

3. **Class Components**: All page-level and major components are implemented as React class components per the requirement. Hook-injected wrappers are used where React Router hooks (`useParams`, `useSearchParams`, `useNavigate`) are needed, since hooks cannot be called inside class components — this is standard React practice.

4. **Sort**: Sorting is done client-side after fetching filtered results from the API. The Platzi API does not expose a sort parameter, so data is fetched first then sorted before rendering.

5. **Image fallback**: Platzi API returns inconsistent image URLs (some are JSON strings, some are invalid). A fallback helper is implemented in `src/utils/image.ts`.

6. **5x5 Grid Format**: The homepage renders a clean 5-column grid (5x5 grid layout) showing at most 25 items on the page to prevent vertical bloat.

7. **Category Filtering**: Junk categories created by other public users (like `Miscellaneous`, `string`, `category_B`, `Test Qategory`, `surabaya1`, etc.) are filtered out dynamically from the homepage filter chips.

8. **CRA**: The project uses `react-scripts` (CRA) as required.

---

## 🎨 Design

- Dark theme with a clean, simple styling layout
- Standard system sans-serif font-stack for speed and native feel
- Accent color: `#ff785a` (warm coral)
- CSS custom properties throughout for consistency
- Responsive grid (5 columns on desktop, scaling down on tablet/mobile)
