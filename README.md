# 🏠 Innsight Platform

**Innsight** is a full-stack property listing and management platform built with
⚙️ **Spring Boot (Java)** for the backend and ⚛️ **React (Vite)** for the frontend.

It enables users to **list, browse, favorite, and manage properties** with **secure role-based access control**.

---

## 📖 Project Overview

**Innsight** is a platform for creating, listing, and managing property advertisements, favorites, and offers.

The project is split into **two independent modules**:

### 🔙 Backend — `innsight-backend`

* Spring Boot REST API
* Handles authentication, authorization, and business logic
* Manages users, properties, favorites, offers, and admin operations

### 🔜 Frontend — `innsight-frontend`

* React application powered by Vite
* Consumes backend APIs
* Provides a clean and responsive user interface

---

## ✨ Key Features

🔐 **Authentication & Authorization**

* JWT-based login and registration
* Secure role-based access

🏘️ **Property Management**

* Owners can create, update, and delete properties
* Public users can browse listings

⭐ **Favorites**

* Customers can add or remove favorite properties
* Personalized favorite list

🧑‍💼 **Admin Controls**

* View and delete any property
* Platform-level moderation

⚡ **Modern Frontend**

* React + Vite for fast development
* Axios-based API integration

---

## 🛠️ Technologies Used

### 🔙 Backend

* Java 17+
* Spring Boot
* Spring Security (JWT)
* Spring Data JPA

### 🔜 Frontend

* React
* Vite
* React Router
* Axios

### 📦 Other

* Maven
* MIT License

---

## 🚀 Quick Start (Development)

### ✅ Prerequisites

Make sure you have:

* ☕ Java 17+
* 📦 Maven (or `mvnw`)
* 🟢 Node.js 18+
* 🗄️ Database (MySQL)

---

### 🔙 Backend Setup (Spring Boot)

```bash
cd innsight-backend
```

Run the application:

```bash
./mvnw spring-boot:run
# or
mvn spring-boot:run
```

📍 Default backend URL:
`http://localhost:8080`

---

### 🔜 Frontend Setup (React / Vite)

```bash
cd innsight-frontend
npm install
npm run dev
```

📍 Default frontend URL:
`http://localhost:5173`

---

### 🔄 Running Both Together

1. Start the **backend first**
2. Start the **frontend**
3. Configure API base URL or Vite proxy
4. Ensure **CORS** is enabled on backend

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch

   ```bash
   git checkout -b feature/your-feature
   ```
3. Commit and push changes
4. Open a Pull Request

---

## 📄 License

📝 This project is licensed under the **MIT License**.
See the `LICENSE` file for details.

---

## 📬 Contact

**Maintainer:** Sid445
📌 Use **GitHub Issues & Pull Requests** for bugs and features.

---

