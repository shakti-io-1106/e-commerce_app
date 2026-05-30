# MERN E-Commerce Frontend

A production-ready React frontend for an e-commerce platform built with MERN stack, featuring Redux state management, authentication, and comprehensive product & order management.

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Navbar/              # Navigation component with search & cart badge
│   ├── Footer/              # Footer component
│   ├── ProductCard/         # Reusable product card
│   ├── Common/              # Common UI components (Loader, EmptyState, Button, etc.)
│   └── styles/              # Component-specific CSS files
├── pages/
│   ├── Home/                # Landing page with hero section & features
│   ├── ProductList/         # Products page with filters & search
│   ├── ProductDetail/       # Individual product detail page
│   ├── Cart/                # Shopping cart management
│   ├── Checkout/            # Checkout form & order summary
│   ├── Auth/                # Login & Register pages
│   ├── Orders/              # Order history & status
│   └── Profile/             # User profile management
├── services/
│   └── api/
│       ├── api.js           # Axios instance with interceptors
│       ├── productService.js   # Product API calls
│       ├── authService.js      # Authentication API calls
│       └── orderService.js     # Order API calls
├── store/
│   ├── slices/
│   │   ├── authSlice.js     # Authentication state
│   │   ├── cartSlice.js     # Shopping cart state
│   │   └── productSlice.js  # Products state
│   └── store.js             # Redux store configuration
├── hooks/
│   ├── useAuth.js           # Custom hook for authentication
│   ├── useCart.js           # Custom hook for cart management
│   └── useProducts.js       # Custom hook for products
├── utils/
│   ├── constants.js         # API endpoints & constants
│   ├── validators.js        # Yup validation schemas
│   └── helpers.js           # Utility functions (auth, formatting, etc.)
├── styles/
│   └── global.css           # Global styles & CSS variables
├── App.jsx                  # Main app component with routes
└── main.jsx                 # Entry point with Redux Provider
```

## 📦 Key Dependencies

- **React 18.2** - UI library
- **React Router 6.14** - Client-side routing
- **Redux Toolkit** - State management
- **Axios** - HTTP client
- **Formik & Yup** - Form management & validation
- **React Toastify** - Toast notifications
- **React Icons** - Icon library
- **js-cookie** - Cookie management
- **Vite** - Build tool

## 🚀 Getting Started

### Installation

```bash
cd frontend
npm install
```

### Configuration

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

### Development

```bash
npm run dev
```

The app will run at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview

```bash
npm run start
```

## 🔑 Key Features

### 1. **Authentication**

- User registration with validation
- Login with JWT tokens
- Automatic token refresh
- Protected routes
- Logout functionality

### 2. **Product Management**

- Product listing with pagination
- Product search functionality
- Category filtering
- Product detail page with specifications
- Stock availability display
- Product ratings

### 3. **Shopping Cart**

- Add/remove products
- Update quantities
- Persistent cart (localStorage)
- Cart total calculation
- Cart item count in navbar

### 4. **Checkout & Orders**

- Multi-step checkout form
- Shipping address collection
- Order summary
- Order history
- Order status tracking
- Order details view

### 5. **User Management**

- User profile page
- Profile update functionality
- Order history
- Account management

### 6. **UI/UX**

- Responsive design (mobile, tablet, desktop)
- Loading states
- Error handling with notifications
- Success messages
- Empty states
- Form validation

## 🔗 API Integration

The frontend expects a backend API at `VITE_API_URL` with the following endpoints:

### Authentication

- `POST /auth/register` - Register user
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user
- `GET /auth/me` - Get current user

### Products

- `GET /products` - Get all products with filters
- `GET /products/:id` - Get product by ID
- `GET /products/search` - Search products

### Cart

- `GET /cart` - Get user's cart
- `POST /cart/add` - Add item to cart
- `PUT /cart/update/:id` - Update cart item
- `DELETE /cart/remove/:id` - Remove item from cart

### Orders

- `POST /orders` - Create new order
- `GET /orders` - Get user's orders
- `GET /orders/:id` - Get order details

### User

- `GET /user/profile` - Get user profile
- `PUT /user/profile` - Update user profile

## 🎨 Styling

The project uses CSS with:

- CSS Variables for theming
- Flexbox & Grid layouts
- Responsive design patterns
- Smooth transitions & animations

### Primary Colors

- Primary: `#667eea`
- Secondary: `#764ba2`
- Danger: `#e74c3c`
- Success: `#2e7d32`

## 📝 Form Validation

All forms use Yup validation schemas:

- Login form
- Registration form
- Checkout form
- Profile form

## 🛒 Redux State Management

### Auth Slice

- User data
- Authentication token
- Loading & error states

### Cart Slice

- Cart items array
- Total price & item count
- Persistent storage

### Product Slice

- Products list
- Selected product
- Filters
- Loading & error states

## 🔒 Security Features

- JWT token storage in secure cookies
- Axios request/response interceptors
- Automatic 401 handling & redirect
- Input validation & sanitization
- CORS support

## 📱 Responsive Breakpoints

- Mobile: < 480px
- Tablet: 480px - 768px
- Desktop: > 768px

## 🐛 Error Handling

- API error handling with user-friendly messages
- Form validation errors
- Loading states during async operations
- Empty states for no results
- Toast notifications for feedback

## 🔄 Data Flow

```
Component → Hook (useAuth, useCart, useProducts)
    ↓
Redux Dispatch Action
    ↓
Redux Thunk / Reducer
    ↓
API Service (axios)
    ↓
Backend API
    ↓
Response → Store → Component → UI Update
```

## 📚 Component Examples

### Using useAuth Hook

```javascript
const { user, login, register, logout, error } = useAuth()

await login({ email, password })
if (user) // User is logged in
```

### Using useCart Hook

```javascript
const { items, totalPrice, addToCart, removeFromCart } = useCart();

addToCart(product);
removeFromCart(productId);
```

### Using useProducts Hook

```javascript
const { products, loadProducts, loadProductById } = useProducts();

loadProducts({ category: "electronics" });
```

## 🎯 Next Steps / Improvements

1. Add product filters (price range, ratings, etc.)
2. Implement wishlist functionality
3. Add product reviews & ratings
4. Implement pagination for products
5. Add payment gateway integration (Stripe, PayPal)
6. Implement email notifications
7. Add dark mode support
8. Add multi-language support
9. Implement advanced search with autocomplete
10. Add analytics tracking

## 📄 License

This project is part of the MERN Stack E-Commerce application.
