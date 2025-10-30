# Architecture Documentation

## Overview

This application follows a modern React architecture with Redux Toolkit for state management, following best practices for scalability and maintainability.

## Technology Stack

### Core
- **React 19** - UI library with hooks and functional components
- **Redux Toolkit** - State management with simplified Redux
- **React Router DOM** - Client-side routing
- **Vite** - Build tool and development server

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library

### HTTP Client
- **Axios** - Promise-based HTTP client

## Architecture Patterns

### 1. Component-Based Architecture

```
Components
├── Layout Components (Header, Sidebar)
├── Feature Components (Products, Categories)
└── UI Components (LoadingSpinner, ErrorMessage)
```

**Principles**:
- Single Responsibility
- Reusability
- Composition over Inheritance
- Props-based communication

### 2. State Management (Redux Toolkit)

```
State
├── Categories (categories list, selected category)
├── Products (products list, filters, search results)
├── Brands (brands list)
└── Language (current language)
```

**Pattern**: Slice-based state management
- Each domain has its own slice
- Async operations use createAsyncThunk
- Immutable updates with Immer (built-in)

### 3. Service Layer

```javascript
API Service
├── categoriesAPI
├── productsAPI
└── brandsAPI
```

**Benefits**:
- Centralized API configuration
- Easy to mock for testing
- Consistent error handling
- Single source of truth for endpoints

## Directory Structure

```
src/
├── components/
│   ├── Layout/
│   │   ├── Header.jsx           # Top navigation
│   │   └── Sidebar.jsx          # Categories & brands sidebar
│   ├── Products/
│   │   ├── ProductCard.jsx      # Individual product
│   │   ├── ProductGrid.jsx      # Products grid layout
│   │   └── ProductModal.jsx     # Product details modal
│   └── UI/
│       ├── LoadingSpinner.jsx   # Loading state
│       └── ErrorMessage.jsx     # Error state
├── pages/
│   └── Home.jsx                 # Main page
├── services/
│   └── api.js                   # API service layer
├── store/
│   ├── store.js                 # Redux store config
│   ├── categoriesSlice.js       # Categories state
│   ├── productsSlice.js         # Products state
│   ├── brandsSlice.js           # Brands state
│   └── languageSlice.js         # Language state
├── utils/
│   └── translations.js          # i18n utilities
├── App.jsx                      # Root component
└── main.jsx                     # Entry point
```

## Data Flow

### 1. User Interaction Flow

```
User Action
    ↓
Component Event Handler
    ↓
Redux Action Dispatch
    ↓
Async Thunk (API Call)
    ↓
API Service
    ↓
External API
    ↓
Response
    ↓
Redux State Update
    ↓
Component Re-render
```

### 2. Example: Category Selection

```javascript
// 1. User clicks category
<button onClick={() => onCategorySelect(categoryId)}>

// 2. Event handler dispatches action
const handleCategorySelect = (categoryId) => {
  dispatch(fetchProductsByCategory({ categoryId, params }));
};

// 3. Async thunk makes API call
export const fetchProductsByCategory = createAsyncThunk(
  'products/fetchByCategory',
  async ({ categoryId, params }) => {
    const response = await productsAPI.getProductsByCategory(categoryId, params);
    return response.data;
  }
);

// 4. State updates
.addCase(fetchProductsByCategory.fulfilled, (state, action) => {
  state.items = action.payload;
  state.loading = false;
});

// 5. Component re-renders with new data
const products = useSelector((state) => state.products.items);
```

## Component Patterns

### 1. Container/Presentational Pattern

**Container (Smart Component)**:
```javascript
// Home.jsx - Handles logic and state
const Home = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);
  
  useEffect(() => {
    dispatch(fetchProducts());
  }, []);
  
  return <ProductGrid products={products} />;
};
```

**Presentational (Dumb Component)**:
```javascript
// ProductGrid.jsx - Only renders UI
const ProductGrid = ({ products }) => {
  return (
    <div className="grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
```

### 2. Custom Hooks Pattern

```javascript
// useTranslation hook
export const useTranslation = (lang) => {
  return (key) => translations[lang]?.[key] || key;
};

// Usage
const t = useTranslation(language);
const title = t('appTitle');
```

## State Management Details

### Redux Store Structure

```javascript
{
  categories: {
    items: [],
    selectedCategory: null,
    loading: false,
    error: null
  },
  products: {
    items: [],
    selectedProduct: null,
    searchResults: [],
    loading: false,
    error: null,
    filters: {
      brandId: null,
      priceFrom: 0,
      priceTo: null,
      inStock: null,
      inSale: null
    }
  },
  brands: {
    items: [],
    loading: false,
    error: null
  },
  language: {
    current: 'ar'
  }
}
```

