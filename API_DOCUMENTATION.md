# API Documentation

## Base URL
```
https://api.ivitasa.com
```

## Authentication
Most endpoints don't require authentication. Some endpoints may require a bearer token.

## Endpoints

### Categories

#### 1. Get All Categories
```http
GET /categories
```

**Description**: Retrieves all available categories.

**Response Example**:
```json
{
  "data": [
    {
      "id": 1,
      "name_ar": "اسم الفئة",
      "name_en": "Category Name",
      "image_url": "https://...",
      "parent_id": null
    }
  ]
}
```

#### 2. Get Category with Subcategories
```http
GET /categories/id/:id
```

**Parameters**:
- `id` (path parameter): Category ID

**Description**: Retrieves a specific category along with its subcategories.

**Response Example**:
```json
{
  "data": {
    "id": 20,
    "name_ar": "اسم الفئة",
    "name_en": "Category Name",
    "subcategories": [...]
  }
}
```

---

### Products

#### 1. Get Product Details
```http
GET /products/id/:id
```

**Parameters**:
- `id` (path parameter): Product ID

**Description**: Retrieves detailed information about a specific product.

**Response Example**:
```json
{
  "data": {
    "id": 123,
    "name_ar": "اسم المنتج",
    "name_en": "Product Name",
    "description_ar": "وصف المنتج",
    "description_en": "Product Description",
    "price": 99.99,
    "old_price": 149.99,
    "brand_name_ar": "العلامة التجارية",
    "brand_name_en": "Brand Name",
    "image_url": "https://...",
    "in_stock": 1,
    "in_sale": 1
  }
}
```

#### 2. Get Products by Category
```http
GET /products/getbycat/:categoryId
```

**Parameters**:
- `categoryId` (path parameter): Category ID

**Query Parameters**:
- `limit` (optional): Number of products to return (default: 50)
- `offset` (optional): Pagination offset (default: 0)
- `brand_id` (optional): Filter by brand ID
- `price_from` (optional): Minimum price
- `price_to` (optional): Maximum price
- `sort_option` (optional): Sort option (1: newest, 2: price asc, 3: price desc)
- `in_stock` (optional): Filter by stock status (1: in stock)
- `in_sale` (optional): Filter by sale status (1: on sale)
- `is_local` (optional): Filter local products (1: local)

**Example**:
```http
GET /products/getbycat/20?limit=50&offset=0&brand_id=16&in_stock=1
```

**Response Example**:
```json
{
  "data": [
    {
      "id": 123,
      "name_ar": "اسم المنتج",
      "name_en": "Product Name",
      "price": 99.99,
      "brand_name_ar": "العلامة التجارية",
      "brand_name_en": "Brand Name",
      "image_url": "https://...",
      "in_stock": 1,
      "in_sale": 0
    }
  ]
}
```

#### 3. Search Products by Name
```http
GET /products/getbyname
```

**Query Parameters**:
- `name` (required): Search query
- `limit` (optional): Number of products to return (default: 50)
- `offset` (optional): Pagination offset (default: 0)

**Example**:
```http
GET /products/getbyname?name=Product&limit=50&offset=0
```

**Response Example**:
```json
{
  "data": [
    {
      "id": 123,
      "name_ar": "اسم المنتج",
      "name_en": "Product Name",
      "price": 99.99,
      "image_url": "https://..."
    }
  ]
}
```

---

### Brands

#### 1. Get Brands
```http
GET /brands/get
```

**Query Parameters**:
- `limit` (optional): Number of brands to return

**Example**:
```http
GET /brands/get?limit=100
```

**Response Example**:
```json
{
  "data": [
    {
      "id": 1,
      "name_ar": "اسم العلامة التجارية",
      "name_en": "Brand Name",
      "logo_url": "https://..."
    }
  ]
}
```

---

## Error Handling

All endpoints may return error responses in the following format:

```json
{
  "error": "Error message",
  "status": 400
}
```

### Common HTTP Status Codes

- `200 OK`: Request successful
- `400 Bad Request`: Invalid request parameters
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

---

## Implementation in the App

### API Service Layer
The application uses a centralized API service (`src/services/api.js`) that wraps all API calls using Axios.

### Redux Integration
All API calls are made through Redux Toolkit async thunks, providing:
- Loading states
- Error handling
- Data caching
- State management

### Example Usage

```javascript
// Fetch categories
dispatch(fetchCategories());

// Fetch products by category
dispatch(fetchProductsByCategory({ 
  categoryId: 20, 
  params: { limit: 50, brand_id: 16 } 
}));

// Search products
dispatch(searchProducts({ 
  name: 'Product', 
  params: { limit: 50 } 
}));
```

---

## Rate Limiting

Please be mindful of API rate limits. The application implements:
- Debounced search (500ms delay)
- Efficient state caching
- Minimal redundant requests

---

## Notes

- All text fields support both Arabic (`_ar`) and English (`_en`) versions
- Images may not always be available; implement fallbacks
- Prices are in Saudi Riyals (SAR)
- Stock status: 1 = in stock, 0 = out of stock
- Sale status: 1 = on sale, 0 = regular price
