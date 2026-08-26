# Employee Management Dashboard

Full-stack employee management app using React, Express, MongoDB, Node.js, JWT and Tailwind CSS.

## Requirements
- Node.js 18+
- MongoDB running locally, or a MongoDB Atlas connection

## Setup

1. Copy `.env.example` to `server/.env`.
2. Adjust `MONGO_URI` and `JWT_SECRET` if needed.
3. From the project root:

```bash
npm install
npm run install-all
npm run dev
```

Frontend: http://localhost:5173
Backend: http://localhost:5000

## Demo account
The app creates a demo admin account automatically on server startup if no admin exists:

Email: admin@example.com
Password: Admin123!

Change this password before using the app for anything real.

## Features
- JWT login/logout
- Protected routes
- Employee CRUD
- Search
- Pagination
- Dashboard statistics
- Responsive Tailwind UI
- Password hashing with bcrypt
