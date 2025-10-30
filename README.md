# Ivita E-Commerce Catalog

A modern, responsive e-commerce catalog built with React and ivita APIs. This application allows users to browse products, search by name, filter by categories and brands, and view detailed product information.

## Features

- 📱 **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- 🌐 **Bilingual Support** - Full Arabic and English language support
- 🔍 **Live Search** - Real-time product search with debouncing
- 📂 **Category Browsing** - Browse products by main categories and subcategories
- 🏷️ **Brand Filtering** - Filter products by brand
- 🛍️ **Product Details** - View comprehensive product information in a modal
- ⚡ **Redux Toolkit** - Efficient state management
- 🎨 **Modern UI** - Built with Tailwind CSS and Lucide icons

## Tech Stack

- **React** - UI library with functional components and hooks
- **Redux Toolkit** - State management
- **Axios** - HTTP client for API requests
- **React Router DOM** - Navigation
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Vite** - Fast build tool and dev server

## Project Structure

```
src/
├── components/
│   ├── Layout/
│   │   ├── Header.jsx        # Top navigation with search and language toggle
│   │   └── Sidebar.jsx       # Categories and brands sidebar
│   ├── Products/
│   │   ├── ProductCard.jsx   # Individual product card
│   │   ├── ProductGrid.jsx   # Grid layout for products
│   │   └── ProductModal.jsx  # Product details modal
│   └── UI/
│       ├── LoadingSpinner.jsx # Loading state component
│       └── ErrorMessage.jsx   # Error state component
├── pages/
│   └── Home.jsx              # Main page
├── services/
│   └── api.js                # API service layer
├── store/
│   ├── store.js              # Redux store configuration
│   ├── categoriesSlice.js    # Categories state management
│   ├── productsSlice.js      # Products state management
│   ├── brandsSlice.js        # Brands state management
│   └── languageSlice.js      # Language state management
└── utils/
    └── translations.js       # Translation utilities
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Ivita_task
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`
   
   **Note**: The app will automatically load products from the first category on startup.

## Troubleshooting

### Styles not loading?
- Make sure to restart the dev server after installation
- Clear browser cache (Ctrl+Shift+R)
- Check that Tailwind CSS is properly installed

### No products showing?
- Check your internet connection
- Verify API is accessible: https://api.ivitasa.com/categories
- Open browser console (F12) to check for errors
- The app auto-loads products from the first category

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## API Endpoints Used

The application uses the following ivita API endpoints:

- **Categories**
  - `GET /categories` - Get all categories
  - `GET /categories/id/:id` - Get category with subcategories

- **Products**
  - `GET /products/id/:id` - Get product details
  - `GET /products/getbycat/:categoryId` - Get products by category
  - `GET /products/getbyname` - Search products by name

- **Brands**
  - `GET /brands/get` - Get all brands

## Features in Detail

### Search Functionality
- Real-time search with 500ms debounce
- Searches in both Arabic and English
- Maintains brand filter during search

### Category & Brand Filtering
- Click on any category to view its products
- Filter products by brand
- Filters work together (category + brand)
- Visual indication of selected filters

### Product Details
- Click "View Details" on any product card
- Modal displays full product information
- Shows product image, name, price, brand, description
- Indicates stock status and sale status

### Language Support
- Toggle between Arabic and English
- RTL support for Arabic
- All UI elements and product information translated

## Responsive Design

- **Mobile** (< 640px): Single column product grid
- **Tablet** (640px - 1024px): 2 column product grid
- **Desktop** (> 1024px): 3-4 column product grid
- Sidebar collapses on mobile devices

## State Management

The application uses Redux Toolkit for state management with the following slices:

- **Categories Slice**: Manages categories data and loading states
- **Products Slice**: Manages products, search results, and filters
- **Brands Slice**: Manages brands data
- **Language Slice**: Manages current language (ar/en)

## Error Handling

- Network errors are caught and displayed to users
- Loading states shown during API calls
- Empty states when no products found
- Image fallbacks for missing product images

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created as part of a frontend developer assessment task.

## Author

Frontend Developer Assessment - Ivita Task
