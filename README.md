# Musify

Musify is a music streaming web app built with React and Express. Users can create an account, browse albums and songs, manage a playlist, and play music. Artist accounts can upload songs, album artwork, and thumbnails.

## Features

- User registration and login with cookie-based authentication
- Password reset using email OTP verification
- Browse songs and albums
- Music playback and playlists
- Artist tools for creating albums and uploading songs and artwork
- MongoDB storage with Cloudinary media hosting

## Tech stack

- **Frontend:** React, Vite, React Router, Tailwind CSS, Axios
- **Backend:** Node.js, Express, MongoDB/Mongoose
- **Media:** Cloudinary
- **Email:** Nodemailer

## Requirements

- Node.js and npm
- MongoDB connection string
- Cloudinary account
- Email account and credentials for Nodemailer (needed for OTP email)

## Configuration

Create a `.env` file in the project root (next to the root `package.json`):

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=use_a_long_random_secret
Cloud_Name=your_cloudinary_cloud_name
Cloud_Api=your_cloudinary_api_key
Cloud_Secret=your_cloudinary_api_secret
Email=your_email_address
Email_Password=your_email_app_password
```

Keep `.env` private and do not commit real credentials. The backend loads this file when it starts.

## Install and run

Open two terminals from the project root.

### 1. Start the backend

```bash
npm install
npm run dev
```

The API server runs at `http://localhost:5000` and connects to the `Musify` database in MongoDB.

### 2. Start the frontend

```bash
cd Frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal, usually `http://localhost:5173`. Vite proxies `/api` requests to the backend on port `5000`.

## Available commands

From the project root:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the backend with nodemon |
| `npm start` | Start the backend with Node.js |

From `Frontend/`:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the frontend for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Project structure

```text
Musify/
├── backend/
│   ├── config/          # MongoDB connection
│   ├── controllers/     # Authentication and song logic
│   ├── middlewares/     # Authentication and uploads
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   └── server.js        # Express entry point
└── Frontend/
    └── src/
        ├── components/  # Shared UI and music player
        ├── context/     # User and song state
        └── pages/       # App pages
```

## API route groups

- `/api/auth` — registration, login, profile, logout, playlist, and OTP/password reset
- `/api/song` — songs, albums, and artist upload operations

Most song routes and the user profile route require a valid login cookie. Creating and uploading music requires an artist account.
