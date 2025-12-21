echo "# GlowNest Ecommerce Platform

## 🛍️ Overview
A full-stack ecommerce platform built with MERN stack.

## ✨ Features
- User authentication (login/register)
- Product browsing with search & filters
- Shopping cart & checkout
- Order management
- Admin dashboard
- Responsive design

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- MongoDB
- Git

### Installation
1. Clone the repo:

```bash
git clone https://github.com/Yuvarajm-19/glow-nest-ecommerce.git
cd glow-nest-ecommerce
```

2. Install dependencies:
```bash
npm install
cd ecommerce-backend && npm install
cd ../ecommerce-frontend && npm install
```

3. Set up environment:
-`ecommerce-backend/.env.example` to `ecommerce-backend/.env`
-`ecommerce-frontend/.env.example` to `ecommerce-frontend/.env`

4. Run the app:
```bash
# From root folder
npm run dev
```

## 📁 Project Structure
ecommerce/

    ecommerce-backend/ # Node.js + Express API
    ecommerce-frontend/ # React + Vite app
    package.json # Root config
    README.md # This file`

## 🔧 Tech Stack
- **Frontend:** React, Vite, Material-UI, React Router
- **Backend:** Node.js, Express, MongoDB, Mongoose
- **Auth:** JWT, bcrypt

## 📞 API Endpoints
- \`POST /api/auth/register\` - Register user
- \`POST /api/auth/login\` - Login user
- \`GET /api/products\` - Get all products
- \`POST /api/orders\` - Create order

