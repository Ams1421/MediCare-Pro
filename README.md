# 🏥 MediCare Pro

> A Full-Stack Hospital Management System built with **ASP.NET Core (.NET 10), React.js, SQL Server, Entity Framework Core, JWT Authentication, and Clean Architecture**.

![.NET](https://img.shields.io/badge/.NET-10.0-blueviolet)
![React](https://img.shields.io/badge/React-19-61DAFB)
![Vite](https://img.shields.io/badge/Vite-Latest-646CFF)
![SQL Server](https://img.shields.io/badge/SQL%20Server-Database-red)
![License](https://img.shields.io/badge/License-MIT-green)

---

# 📖 Project Overview

**MediCare Pro** is a modern Full-Stack Hospital Management System developed to simplify hospital administration through a secure, scalable, and responsive web application.

The application enables administrators to efficiently manage hospital departments, doctors, patients, appointments, medicines, medical records, billing, and document records from a centralized dashboard.

The backend follows **Clean Architecture** principles using **ASP.NET Core (.NET 10)**, while the frontend is built with **React.js** and **Vite**, featuring reusable components and a responsive user interface.

---

# ✨ Features

## 🔐 Authentication

- JWT Authentication
- Secure Login
- Logout
- Protected Routes

---

## 📊 Dashboard

- Hospital Statistics
- Quick Overview
- Responsive Dashboard

---

## 🏢 Department Management

- Add Department
- Update Department
- Delete Department
- Search Departments

---

## 👨‍⚕️ Doctor Management

- Add Doctor
- Update Doctor
- Delete Doctor
- Department Assignment
- Search Doctors

---

## 🧑‍🤝‍🧑 Patient Management

- Patient Registration
- Update Patient
- Delete Patient
- Search Patients

---

## 📅 Appointment Management

- Schedule Appointment
- Update Appointment
- Cancel Appointment
- Appointment Status

---

## 💊 Medicine Management

- Medicine Inventory
- Stock Management
- Expiry Information
- CRUD Operations

---

## 🩺 Medical Records

- Diagnosis
- Treatment
- Prescription
- Clinical Notes
- Patient History

---

## 💳 Billing Management

- Generate Bills
- Payment Status
- Payment Method
- Billing Records

---

## 📁 Document Management

- Upload Metadata
- Document Records
- Search Documents
- CRUD Operations

---

# 🚀 Technology Stack

## Backend

- ASP.NET Core Web API (.NET 10)
- C#
- Entity Framework Core
- SQL Server
- LINQ
- AutoMapper
- JWT Authentication
- Swagger/OpenAPI
- Dependency Injection
- Clean Architecture
- Repository Pattern
- Service Layer

---

## Frontend

- React.js
- Vite
- JavaScript (ES6+)
- React Router DOM
- React Hook Form
- Axios
- Tailwind CSS
- React Toastify

---

## Database

- SQL Server

---

## Development Tools

- Visual Studio 2022
- Visual Studio Code
- SQL Server Management Studio
- Git
- GitHub
- Postman

---

# 🏗️ Architecture

```
React Frontend
       │
       ▼
ASP.NET Core Web API
       │
       ▼
Controllers
       │
       ▼
Application Services
       │
       ▼
Repository Layer
       │
       ▼
Entity Framework Core
       │
       ▼
SQL Server
```

---

# 📂 Project Structure

```
MediCare-Pro
│
├── Backend
│   ├── MediCare.API
│   ├── MediCare.Application
│   ├── MediCare.Domain
│   ├── MediCare.Infrastructure
│   ├── MediCare.Persistence
│   ├── MediCare.Shared
│   └── MediCare.slnx
│
├── Frontend
│   ├── public
│   ├── src
│   ├── package.json
│   └── vite.config.js
│
├── Database
│   ├── MediCare.sql
│   ├── SampleData.sql
│   └── ER-Diagram.png
│
├── Docs
│
├── Screenshots
│
└── README.md
```

---

# 📸 Screenshots

> Screenshots will be added after deployment.

- Login
- Dashboard
- Departments
- Doctors
- Patients
- Appointments
- Medicines
- Medical Records
- Billing
- Documents
- Swagger API

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/Ams1421/MediCare-Pro.git
```

---

## Backend

```bash
cd Backend
```

Restore packages

```bash
dotnet restore
```

Apply migrations

```bash
dotnet ef database update
```

Run API

```bash
dotnet run
```

---

## Frontend

```bash
cd Frontend
```

Install dependencies

```bash
npm install
```

Start application

```bash
npm run dev
```

---

# 📡 API Documentation

After running the backend, Swagger is available at:

```
https://localhost:xxxx/swagger
```

---

# 📦 Modules

- Authentication
- Dashboard
- Departments
- Doctors
- Patients
- Appointments
- Medicines
- Medical Records
- Billing
- Documents

---

# 💡 Skills Demonstrated

- Full-Stack Development
- ASP.NET Core Web API
- React.js
- SQL Server
- Entity Framework Core
- RESTful API Development
- JWT Authentication
- Clean Architecture
- Repository Pattern
- Service Layer
- AutoMapper
- CRUD Operations
- Responsive Web Design
- API Integration
- Git Version Control

---

# 🚀 Future Enhancements

- Role-Based Access Control (RBAC)
- Email Notifications
- SMS Notifications
- PDF Invoice Generation
- Dashboard Analytics
- Docker Support
- CI/CD Pipeline
- Unit Testing
- Integration Testing
- Cloud Deployment

---

# 👨‍💻 Author

**Ram Das Ch**

**B.Tech – Computer Science & Engineering (Data Science)**

Full-Stack Developer

GitHub: https://github.com/Ams1421

LinkedIn: *(Add your LinkedIn profile here)*

---

# 📄 License

This project is licensed under the **MIT License**.

---

## ⭐ If you found this project helpful, consider giving it a Star on GitHub!
