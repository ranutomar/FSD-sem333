# FSD Workshop-I (25VA351) — Experiments & MERN Assignments

- **Name:** Ranu Tomar
- **Class / Section:** CSE 24
- **Roll No.:** 2500320100895
- **Assignment 5 (MERN project):** https://github.com/ranutomar/movie-watchlist

---

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/) (local MongoDB Community Server or MongoDB Atlas)
- [Docker](https://www.docker.com/) (only needed for Experiment 11)

---

## Environment Setup (`.env`)

Projects that connect to MongoDB (`exp07`, `exp08`, `exp09`, `exp11`, `assignment1`, `assignment2`) read `MONGODB_URI` from a `.env` file in the repository root.

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Edit `.env` and set your MongoDB connection string:
   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/studentDB
   ```

---

## Experiments (`experiments/`)

- **Experiment 1 (`experiments/exp01`)** — Custom `EventEmitter`, DOM-like events, and Event Loop:
  ```bash
  cd experiments/exp01
  node 1-custom-emitter.js
  node 2-dom-events.js
  node 3-event-loop.js
  ```

- **Experiment 2 (`experiments/exp02`)** — File CRUD operations using `fs`:
  ```bash
  cd experiments/exp02
  node index.js
  ```

- **Experiment 3 (`experiments/exp03`)** — Basic HTTP server (`http.createServer`):
  ```bash
  cd experiments/exp03
  node server.js
  # Open http://localhost:3000
  ```

- **Experiment 4 (`experiments/exp04`)** — Basic GraphQL API (`express-graphql`):
  ```bash
  cd experiments/exp04
  npm install
  node server.js
  # Open http://localhost:4000/graphql
  ```

- **Experiment 5 (`experiments/exp05`)** — `GET`, `POST`, `PUT`, `DELETE` routes in Node.js:
  ```bash
  cd experiments/exp05
  node server.js
  # Test http://localhost:3005/items
  ```

- **Experiment 6 (`experiments/exp06`)** — Express.js server serving HTML files via `fs`:
  ```bash
  cd experiments/exp06
  npm install
  node server.js
  # Open http://localhost:3006/, /about, /contact
  ```

- **Experiment 7 (`experiments/exp07`)** — Connect to MongoDB & create `studentDB.students`:
  ```bash
  cd experiments/exp07
  npm install
  node index.js
  ```

- **Experiment 8 (`experiments/exp08`)** — MongoDB CRUD (`insertMany`, `find`, `$set`, `deleteOne`):
  ```bash
  cd experiments/exp08
  npm install
  node index.js
  ```

- **Experiment 9 (`experiments/exp09`)** — REST API with Express & MongoDB:
  ```bash
  cd experiments/exp09
  npm install
  node server.js
  # Endpoints on http://localhost:5000/students
  ```

- **Experiment 10** — GitHub repository setup & push (`README.md`, `.gitignore`, clean folder structure).

- **Experiment 11 (`experiments/exp11`)** — Dockerized Node.js + MongoDB app:
  ```bash
  cd experiments/exp11
  docker build -t fsd-node-app .
  docker compose up --build
  ```

---

## Assignments (`assignments/`)

- **Assignment 1 (`assignments/assignment1`)** — Student Registration Form (Express + Mongoose):
  ```bash
  cd assignments/assignment1
  npm install
  node server.js
  # Open http://localhost:5000
  ```

- **Assignment 2 (`assignments/assignment2`)** — RESTful CRUD API (Express + Mongoose):
  ```bash
  cd assignments/assignment2
  npm install
  node server.js
  # Test POST/GET/PUT/DELETE on http://localhost:5000/students
  ```

- **Assignment 3 (`assignments/assignment3`)** — GraphQL API with `addStudent` Mutation:
  ```bash
  cd assignments/assignment3
  npm install
  node server.js
  # Open http://localhost:4000/graphql
  ```

- **Assignment 4 (`assignments/assignment4`)** — FSD Notes Portal (React + Express + PDF downloads):
  ```bash
  # Terminal 1 (Backend)
  cd assignments/assignment4
  npm install
  node server.js

  # Terminal 2 (React Frontend)
  cd assignments/assignment4/client
  npm install
  npm run dev
  ```
