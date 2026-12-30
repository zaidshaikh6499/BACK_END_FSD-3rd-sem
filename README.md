# Backend FSD & MERN Stack Submissions (3rd Semester)

**Author:** Mohd Zaid (Roll No: 2500320100729)  
**Course:** B.Tech CSE (3rd Semester), ABES Engineering College (AKTU)

This repository contains my 3rd-semester Backend FSD lab experiments, Assignments 1–4, and the final MERN Stack project (**CareerConnect**).

---

## Tech Stack
* **Frontend:** React.js, HTML5, CSS3
* **Backend:** Node.js, Express.js, GraphQL (`express-graphql`)
* **Database:** MongoDB, Mongoose, MongoDB Atlas (`mongosh` / Compass)
* **Deployment & Tools:** Vercel, Render, Git & GitHub, Postman

---

## Repository Structure
```text
BACK_END_FSD-3rd-sem/
├── experiments/                  # 10 Backend FSD Lab Experiments
├── assignments-1-to-4/
│   ├── studentapp/               # Assignment 1: Student Registration Form
│   ├── restfullapi/              # Assignment 2: RESTful CRUD API
│   ├── basicgraphql/             # Assignment 3: Basic GraphQL API
│   ├── notesportal/              # Assignment 4: FSD Notes Portal
│   └── screenshots/              # Output & verification screenshots
├── A5-MERN-STACK-PROJECT/        # Assignment 5: CareerConnect (MERN Stack)
│   ├── client/                   # React Frontend
│   ├── server/                   # Express + MongoDB Backend
│   ├── postman/                  # API collections
│   └── screenshots/              # Deployment & testing screenshots
├── .gitignore
├── package.json
└── README.md

---

## Assignments Overview

| Assignment | Folder | Description |
| :--- | :--- | :--- |
| **Assignment 1** | `assignments-1-to-4/studentapp` | Student Registration Form using Express, MongoDB & Mongoose |
| **Assignment 2** | `assignments-1-to-4/restfullapi` | RESTful CRUD API for student records (`GET`, `POST`, `PUT`, `DELETE`) |
| **Assignment 3** | `assignments-1-to-4/basicgraphql` | Basic GraphQL API with queries & GraphiQL interface |
| **Assignment 4** | `assignments-1-to-4/notesportal` | FSD Notes Portal with search and PDF download |
| **Assignment 5** | `A5-MERN-STACK-PROJECT` | **CareerConnect** – Full-stack MERN web application |

---

## Assignment 5 – CareerConnect (Live Links)
* **Live Frontend (Vercel):** https://project-one-gold-jyxw67y4y.vercel.app
* **Live Backend (Render):** https://project-careerconnect-1-z6yk.onrender.com
* **Dedicated Project Repo (67+ commits):** https://github.com/zaidshaikh6499/project-careerconnect

---

## Lab Experiments Overview

| Exp | File | Description |
| :--- | :--- | :--- |
| 1 | `experiments/exp1.cjs` | Backend Experiment 1 |
| 2 | `experiments/exp2.cjs` | Backend Experiment 2 |
| 3 | `experiments/exp3.cjs` | Backend Experiment 3 |
| 4 | `experiments/exp4.cjs` | GraphQL server with GraphiQL (`http://localhost:3004`) |
| 5 | `experiments/exp5.cjs` | Built-in `http` module CRUD routes |
| 6 | `experiments/exp6.cjs` | Serving HTML pages via Express & `fs` |
| 7 | `experiments/exp7.js` | MongoDB `studentDB` database & `students` collection setup |
| 8 | `experiments/exp8.js` | MongoDB CRUD operations on `studentDB.students` (`mongosh`) |
| 9 | `experiments/exp9.cjs` | Express + MongoDB REST API (`http://localhost:3007`) |

---

## How to Run Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```
   2. **Run Node/Express experiments (e.g., Exp 9 with local MongoDB running):**
   ```bash
   node experiments/exp9.cjs
   ```
   3. **Run Exp 7 & Exp 8 in `mongosh`:**
   Open `studentDB` and execute the queries in `experiments/exp7.js` and `experiments/exp8.js`.
4. **Exp 9 API Endpoints (`http://localhost:3007`):**
   * `GET /students` — Get all students
   * `GET /students/:id` — Get a student by ID
   * `POST /students` — Create a new student
   * `PUT /students/:id` — Update a student by ID
   * `DELETE /students/:id` — Delete a student by ID
