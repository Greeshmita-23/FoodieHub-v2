# 🍔 FoodieHub

> 🚀 A Modern Full Stack MERN Food Ordering & Restaurant Management Application

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Green?logo=node.js)
![Express](https://img.shields.io/badge/Express.js-black?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green?logo=mongodb)
![JWT](https://img.shields.io/badge/Auth-JWT-orange)
![License](https://img.shields.io/badge/License-MIT-blue)

---

# 📖 About

**FoodieHub** is a full-stack MERN food ordering platform that enables users to browse restaurants, search food, manage favorites, add items to the cart, apply coupons, place orders, and view their order history.

The project follows a modern MERN architecture with secure authentication, REST APIs, MongoDB Atlas, and a responsive React frontend.

---

# ✨ Features

## 👤 User Authentication

- 🔐 User Registration
- 🔑 Secure Login
- 🛡 JWT Authentication
- 🚪 Logout
- 🔒 Protected Routes

---

## 🍽 Restaurant Management

- 🍕 Browse Restaurants
- 🔍 Search Restaurants
- 📄 Restaurant Details
- ➕ Add Restaurant
- ✏ Edit Restaurant
- 🗑 Delete Restaurant

---

## 🛒 Shopping Experience

- ❤️ Favorites
- 🛍 Add to Cart
- ➕ Increase Quantity
- ➖ Decrease Quantity
- ❌ Remove Items
- 💳 Checkout

---

## 🎁 Coupon System

- 🎫 Apply Coupon Codes
- 💰 Automatic Discount Calculation
- ✅ Instant Validation

---

## 📦 Orders

- 📋 Place Orders
- 📜 Order History
- 📍 Delivery Details
- 💵 Cash on Delivery

---

## ⭐ Reviews

- ✍ Add Reviews
- 🌟 View Customer Ratings

---

## 📱 Responsive Design

- 💻 Desktop
- 📱 Tablet
- 📲 Mobile

---

# 🛠 Tech Stack

## 🎨 Frontend

- ⚛ React.js
- 🛣 React Router DOM
- 🌐 Axios
- 🎯 Context API
- 🎨 CSS3

---

## ⚙ Backend

- 🟢 Node.js
- 🚀 Express.js

---

## 🗄 Database

- 🍃 MongoDB Atlas
- 🧩 Mongoose

---

## 🔐 Authentication

- JWT
- bcrypt.js

---

# 📸 Screenshots

## 🏠 Home

![Home](screenshots/home.png)

---

## 🔐 Login

![Login](screenshots/login.png)

---

## 📝 Register

![Register](screenshots/register.png)

---

## 🍽 Restaurant Details

![Restaurant Details](screenshots/restaurant-details.png)

---

## ❤️ Favorites

![Favorites](screenshots/favorites.png)

---

## 🛒 Cart

![Cart](screenshots/cart.png)

---

## 💳 Checkout

![Checkout](screenshots/checkout.png)

---

## 📦 Orders

![Orders](screenshots/orders.png)

---


# 📂 Folder Structure

```text
FoodieHub-v2
│
├── backend
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── server.js
│   ├── seed.js
│   └── package.json
│
├── frontend
│   ├── public
│   ├── src
│   ├── package.json
│   └── vite.config.js
│
├── screenshots
│
├── README.md
│
└── .gitignore
```

---

# ⚙ Installation

## 📥 Clone Repository

```bash
git clone https://github.com/Greeshmita-23/FoodieHub-v2.git
```

---

## 📦 Backend Setup

```bash
cd backend
npm install
npm start
```

---

## 💻 Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

# 🔑 Environment Variables

Create a **.env** file inside the backend folder.

```env
PORT=5001

MONGO_URI=YOUR_MONGODB_URI

JWT_SECRET=YOUR_SECRET_KEY
```

---

# 🚀 API Endpoints

## 🔐 Authentication

- POST `/api/auth/register`
- POST `/api/auth/login`

---

## 🍽 Restaurants

- GET `/api/restaurants`
- GET `/api/restaurants/:id`
- POST `/api/restaurants`
- PUT `/api/restaurants/:id`
- DELETE `/api/restaurants/:id`

---

## 📦 Orders

- GET `/api/orders`
- POST `/api/orders`

---

## ⭐ Reviews

- GET `/api/reviews/:restaurantId`
- POST `/api/reviews`

---

## 🎁 Coupons

- POST `/api/coupons/apply`

---

---

---

## 🏗️ Interactive Project Architecture

Explore the interactive architecture diagram of FoodieHub-v2, generated using GitDiagram.

🔗 [View Interactive Architecture](https://gitdiagram.com/greeshmita-23/foodiehub-v2)

The diagram provides a visual overview of the application's structure, frontend and backend components, application flow, and component relationships.


# 🌟 Future Enhancements

- 💳 Online Payment Gateway
- 📍 Live Order Tracking
- 📧 Email Notifications
- 🤖 AI Food Recommendations
- 📈 Restaurant Analytics Dashboard
- 🔔 Push Notifications
- 🌙 Dark Mode
- 📱 Progressive Web App (PWA)

---

# 👩‍💻 Developed By

## **Greeshmita Bhogadi**

🎓 B.Tech – Computer Science & Engineering

💼 Full Stack MERN Developer