### Async Thunk Pattern

```javascript
export const fetchData = createAsyncThunk(
  'slice/fetchData',
  async (params, { rejectWithValue }) => {
    try {
      const response = await api.getData(params);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);
```

## API Integration

### Service Layer Pattern

```javascript
// api.js
const api = axios.create({
  baseURL: 'https://api.ivitasa.com',
  headers: { 'Content-Type': 'application/json' }
});

export const productsAPI = {
  getProductDetails: (id) => api.get(`/products/id/${id}`),
  getProductsByCategory: (categoryId, params) => 
    api.get(`/products/getbycat/${categoryId}`, { params }),
  searchProducts: (name, params) => 
    api.get('/products/getbyname', { params: { name, ...params } })
};
```

## Performance Optimizations

### 1. Debouncing
```javascript
// Search with 500ms debounce
const handleSearch = useCallback((query) => {
  if (searchTimeout) clearTimeout(searchTimeout);
  
  const timeout = setTimeout(() => {
    dispatch(searchProducts({ name: query }));
  }, 500);
  
  setSearchTimeout(timeout);
}, [dispatch]);
```

### 2. Memoization
- Redux Toolkit uses Immer for efficient updates
- React.memo for expensive components (if needed)
- useCallback for event handlers
- useMemo for computed values

### 3. Code Splitting
- Lazy loading for routes (can be added)
- Dynamic imports for large components

## Error Handling

### Levels of Error Handling

1. **API Level** (axios interceptors)
2. **Redux Level** (rejected actions)
3. **Component Level** (error boundaries)
4. **UI Level** (error messages)

### Example

```javascript
// Redux slice
.addCase(fetchData.rejected, (state, action) => {
  state.loading = false;
  state.error = action.error.message;
});

// Component
{error && <ErrorMessage message={error} />}
```

## Internationalization (i18n)

### Translation System

```javascript
// translations.js
export const translations = {
  ar: { key: 'قيمة' },
  en: { key: 'value' }
};

// Usage
const language = useSelector(state => state.language.current);
const t = useTranslation(language);
const text = t('key');
```

### RTL Support

```javascript
// Conditional RTL
<div dir={language === 'ar' ? 'rtl' : 'ltr'}>
```

## Styling Architecture

### Tailwind CSS Approach

- **Utility-first**: Use Tailwind classes directly
- **Responsive**: Mobile-first breakpoints
- **Consistent**: Design system through config
- **No CSS files**: Styles in JSX

### Example

```javascript
<div className="
  grid 
  grid-cols-1 
  sm:grid-cols-2 
  lg:grid-cols-3 
  xl:grid-cols-4 
  gap-6
">
```

## Testing Strategy (Future)

### Recommended Approach

1. **Unit Tests** - Jest + React Testing Library
2. **Integration Tests** - Test Redux + Components
3. **E2E Tests** - Playwright/Cypress
4. **API Mocking** - MSW (Mock Service Worker)

## Security Considerations

1. **No sensitive data in client**
2. **API keys in environment variables**
3. **Input validation**
4. **XSS prevention** (React default)
5. **HTTPS only** for API calls

## Scalability

### Current Architecture Supports

- ✅ Adding new features
- ✅ Adding new pages
- ✅ Adding new API endpoints
- ✅ Adding new languages
- ✅ Team collaboration

### Future Enhancements

- TypeScript for type safety
- More sophisticated routing
- Advanced caching strategies
- Offline support (PWA)
- Server-side rendering (Next.js)

## Build & Deployment

### Development
```bash
npm run dev  # Vite dev server
```

### Production
```bash
npm run build   # Build for production
npm run preview # Preview production build
```

### Output
```
dist/
├── assets/
│   ├── index-[hash].js
│   └── index-[hash].css
└── index.html
```

## Best Practices Followed

1. ✅ Component composition
2. ✅ Single responsibility principle
3. ✅ DRY (Don't Repeat Yourself)
4. ✅ Consistent naming conventions
5. ✅ Proper error handling
6. ✅ Loading states
7. ✅ Responsive design
8. ✅ Accessibility considerations
9. ✅ Clean code organization
10. ✅ Comprehensive documentation

## Conclusion

This architecture provides a solid foundation for a scalable, maintainable e-commerce application with modern React best practices.
