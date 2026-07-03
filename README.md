# VoltGadgets ⚡ — Electronics & Gadgets Store

## Overview
VoltGadgets is a full-stack e-commerce web application built with the MERN Stack (MongoDB, Express.js, React.js, and Node.js). Customers can browse electronics and gadgets, manage their cart, place orders, and track deliveries through a polished, custom-designed interface. Admins get a full console to manage the catalog, customers, orders, deliveries, payments, and sales reports.

This project was developed as an academic group project to demonstrate full-stack web development concepts and CRUD operations.

## Design
The UI follows a custom "circuit & voltage" design system — dark, circuit-textured hero/admin sections with a single electric-lime accent, paired with Space Grotesk (display), Manrope (body), and JetBrains Mono (data/specs) typefaces. All product imagery is original, hand-built SVG illustrations (`frontend/public/images/`), so the app looks fully populated and renders correctly with zero external image dependencies.

## Features

### Customer Features
- User Registration and Login (JWT Authentication)
- Browse Available Products by Category (Smartphones, Laptops, Audio, Wearables, Accessories, Gaming, Smart Home, Cameras)
- Search & filter products, with pagination
- Add items to cart, adjust quantities
- Checkout with shipping address + payment method selection (Card / Cash on Delivery / Bank Transfer)
- Manage user profile
- Order tracking with a visual delivery timeline, courier & tracking number

### Admin Features
- Admin Dashboard with key stats, a revenue chart, order-status breakdown, recent orders, and low-stock alerts
- Manage Customers (view, promote/demote, delete)
- Manage Products (Create, Read, Update, Delete, thumbnail previews, search/filter)
- Manage Orders (update order status, search/filter)
- Manage Deliveries (assign courier & tracking number, set ETA, advance delivery status)
- View & Update Payment Information
- Generate Reports (revenue trends, top-selling products, payment method mix, low-stock watchlist, CSV export)

## Technologies Used

### Frontend
- React.js (Vite)
- React Router DOM
- HTML5 / CSS3
- JavaScript (ES6+)
- Axios

### Backend
- Node.js
- Express.js
- JSON Web Tokens (JWT) for Auth
- Bcrypt.js for password hashing

### Database
- MongoDB (Mongoose ODM)

### Tools
- Git
- GitHub
- Visual Studio Code
- Postman

## Project Structure

```
Electronics-Gadgets-Store
│
├── frontend/
│   ├── public/
│   │   └── images/           # Original SVG product art, logo, hero illustration
│   ├── src/
│   │   ├── components/      # Navbar, Footer, ProductCard, Icon, route guards, AdminLayout
│   │   ├── context/         # AuthContext, CartContext
│   │   ├── pages/           # Home, Login, Register, Products, Cart, Checkout, Orders, Profile
│   │   │   └── admin/       # Dashboard, ManageProducts, ManageOrders, ManageDeliveries, ManageUsers, ManagePayments, Reports
│   │   ├── services/        # api.js (Axios instance)
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── backend/
│   ├── controllers/         # authController, productController, cartController, orderController, userController, paymentController, reportController
│   ├── models/               # User, Product, Cart, Order, Payment
│   ├── routes/                # authRoutes, productRoutes, cartRoutes, orderRoutes, userRoutes, paymentRoutes, reportRoutes
│   ├── middleware/           # authMiddleware (protect/admin), errorMiddleware
│   ├── config/db.js
│   ├── seeder.js             # 16 products, admin + 5 demo customers, 13 historical orders/payments
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Prerequisites
Before running the project, install:
- Node.js (v18+)
- MongoDB (local install or MongoDB Atlas)
- Git
- Visual Studio Code

## Installation

### Clone Repository
```
git clone <your-repo-url>
cd Electronics-Gadgets-Store
```

### Install Backend Dependencies
```
cd backend
npm install
```

### Install Frontend Dependencies
```
cd frontend
npm install
```

### Configure Environment Variables
A working `.env` file is **already included** in the `backend` folder, pre-configured for a local MongoDB instance:
```
MONGO_URI=mongodb://127.0.0.1:27017/electronics-store
PORT=5000
JWT_SECRET=mysecretkey123_change_this_in_production
JWT_EXPIRES_IN=7d
```
You can use it as-is for local development, or edit it (e.g. paste in a MongoDB Atlas connection string instead). `.env.example` is provided as a reference template.

### Seed Sample Data (recommended)
This populates a realistic 16-product catalog, the admin account, 5 demo customers, and 13 historical orders/payments — so the storefront and the admin dashboard/reports/deliveries aren't empty on first run:
```
cd backend
node seeder.js
```
To wipe all seeded data later: `node seeder.js -d`

### Run Backend
```
cd backend
npm start
```
The backend will run on `http://localhost:5000`.

### Run Frontend
```
cd frontend
npm run dev
```
The frontend will run on `http://localhost:3000` and proxy API requests to the backend.

## Demo Logins (after seeding)
| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@example.com` | `admin123` |
| Customer | `aisha@example.com` | `customer123` |
| Customer | `daniel@example.com` / `maria@example.com` / `kasun@example.com` / `nimal@example.com` | `customer123` |

After logging in as admin, open the **Admin** pill in the navbar (or go to `/admin`) to reach the console: Dashboard, Products, Orders, Deliveries, Customers, Payments, and Reports.

## API Overview

| Method | Endpoint | Description | Access |
|--------|----------|--------------|--------|
| POST | /api/auth/register | Register new user | Public |
| POST | /api/auth/login | Login user | Public |
| GET/PUT | /api/auth/profile | View/update profile | Private |
| GET | /api/products | List/search products | Public |
| GET | /api/products/:id | Get product details | Public |
| POST/PUT/DELETE | /api/products/:id | Manage products | Admin |
| GET/POST | /api/cart | View/add to cart | Private |
| PUT/DELETE | /api/cart/:productId | Update/remove cart item | Private |
| POST | /api/orders | Place order | Private |
| GET | /api/orders/myorders | View own orders | Private |
| GET | /api/orders | View all orders | Admin |
| GET | /api/orders/deliveries/all | Orders in the delivery pipeline | Admin |
| PUT | /api/orders/:id/status | Update order status | Admin |
| PUT | /api/orders/:id/delivery | Update courier/tracking/ETA | Admin |
| GET | /api/users | List customers | Admin |
| GET/PUT | /api/payments | View/update payments | Admin |
| GET | /api/reports/summary | Revenue, top products, status & payment breakdowns | Admin |

## Learning Outcomes
This project demonstrates:
- MERN Stack Development
- REST API Development
- MongoDB Database Operations & Schema Design
- JWT Authentication and Role-Based Authorization
- CRUD Operations
- Shopping Cart & Order Workflow
- Payment Status Management
- Git and GitHub Version Control
