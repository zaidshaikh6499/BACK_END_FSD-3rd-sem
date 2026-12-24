# Backend FSD Lab Experiments

Collection of 10 backend development experiments using **Node.js**, **Express.js**, **GraphQL**, and **MongoDB**.

**Author:** Mohd Zaid

## Tech Stack
- Node.js & Express.js
- GraphQL (GraphiQL)
- MongoDB (Local / MongoDB Compass & `mongosh`)
- Git & GitHub

## Folder Structure
```text
backend FSD/
├── experiments/
│   ├── exp1.cjs – exp3.cjs
│   ├── exp4.cjs          # GraphQL API (Port 3004)
│   ├── exp5.cjs          # Node.js HTTP CRUD Routes (Port 3005)
│   ├── exp6.cjs          # Express + fs HTML Pages (Port 3006)
│   ├── exp6-pages/       # home.html, about.html, contact.html
│   ├── exp7.js           # MongoDB setup script (mongosh)
│   ├── exp8.js           # MongoDB CRUD script (mongosh)
│   ├── exp9.cjs          # Express + MongoDB REST API (Port 3007)
│   └── outputs/          # Verification screenshots
├── .gitignore
├── package.json
└── README.md
```

## Experiments Overview
| Exp | File | Description |
|-----|------|-------------|
| 1 | `experiments/exp1.cjs` | Backend Experiment 1 |
| 2 | `experiments/exp2.cjs` | Backend Experiment 2 |
| 3 | `experiments/exp3.cjs` | Backend Experiment 3 |
| 4 | `experiments/exp4.cjs` | GraphQL server with GraphiQL (`http://localhost:3004/graphql`) |
| 5 | `experiments/exp5.cjs` | Built-in `http` module CRUD routes (`http://localhost:3005/items`) |
| 6 | `experiments/exp6.cjs` | Serving HTML pages via Express & `fs` (`http://localhost:3006`) |
| 7 | `experiments/exp7.js` | MongoDB `studentDB` database & `students` collection setup (`mongosh`) |
| 8 | `experiments/exp8.js` | MongoDB CRUD operations on `studentDB.students` (`mongosh`) |
| 9 | `experiments/exp9.cjs` | Express + MongoDB REST API (`http://localhost:3007/students`) |
| 10 | `.gitignore`, `README.md` | Project cleanup, documentation & GitHub push |

## How to Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run any Node/Express experiment (example: Exp 9 with local MongoDB running on `mongodb://127.0.0.1:27017`):
   ```bash
   node experiments/exp9.cjs
   ```
3. Run Exp 7 & Exp 8 in `mongosh` (MongoDB Shell / Compass Shell):
   - Open `studentDB` and execute the queries in `experiments/exp7.js` and `experiments/exp8.js`.

## Exp 9 API Endpoints (`http://localhost:3007`)
- `GET /students` — Get all students
- `GET /students/:id` — Get a student by ID
- `POST /students` — Create a new student
- `PUT /students/:id` — Update a student by ID
- `DELETE /students/:id` — Delete a student by ID