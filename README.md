# Scribbly – Personal Notes Manager

Scribbly is a full-stack **MERN (MongoDB, Express, React, Node.js)** application that allows users to securely create, view, and manage personal notes.
It focuses on **authentication, data security, and clean full-stack architecture**.


# Features

#Authentication & Security

* User **registration and login**
* **JWT-based authentication**
* Passwords securely **hashed using bcrypt**
* Protected API routes (only logged-in users can access notes)

## Notes Management

* Create personal notes
* View all notes created by the logged-in user
* Delete notes
* Notes are **user-specific** (no data leakage between users)

#Backend

* RESTful APIs built with **Express.js**
* MongoDB database with **Mongoose**
* Modular folder structure (models, routes, controllers, middleware)
* Environment variables handled securely with `.env`

# Frontend

* Built with **React (Vite)**
* Login interface
* Notes dashboard
* Persistent login using browser storage
* Frontend communicates with backend via Axios



# Tech Stack

#Frontend

* React (Vite)
* Axios
* JavaScript

# Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcrypt



# Project Structure


scribbly/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
│
├── .gitignore
└── README.me



# How to Run Locally

# Clone the repository


git clone https://github.com/UrviPalaskar/final-capstone-project.git
cd scribbly


# Backend setup


cd backend
npm install


Create a `.env` file:

env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000


Run backend:

npm run dev

#Frontend setup


cd frontend
npm install
npm run dev


##Open:

http://localhost:5173

## API Endpoints (Overview)

Auth

* `POST /api/users/register` – Register new user
* `POST /api/users/login` – Login user

Notes

* `GET /api/notes` – Get user notes
* `POST /api/notes` – Create a note
* `DELETE /api/notes/:id` – Delete a note

(All notes routes are protected using JWT.)

🎯 Learning Outcomes

This project helped me understand:

* Full-stack MERN workflow
* JWT authentication and route protection
* Secure password handling
* Frontend–backend integration
* Real-world Git and GitHub usage

Author

Palaskar Urvija Sanjay
Integrated M.Tech (AI), VIT Bhopal University
