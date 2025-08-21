
# MERN Assignment

This project is a full-stack MERN (MongoDB, Express, React, Node.js) application for managing agents and leads, with CSV upload and distribution features.

## Prerequisites
- Node.js v18+
- MongoDB running locally or in the cloud

## Installation

### Backend
1. Navigate to the backend folder:
   ```sh
   cd backend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Create a `.env` file:
   ```env
   MONGO_URI=mongodb://localhost:27017/yourdbname
   JWT_SECRET=your_jwt_secret
   CLIENT_URL=http://localhost:5173
   PORT=5000
   ```
4. Seed the admin user:
   ```sh
   npm run seed:admin
   ```
5. Start the backend server:
   ```sh
   npm run dev
   ```

### Frontend
1. Navigate to the frontend folder:
   ```sh
   cd frontend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the frontend app:
   ```sh
   npm run dev
   ```

## How to Login & Test
- Open the frontend in your browser (default: `http://localhost:5173`)
- Login with the seeded admin credentials (see backend seed script)
- Add agents, upload leads, and view distributed leads

## Example CSV Headers
```
FirstName,Phone,Notes
Alice,9999999999,VIP
Bob,8888888888,
```

## Screens
- Login
- Agents (add/list)
- Upload (CSV/XLS/XLSX)
- Leads per batch

## Project Structure
```
backend/
  src/
    controllers/
    middleware/
    models/
    routes/
    utils/
    server.js
    seedAdmin.js
frontend/
  src/
    pages/
    api/
    assets/
    App.jsx
    main.jsx
```

## License
This project is licensed under the ISC License.
