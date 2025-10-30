# Contributing Guide

## Development Setup

1. **Fork and Clone**
   ```bash
   git clone <your-fork-url>
   cd Ivita_task
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

## Project Structure

### Components Organization

```
src/components/
├── Layout/           # Layout components (Header, Sidebar)
├── Products/         # Product-related components
└── UI/              # Reusable UI components
```

**Guidelines**:
- Keep components small and focused
- Use functional components with hooks
- Extract reusable logic into custom hooks
- Follow the existing naming conventions

### State Management

All state is managed using Redux Toolkit:

```
src/store/
├── store.js              # Redux store configuration
├── categoriesSlice.js    # Categories state
├── productsSlice.js      # Products state
├── brandsSlice.js        # Brands state
└── languageSlice.js      # Language state
```

**Guidelines**:
- Use createAsyncThunk for API calls
- Keep slices focused on a single domain
- Use extraReducers for async actions
- Handle loading and error states

### Styling

We use **Tailwind CSS** for styling:

**Guidelines**:
- Use Tailwind utility classes
- Keep responsive design in mind (mobile-first)
- Use consistent spacing (4, 6, 8, etc.)
- Follow the existing color scheme

### API Integration

All API calls go through the service layer:

```javascript
// src/services/api.js
import { categoriesAPI, productsAPI, brandsAPI } from './services/api';
```

**Guidelines**:
- Don't call APIs directly from components
- Use Redux async thunks
- Handle errors gracefully
- Show loading states

## Code Style

### JavaScript/React

- Use ES6+ features
- Prefer `const` over `let`
- Use arrow functions
- Destructure props and state
- Use meaningful variable names

**Example**:
```javascript
const ProductCard = ({ product, onViewDetails }) => {
  const { name_ar, name_en, price } = product;
  const language = useSelector((state) => state.language.current);
  
  return (
    <div className="bg-white rounded-lg shadow-md">
      {/* Component content */}
    </div>
  );
};
```

### Component Structure

1. Imports
2. Component definition
3. State and hooks
4. Event handlers
5. Effects
6. Render logic
7. Export

**Example**:
```javascript
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

const MyComponent = () => {
  // State
  const [localState, setLocalState] = useState(null);
  const reduxState = useSelector((state) => state.slice);
  const dispatch = useDispatch();
  
  // Event handlers
  const handleClick = () => {
    // Handle click
  };
  
  // Effects
  useEffect(() => {
    // Side effects
  }, []);
  
  // Render
  return <div>Content</div>;
};

export default MyComponent;
```

## Adding New Features

### 1. Create a New Component

```bash
# Create component file
touch src/components/Category/NewComponent.jsx
```

```javascript
import { useSelector } from 'react-redux';

const NewComponent = ({ prop1, prop2 }) => {
  const language = useSelector((state) => state.language.current);
  
  return (
    <div className="container">
      {/* Component content */}
    </div>
  );
};

export default NewComponent;
```

### 2. Add Redux State (if needed)

```javascript
// src/store/newSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchData = createAsyncThunk(
  'slice/fetchData',
  async (params) => {
    const response = await api.getData(params);
    return response.data;
  }
);

const newSlice = createSlice({
  name: 'newSlice',
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default newSlice.reducer;
```

### 3. Add Translations

```javascript
// src/utils/translations.js
export const translations = {
  ar: {
    // ... existing translations
    newKey: 'النص بالعربية',
  },
  en: {
    // ... existing translations
    newKey: 'Text in English',
  },
};
```

## Testing

Before submitting:

1. **Test all features**
   - Browse categories
   - Search products
   - Filter by brand
   - View product details
   - Switch languages

2. **Test responsive design**
   - Mobile (< 640px)
   - Tablet (640px - 1024px)
   - Desktop (> 1024px)

3. **Test error states**
   - Network errors
   - Empty states
   - Loading states

4. **Run linter**
   ```bash
   npm run lint
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## Commit Guidelines

Use clear, descriptive commit messages:

```bash
# Good
git commit -m "Add product filtering by price range"
git commit -m "Fix search debounce timing issue"
git commit -m "Update Arabic translations for product details"

# Bad
git commit -m "fix bug"
git commit -m "update"
git commit -m "changes"
```

### Commit Message Format

```
<type>: <subject>

<body (optional)>
```

**Types**:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

## Pull Request Process

1. Create a feature branch
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Make your changes

3. Test thoroughly

4. Commit with clear messages

5. Push to your fork
   ```bash
   git push origin feature/your-feature-name
   ```

6. Create a Pull Request with:
   - Clear title
   - Description of changes
   - Screenshots (if UI changes)
   - Testing steps

## Questions?

If you have questions or need help:
- Check existing documentation
- Review similar components
- Ask in the PR comments

## License

By contributing, you agree that your contributions will be licensed under the same license as the project.
