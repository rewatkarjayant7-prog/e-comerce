# Mini E-Commerce Application

A scalable, production-ready Mini E-Commerce platform built with the **MERN** stack (MongoDB, Express, React, Node.js) featuring JWT-based authentication, Role-Based Access Control (RBAC), and essential e-commerce functionalities like products management and order placement.

---

## 🏗 Directory Structure

```text
c:\e-comerce\
├── backend/
│   ├── docs/             # Swagger UI YAML definitions
│   ├── src/
│   │   ├── controllers/  # API Controllers (auth, product, order)
│   │   ├── middlewares/  # Express middlewares (auth, validation, errors)
│   │   ├── models/       # Mongoose Schemas
│   │   ├── routes/       # Express Router instances
│   │   ├── utils/        # Winston Logger utilities
│   │   ├── validations/  # Zod validation schemas
│   │   └── app.js        # Express application setup
│   ├── .env              # Environment Variables
│   ├── package.json      # Backend Dependencies
│   └── server.js         # App entry point
├── frontend/
│   ├── src/
│   │   ├── api/          # Axios custom instance
│   │   ├── components/   # Shared React components (Navbar)
│   │   ├── pages/        # React route pages (Login, Admin, etc.)
│   │   ├── App.jsx       # React Router setup
│   │   ├── index.css     # Global styles (Tailwind injections)
│   │   └── main.jsx      # React Render Entry
│   ├── index.html        # Vite HTML template
│   ├── package.json      # Frontend Dependencies
│   ├── tailwind.config.js# Tailwind Configuration
│   └── vite.config.js    # Vite Configuration
└── README.md             # This file
```

---

## 🛠 Tech Stack

**Backend**: Node.js, Express.js, MongoDB + Mongoose, JWT, bcrypt, Zod, Winston, Swagger UI.
**Frontend**: React (Vite), React Router v7, Axios, Tailwind CSS.

---

## 🚀 Setup & Execution Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB running locally on port 27017 (or update the URI in `.env`)

### 1. Start the Backend

1. Navigate to the backend directory:
   ```bash
   cd c:\e-comerce\backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create/verify the `.env` file matches your local environment:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/mini-ecommerce
   JWT_SECRET=supersecretjwtkeythatshouldbechangedinproduction
   JWT_EXPIRES_IN=1d
   NODE_ENV=development
   ```
4. Start the server:
   ```bash
   npm run dev
   ```
   > The backend runs on `http://localhost:5000`. You can test APIs at `http://localhost:5000/api-docs`.

### 2. Start the Frontend

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd c:\e-comerce\frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   > The frontend usually runs on `http://localhost:3000` or `http://localhost:5173`. Look at the console output.

---

## 🔐 Authentication & Roles

- **User**: Can view products and place orders. Can see their own order history.
- **Admin**: Has all User privileges plus access to the **Admin Dashboard** where they can create, update, and delete products.

*Tip: When registering an account through the UI, you can manually set the role to `ADMIN` for testing purposes.*

---

## 📈 Scalability & Deployment Notes

1. **Security Enhancements**: 
   - Apply `helmet` and `express-rate-limit` middlewares in `app.js` to protect against common web vulnerabilities and DDoS attacks.
   - Use stronger secrets and manage them securely (e.g., AWS Secrets Manager).

2. **Database Caching**: 
   - Integrate **Redis** to cache responses for `GET /api/v1/products` to lighten database load during high traffic.

3. **Containerization (Docker)**:
   - Create a `Dockerfile` for the backend and a multi-stage `Dockerfile` (using Nginx) for the frontend.
   - Orchestrate with `docker-compose.yml` to spin up the API, Frontend, MongoDB, and Redis simultaneously.

4. **Production Readiness**:
   - Change `NODE_ENV` to `production` to hide stack traces and enable production optimizations.
   - Deploy backend using Process Managers like PM2 or orchestrators like Kubernetes.
   - Deploy the frontend via static hosting (Vercel, Netlify, or AWS S3+CloudFront).
