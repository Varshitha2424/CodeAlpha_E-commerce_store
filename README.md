# 🛒 ShopApp — Full Stack E-Commerce Website

A complete, production-ready e-commerce web application built with the MERN-adjacent stack:
**React + Node.js + Express + MySQL**.

![Tech Stack](https://img.shields.io/badge/Frontend-React%2018-blue)
![Tech Stack](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-green)
![Tech Stack](https://img.shields.io/badge/Database-MySQL-orange)
![Tech Stack](https://img.shields.io/badge/Auth-JWT%20%2B%20bcrypt-purple)

---

## 🚀 Features

- 🔐 **User Authentication** — Register, Login with JWT + bcrypt password hashing
- 🛍️ **Product Listing** — Browse all products with search and category filters
- 📦 **Product Detail** — Full product info with Add to Cart
- 🛒 **Shopping Cart** — Add, remove, update quantity (synced with backend)
- 💳 **Checkout** — Address form + order placement with MySQL transaction
- ✅ **Order Success** — Confirmation page after successful order
- 📱 **Responsive Design** — Works on mobile, tablet, and desktop

---

## 🧰 Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18, Vite, React Router v6     |
| State      | Context API (Auth + Cart)           |
| HTTP       | Axios with JWT interceptor          |
| Styling    | Plain CSS with CSS Modules          |
| Backend    | Node.js, Express.js                 |
| Auth       | JSON Web Tokens + bcryptjs          |
| Database   | MySQL, mysql2 driver                |
| Dev Tools  | nodemon, concurrently               |

---

## 📁 Project Structure

\`\`\`
ecommerce-app/
├── client/          # React frontend (Vite)
│   └── src/
│       ├── components/   # Navbar, Footer, ProductCard, CartItem
│       ├── pages/        # Home, Products, Cart, Checkout, Auth
│       ├── context/      # AuthContext, CartContext
│       └── services/     # api.js (Axios instance)
├── server/          # Node.js + Express backend
│   ├── config/      # MySQL connection
│   ├── controllers/ # Business logic
│   ├── middleware/  # JWT auth middleware
│   ├── routes/      # API routes
│   └── models/      # db.sql schema
└── README.md
\`\`\`

---

## ⚡ Getting Started

### Prerequisites
- Node.js v18+
- MySQL 8+

### 1. Clone the repo
\`\`\`bash
git clone https://github.com/yourusername/ecommerce-app.git
cd ecommerce-app
\`\`\`

### 2. Setup the Database
\`\`\`bash
mysql -u root -p
# In MySQL shell:
CREATE DATABASE ecommerce_db;
USE ecommerce_db;
SOURCE server/models/db.sql;
\`\`\`

### 3. Setup Backend
\`\`\`bash
cd server
npm install
# Create .env from .env.example and fill in your MySQL credentials
cp .env.example .env
npm run dev
\`\`\`

### 4. Setup Frontend
\`\`\`bash
cd client
npm install
npm run dev
\`\`\`

### 5. Open in browser
\`\`\`
Frontend: http://localhost:5173
Backend:  http://localhost:5000
\`\`\`

---

## 🔌 API Endpoints

| Method | Endpoint              | Auth | Description          |
|--------|-----------------------|------|----------------------|
| POST   | /api/auth/register    | No   | Register user        |
| POST   | /api/auth/login       | No   | Login + get JWT      |
| GET    | /api/products         | No   | Get all products     |
| GET    | /api/products/:id     | No   | Get single product   |
| GET    | /api/cart             | Yes  | Get user's cart      |
| POST   | /api/cart             | Yes  | Add to cart          |
| PUT    | /api/cart/:id         | Yes  | Update cart qty      |
| DELETE | /api/cart/:id         | Yes  | Remove cart item     |
| POST   | /api/orders           | Yes  | Place order          |
| GET    | /api/orders           | Yes  | Get user's orders    |

---

## 🌐 Deployment

- **Frontend** → [Vercel](https://vercel.com)
- **Backend**  → [Render](https://render.com)
- **Database** → [Railway](https://railway.app)

---

## 👨‍💻 Author

Built as a full-stack portfolio project demonstrating REST API design,
JWT authentication, relational database design, and React state management.

---

## 📄 License

MIT