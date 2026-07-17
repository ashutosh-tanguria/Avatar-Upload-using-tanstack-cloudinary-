# Avatar Upload App

A simple MERN stack application built to learn authentication, image uploads, and server state management.

This project allows users to register, log in, upload a profile picture, and manage their account.

---

## Features

- User Registration
- User Login
- JWT Authentication
- Protected Routes
- View Profile
- Upload Profile Avatar
- Replace Existing Avatar
- Delete Account
- Logout
- Responsive Dark UI

---

## Tech Stack

### Frontend

- React
- Vite
- React Router DOM
- Axios
- React Hook Form
- TanStack Query
- React Toastify
- Tailwind CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Bcrypt
- Multer
- Cloudinary

---

## Folder Structure

```
AvatarUpload/

├── client/
│   ├── src/
│   └── ...
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── ...
│
└── README.md
```

---

## Environment Variables

Create a `.env` file inside the **server** folder.

```env
PORT=5000

MONGO_URI=your_mongodb_connection

JWT_SECRET=your_secret_key

CLOUDINARY_CLOUD_NAME=your_cloud_name

CLOUDINARY_API_KEY=your_api_key

CLOUDINARY_API_SECRET=your_api_secret
```

---

## Installation

### Clone the repository

```bash
git clone <repository-url>
```

### Backend

```bash
cd server

npm install

npm run dev
```

### Frontend

```bash
cd client

npm install

npm run dev
```

---

## What I Learned

While building this project, I learned:

- Creating REST APIs using Express
- JWT Authentication
- Password Hashing with Bcrypt
- Protecting Routes
- Uploading Images using Multer
- Cloudinary Image Storage
- React Query for Server State
- React Hook Form
- API Integration using Axios

---

## Future Improvements

- Edit Profile
- Change Password
- Email Verification
- Forgot Password
- Better Form Validation
- Loading Skeletons
- User Dashboard

---

## Author

**Ashutosh Tanguria**
