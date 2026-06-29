# 🐾 Petcare — Clinic Manager

A full-stack pet clinic management system built with Spring Boot (backend) and React (frontend).

## 📁 Project Structure

petcare/
├── petcare-backend/   (main branch)   → Spring Boot REST API
└── petcare-frontend/  (frontend branch) → React + Vite SPA

## 🚀 Features

- 🔐 JWT-based authentication
- 👤 Role-based access control (Admin, Vet, Owner)
- 🐶 Pet management (add, view, update pets)
- 📅 Appointment booking and management
- 🩺 Medical records per pet
- 🧑‍⚕️ Admin dashboard to manage vets and appointments

## 🛠️ Tech Stack

Backend:
- Java 21
- Spring Boot 3
- Spring Security + JWT
- Spring Data JPA + Hibernate
- MySQL
- Lombok
- Maven

Frontend:
- React 18
- Vite
- React Router DOM
- Axios
- Tailwind CSS

## ⚙️ Getting Started

Prerequisites:
- Java 21+
- Node.js 18+
- MySQL 8+
- Maven

Backend Setup:
1. git clone https://github.com/shashidharabj299/petcare.git
2. Configure database in src/main/resources/application.properties
3. Run: ./mvnw spring-boot:run
4. API runs at http://localhost:8080

Default admin account:
- Email: admin@petcare.com
- Password: admin123

Frontend Setup:
1. git checkout frontend
2. npm install
3. npm run dev
4. Open http://localhost:5173

## 🔑 Roles & Access

ADMIN - Manage vets, view all appointments
VET   - View assigned appointments, add medical records
OWNER - Manage pets, book appointments, view medical records

## 📬 API Endpoints

POST   /api/auth/register   - Register a new owner
POST   /api/auth/login      - Login and get JWT token
GET    /api/auth/me         - Get current logged-in user
GET    /api/pets            - Get owner's pets
POST   /api/pets            - Add a new pet
GET    /api/appointments    - Get appointments
POST   /api/appointments    - Book an appointment
GET    /api/admin/vets      - Get all vets (Admin only)
POST   /api/admin/vets      - Add a new vet (Admin only)
