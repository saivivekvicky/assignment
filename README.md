# 🚀 Revest Solutions - Senior Full Stack Developer Assignment

### 👤 Candidate: K Sai Vivek
### 📍 Role: Senior Full Stack Developer
### 🧩 Stack: **Nest.js (Backend)** | **Next.js + TypeScript (Frontend)** | **Microservices Architecture (REST)**

---

## 📘 Project Overview

This repository demonstrates a **microservice-based architecture** consisting of:

1. **Product Service (Nest.js)** – Handles product management (CRUD)
2. **Order Service (Nest.js)** – Handles order creation & management; communicates with the Product Service via REST
3. **Frontend (Next.js + TypeScript + Material UI)** – A dynamic, responsive form-based client interface

The system showcases **inter-service communication**, **dynamic component rendering**, and **clean modular architecture**.

---

## ⚙️ Tech Stack

| Layer | Framework / Library |
|-------|----------------------|
| Backend | Nest.js (TypeScript) |
| Frontend | Next.js + React Hook Form + Material UI |
| Communication | REST API |
| Language | TypeScript |
| Persistence | In-memory (for demo) |
| Styling | Material UI |
| Tooling | Node.js, npm |

---

## 🚀 Getting Started

### 1️⃣ Clone the repository
```bash
git clone https://github.com/<your-username>/revest-assignment.git
cd revest-assignment
```

---

### 2️⃣ Start Product Service
```bash
cd backend/product-service
npm install
npm run start:dev
# Runs at http://localhost:3001
```

---

### 3️⃣ Start Order Service
```bash
cd backend/order-service
npm install
npm run start:dev
# Runs at http://localhost:3002
```

---

### 4️⃣ Start Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
# Runs at http://localhost:3000
```

---

## 🧠 Functional Requirements Implemented

### ✅ Product Service (Nest.js)
- CRUD APIs: Create, Read, Update, Delete Products
- In-memory data store
- Exposes REST endpoints:
  - `POST /products`
  - `GET /products`
  - `GET /products/:id`
  - `PUT /products/:id`
  - `DELETE /products/:id`

### ✅ Order Service (Nest.js)
- CRUD APIs: Create, Read, Update, Delete Orders
- Validates product existence by calling Product Service
- Updates product stock via REST
- Endpoints:
  - `POST /orders`
  - `GET /orders`
  - `GET /orders/:id`
  - `PUT /orders/:id`
  - `DELETE /orders/:id`

### ✅ Frontend (Next.js)
- Dynamic form renderer based on JSON configuration
- Fields supported:
  - `TEXT`
  - `LIST` (dropdown)
  - `RADIO`
- Uses React Hook Form for validation
- Persists data in `localStorage`
- Responsive UI with Material UI components

---

## 🧪 Example API Usage

### ➕ Create Product
```bash
curl -X POST http://localhost:3001/products \
-H "Content-Type: application/json" \
-d '{"name":"Laptop","price":50000,"stock":5}'
```

### 🛒 Create Order
```bash
curl -X POST http://localhost:3002/orders \
-H "Content-Type: application/json" \
-d '{"productId":1,"quantity":1,"customerName":"K Sai Vivek","email":"vickyvivek76741@gmail.com"}'
```

### 📦 Get Orders
```bash
curl http://localhost:3002/orders
```

---

## 🧑‍💻 Author
**K Sai Vivek**  
📧 vickyvivek76741@gmail.com  
🔗 [LinkedIn](https://www.linkedin.com/in/vicky-vivek-20b6012b4)

---
