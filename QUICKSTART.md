# Quick Start Guide

Get up and running with Ivita E-Commerce Catalog in 5 minutes!

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Modern web browser

## Installation

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Navigate to `http://localhost:5173` (or the port shown in terminal)

## First Steps

### 1. Browse Categories
- Look at the sidebar on the left
- Click on any category to view its products
- Click "All Categories" to see all products

### 2. Search for Products
- Use the search bar at the top
- Type product name in Arabic or English
- Results appear instantly (with 500ms debounce)

### 3. Filter by Brand
- Scroll down in the sidebar to see brands
- Click on any brand to filter products
- Combine with category filter for precise results

### 4. View Product Details
- Click "View Details" button on any product card
- See full product information in a modal
- Close modal by clicking X or outside the modal

### 5. Switch Language
- Click the language button (AR/EN) in the header
- Interface switches between Arabic and English
- Layout changes to RTL for Arabic

## Features Overview

### 🔍 Search
- Real-time search
- Works in both languages
- Maintains filters while searching

### 📂 Categories
- Main categories in sidebar
- Click to filter products
- Visual indication of selection

### 🏷️ Brands
- Brand list in sidebar
- Filter products by brand
- Works with category filter

### 🛍️ Products
- Responsive grid layout
- Product image, name, price
- Sale badges
- Stock status
- Brand information

### 📱 Responsive
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 3-4 columns

## Common Tasks

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Run Linter
```bash
npm run lint
```

## Troubleshooting

### Port Already in Use
If port 5173 is in use, Vite will automatically use the next available port.

### Dependencies Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

## Project Structure (Simplified)

```
Ivita_task/
├── src/
│   ├── components/      # React components
│   ├── pages/          # Page components
│   ├── store/          # Redux state
│   ├── services/       # API calls
│   └── utils/          # Helper functions
├── public/             # Static files
└── package.json        # Dependencies
```

## Key Files

- `src/App.jsx` - Main app component
- `src/pages/Home.jsx` - Home page
- `src/store/store.js` - Redux store
- `src/services/api.js` - API configuration
- `src/utils/translations.js` - Language translations

## Next Steps

1. ✅ Explore the application
2. 📖 Read the full [README.md](README.md)
3. 🔧 Check [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
4. 🎨 Review [FEATURES.md](FEATURES.md)
5. 🤝 See [CONTRIBUTING.md](CONTRIBUTING.md) to contribute

## Need Help?

- Check the [README.md](README.md) for detailed documentation
- Review [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for API details
- See [FEATURES.md](FEATURES.md) for feature list

## Quick Tips

💡 **Tip 1**: Use the search bar to quickly find products
💡 **Tip 2**: Combine category and brand filters for better results
💡 **Tip 3**: Switch to Arabic to see RTL layout in action
💡 **Tip 4**: Try the app on different screen sizes

---

Happy coding! 🚀
