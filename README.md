# DecodersLab Task 2 - Database Integration (CRUD)

A RESTful CRUD API built with Node.js, Express.js, and MongoDB Atlas for efficient user data management.

## 🚀 Features

- Create a new user
- Retrieve all users
- Update user details
- Delete a user
- Prevent duplicate email entries
- Store data permanently using MongoDB

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Postman

## 📌 API Endpoints

| Method | Endpoint | Description |
|----------|----------------|-------------------|
| POST | `/api/users` | Create a user |
| GET | `/api/users` | Get all users |
| PUT | `/api/users/:id` | Update a user |
| DELETE | `/api/users/:id` | Delete a user |

## 📂 Project Structure

```
DecodersLab-task2/
│
├── models/
│   └── User.js
├── routes/
│   └── userRoutes.js
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## ⚙️ Installation

```bash
git clone <repository-url>
cd DecodersLab-task2
npm install
```

Create a `.env` file:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

Start the server:

```bash
npm start
```

## 📮 Testing

Use Postman to test the API endpoints.

## 👨‍💻 Author

**Vishnu Vardhan**

Backend Development Internship Project - DecodeLabs
