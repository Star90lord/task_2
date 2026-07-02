# Task 2 - React & Express Full Stack Integration

A full-stack web application demonstrating the integration of a **React (Vite)** frontend with an **Express.js** backend. This project establishes seamless communication between the client and server using **Axios**, while resolving **Cross-Origin Resource Sharing (CORS)** issues to enable secure API requests.

---

##  Project Overview

This project showcases how to connect a React frontend with an Express backend by configuring API communication, enabling CORS, and organizing the application into separate frontend and backend modules.

The backend exposes REST API endpoints, while the frontend consumes these endpoints using a centralized Axios instance.

---

##  Features

-  Responsive React frontend built with Vite
-  Express.js backend server
-  API integration using Axios
-  Proper CORS configuration for secure communication
-  Organized frontend and backend structure
-  Real-time data fetching from backend APIs
-  Reusable React components
-  Fast development environment using Vite

---

##  Tech Stack

| Component | Technology |
|-----------|------------|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| API Client | Axios |
| Communication | HTTP, CORS |
| Package Manager | npm |

---

#  Project Structure

```text
task_2/
│
├── backend/
│   ├── src/
│   │   └── server.js
│   ├── package.json
│   └── node_modules/
│
├──--├── src/
│   │   ├── api/
│   │   │   └── axios.js
│   │   ├── components/
│   │   │   └── Navbar.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── ...
│   ├── package.json
│   └── node_modules/
│
├── README.md
└── Task_2_Report.pdf
```

---

#  Prerequisites

Before running the project, make sure you have installed:

- Node.js (v16 or later recommended)
- npm

Verify installation:

```bash
node -v
npm -v
```

---

#  Installation

## 1. Clone the repository

```bash
git clone <your-github-repository-url>
```

Navigate into the project folder:

```bash
cd task_2
```

---

## 2. Install Backend Dependencies

```bash
cd backend

npm install

# Install CORS if not already installed
npm install cors
```

---

## 3. Install Frontend Dependencies

Open another terminal:

```bash
npm install
```

---

#  Configuration

## Backend Configuration

Open:

```
backend/src/server.js
```

Import and enable CORS.

```javascript
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Routes

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
```

---

## Frontend Configuration

Open:

```
react_2/src/api/axios.js
```

Create a centralized Axios instance.

```javascript
import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api",
});

export default API;
```

---

#  Running the Project

Run both servers in separate terminals.

---

## Terminal 1 – Backend

```bash
cd backend

npm start
```

Expected output:

```
Server running on port 5000
```

Backend URL:

```
http://localhost:5000
```

---

## Terminal 2 – React Frontend

```bash
npm run dev
```

Expected output:

```
VITE ready

Local:
http://localhost:5173/
```

Frontend URL:

```
http://localhost:5173
```

---

#  API Communication

The frontend communicates with the backend using Axios.

Example:

```javascript
import API from "./api/axios";

const fetchData = async () => {
    const response = await API.get("/example");
    console.log(response.data);
};
```

---

#  CORS Configuration

To allow the React application running on **localhost:5173** to communicate with the Express backend, CORS middleware is enabled.

Example:

```javascript
const cors = require("cors");

app.use(cors({
    origin: "http://localhost:5173"
}));
```

This prevents browser errors such as:

```
Access to XMLHttpRequest has been blocked by CORS policy.
```

---

#  Expected Output

After both servers are running:

- React application loads successfully.
- Navbar is displayed.
- React connects to Express backend.
- API requests succeed.
- Data from backend is displayed on the frontend.
- No CORS errors appear in the browser console.

---

#  Troubleshooting

## CORS Error

If you encounter:

```
Access to XMLHttpRequest blocked by CORS policy
```

Check the following:

- CORS package is installed

```bash
npm install cors
```

- Middleware is enabled before routes

```javascript
app.use(cors());
```

- Backend server is running

- Frontend is running on port **5173**

---

## Backend Not Running

Make sure:

```bash
cd backend

npm start
```

---

## Frontend Not Running

Make sure:

```bash
npm run dev
```

---

## Port Already in Use

If port **5000** is occupied:

Change

```javascript
app.listen(5001);
```

Then update Axios:

```javascript
baseURL: "http://localhost:5001/api"
```

---

#  Documentation

This submission includes:

-  React frontend built with Vite
-  Express backend server
-  Axios API integration
-  CORS configuration
-  Task_2_Report.pdf containing implementation details and screenshots

---

#  Learning Outcomes

Through this task, the following concepts were implemented:

- React project structure
- Component-based UI development
- Express server setup
- Axios API integration
- REST API communication
- CORS configuration
- Running frontend and backend simultaneously
- Client-server architecture

---

#  Author

**Md Altamash Malik**

Task 2 Submission – React & Express Full Stack Integration

---

##  Acknowledgement

This project was developed as part of an internship assignment to demonstrate full-stack web development concepts using **React**, **Express.js**, **Axios**, and **CORS**.