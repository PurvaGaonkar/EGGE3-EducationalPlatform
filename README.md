# EDGE³ (Edge Cube) - Modular Full Stack MERN SaaS

EDGE³ is an industry-standard, premium SaaS platform built on MERN stack architectures. Designed under strict engineering rules, **no single file in this repository exceeds 150 lines of code**, enforcing extreme modularity and scalability.

---

## Technical Stack
- **Frontend**: React 19, Vite, Material UI (MUI), Framer Motion, Axios, React Hook Form, Yup
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT authentication, cookie-parser, express-validator, Helmet

---

## Directory Layout
- `/server`: Contains MVC architecture with controllers, database services, schemas, and routes.
- `/client`: React 19 + Vite frontend featuring a dark futuristic theme with glowing cursor interactions.

---

## Getting Started

### 1. Database Seeding & Setup
Go to the server directory:
```bash
cd server
```
Copy `.env.example` to `.env` and fill in your custom configurations. The template is pre-filled with local defaults.

Install packages and run the database seeder to populate mock data:
```bash
npm install
npm run seed
```

### 2. Launching Servers
Start the Express server:
```bash
npm run dev
```

In a new terminal window, go to the client folder and start the Vite dev server:
```bash
cd client
npm install
npm run dev
```

---

## Seed Accounts for Testing
- **Student Account**:
  - Email: `student@edge3.cube`
  - Password: `password123`
- **Admin Account**:
  - Email: `admin@edge3.cube`
  - Password: `password123`
