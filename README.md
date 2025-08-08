````md
# 📝 Todo API

A simple and lightweight RESTful API for managing Todo items. Built with **Node.js**, **Express**, and **MongoDB (Mongoose)**.

---

## 🚀 Features

- ✅ Create a new Todo  
- 📋 Get all Todos  
- 🔍 Get Todo by ID  
- ✏️ Update Todo by ID  
- ❌ Delete Todo by ID  
- 🧩 MongoDB/Mongoose-based data modeling  
- ⚙️ Environment config with `.env` support

---

## 🛠️ Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB & Mongoose**
- **dotenv** – environment variables
- **nodemon** – auto-restarts server in development

---

## ⚙️ Getting Started

### ✅ Prerequisites

- Node.js v18 or above
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))
- npm

### 📥 Installation

```bash
git clone https://github.com/yourusername/todo-api.git
cd todo-api
npm install
````

### 🧾 Environment Setup

Create a `.env` file in the root directory:

```env
PORT=4000
DATABASE_URL=mongodb+srv://<username>:<password>@cluster.mongodb.net/tododb
```

> Replace `<username>` and `<password>` with your actual MongoDB Atlas credentials.

---

## 🚦 Running the Server

```bash
npm start
```

Server starts at:
`http://localhost:4000` or the port specified in `.env`.

---

## 🔗 API Endpoints

Base URL: `/api/v1`

| Method | Endpoint          | Description       |
| ------ | ----------------- | ----------------- |
| POST   | `/createTodo`     | Create new Todo   |
| GET    | `/getTodos`       | Get all Todos     |
| GET    | `/getTodos/:id`   | Get Todo by ID    |
| PUT    | `/updateTodo/:id` | Update Todo by ID |
| DELETE | `/deleteTodo/:id` | Delete Todo by ID |

---

## 🧩 Todo Model Schema

```js
{
  title: {
    type: String,
    required: true,
    maxLength: 50
  },
  description: {
    type: String,
    maxLength: 50
  },
  completed: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}
```

---

## 📁 Folder Structure

```
├── config/
│   └── database.js        # MongoDB connection
├── controllers/
│   ├── createTodo.js
│   ├── deleteTodo.js
│   ├── getTodo.js
│   └── updateTodo.js
├── models/
│   └── Todo.js            # Mongoose schema
├── routes/
│   └── todos.js           # API routes
├── .env                   # Environment config
├── index.js               # Entry point
├── package.json
└── package-lock.json
```

---

## 👨‍💻 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create a new branch (`git checkout -b feature-name`)
3. Commit your changes (`git commit -m 'feat: add feature'`)
4. Push to the branch (`git push origin feature-name`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **ISC License**.

---

## 📌 Notes

* This API is intended for learning and backend prototyping.
* Easily extendable with authentication, pagination, or frontend integration.

---
