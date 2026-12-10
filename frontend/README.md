EVERYDAY — FULL-STACK E-COMMERCE APP

🔗 Live Demo: https://ecommerce-frontend-beryl-two.vercel.app/

A full-stack e-commerce demo with a responsive React storefront and a Node.js API.


FEATURES

- Home Page
  - Hero section with call-to-action
  - Feature highlights (Browse, Wishlist, Cart, Secure Access)
  - Entry point to the shopping flow

- Account registration and login
- Protected routes (Cart & Wishlist)
- Product listing using API data
- Product details page
- Add to cart with visual feedback
- Wishlist functionality
- Light / Dark mode toggle
- Fully responsive (mobile-first)
- Animated mobile navigation menu
- Toast notifications for user feedback
- Redirect to intended page after login
- Persisted cart, wishlist, and theme
- Product search, category filters, sorting, and pagination
- API loading and error states
- Checkout confirmation flow


TECH STACK

- React 19
- TypeScript
- React Router DOM
- Context API
- Vitest + React Testing Library
- react-hot-toast
- CSS (Flexbox & Media Queries)
- Fake Store API


AUTHENTICATION

- Accounts are stored in SQLite and passwords are hashed with bcrypt
- Authentication uses a JWT in an HTTP-only cookie
- Protected routes redirect unauthenticated users to Login
- After login, users are redirected back to the intended page

NODE.JS BACKEND

The full-stack setup is in:

  ../backend

It provides:

- SQLite user storage
- Password hashing with bcrypt
- JWT authentication stored in HTTP-only cookies
- Registration and login APIs
- Protected checkout API
- Demo account seeding

DEMO ACCOUNT

Use this account if you clone the repository:

- Email: demo@eshop.com
- Password: Demo1234!

You can also create a new account from the Login/Register screen.
The demo account is recreated automatically only if it is missing.

RUN FULL STACK

From frontend:

1. npm install
2. npm run dev:all

Frontend: http://localhost:5173
Backend: http://localhost:5000

For production, create backend/.env from .env.example and set a strong random JWT_SECRET.


## 📸 Screenshots

All UI screenshots are available in the "screenshots" folder, including:

### Home page
![Home page](screenshots/home.png)

### Products page (Light & Dark mode)
![Products page in light mode](screenshots/products-light.png)
![Products page in dark mode](screenshots/products-dark.png)

### Product details page
![Product details page](screenshots/products-details.png)

### Cart page
![Cart page](screenshots/cart.png)

### Wishlist page
![Wishlist page](screenshots/wishlist.png)

### Login page
![Login page](screenshots/login.png)

### Mobile navigation view
![Mobile navigation view](screenshots/mobile-menu.png)

### Mobile product browsing
![Mobile product browsing](screenshots/mobile-product.png)


PROJECT STRUCTURE

src/
  components/
    Navbar.tsx
    ProtectedRoute.tsx
  context/
    AuthContext.tsx
    CartContext.tsx
    WishlistContext.tsx
    ThemeContext.tsx
  pages/
    Home.tsx
    Products.tsx
    ProductDetails.tsx
    Cart.tsx
    Wishlist.tsx
    Login.tsx
  App.tsx
  main.tsx


GETTING STARTED

1. Clone the repository

   git clone https://github.com/negibharat8256/ecommerce-frontend.git

2. Move into the frontend folder

   cd ecommerce-frontend/frontend

3. Install dependencies

   npm install

4. Start the frontend and backend

   npm run dev:all

5. Run quality checks

   npm run lint

   npm test

   npm run build


AUTHOR

Bharat Negi
Frontend Developer