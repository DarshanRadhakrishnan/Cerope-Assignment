# Cerope Assignment – Full Stack MERN Application

This repository contains a full-stack MERN application developed as part of an internship assignment. It includes both a frontend (React + Vite + Tailwind CSS) and backend (Node.js + Express + MongoDB) implementation.

---

## Overview

The project consists of two major parts:

### 1. Frontend  
Built with React (Vite), Tailwind CSS, React Router DOM, Axios, and Context API for authentication.

### 2. Backend  
Built with Node.js, Express.js, MongoDB, Mongoose, JWT, and bcrypt for secure authentication.

Both parts work together to provide user registration, login, profile setup, protected pages, and token-based authentication.

---

## Features

### Frontend
- User Registration & Login
- JWT-based authentication using Context API
- Protected routes
- First-time user setup page
- My Profile page
- LoadingSpinner component
- Axios instance with auth token handling
- Tailwind CSS modern UI

### Backend
- Secure authentication using JWT
- Password hashing using bcrypt
- User model & setup model with Mongoose
- Middleware for verifying tokens
- REST API with proper validation
- MongoDB Database Integration

---

## Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- React Router DOM
- Axios
- Context API

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

  Cerope-Assignment/
│
├── backend/
│ ├── controllers/
│ ├── middleware/
│ ├── models/
│ ├── routes/
│ ├── config/
│ └── server.js
│
└── frontend/
├── src/
│ ├── components/
│ ├── pages/
│ ├── context/
│ ├── utils/
│ ├── App.jsx
│ └── main.jsx
├── index.html
└── tailwind.config.cjs


---

## Running the Project

### 1. Clone the Repository


git clone https://github.com/DarshanRadhakrishnan/Cerope-Assignment.git


---

## Backend Setup


cd backend
npm install
npm start


Backend runs on:


http://localhost:5000


---

## Frontend Setup


cd frontend
npm install
npm run dev


Frontend runs on:


http://localhost:5173


---

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login user |
| GET  | /api/auth/me | Get authenticated user details |

### Setup
| Method | Endpoint | Description |
|--------|----------|-------------|
| PUT | /api/setup | Save user setup details |

---

## Authentication Flow

1. User registers or logs in.
2. Backend returns a JWT token.
3. Frontend stores it in localStorage.
4. AuthContext loads token and user.
5. ProtectedRoute checks authentication before rendering pages.
6. Users access restricted pages like "Setup" or "My Profile".

---

## Key Frontend Components

### AuthContext.jsx
- Manages login, logout, token, and user state.
- Fetches user details automatically.

### ProtectedRoute.jsx
- Wraps protected pages
- Redirects to login if no token is found.

### api.jsx (Axios Utility)
- Automatically attaches token to all API calls.

---

## Outcome

This project demonstrates:
- MERN stack development capability  
- Secure authentication implementation  
- Frontend-Backend integration  
- Clean project architecture  
- Practical API handling skills  

---


---

## Project Structure

