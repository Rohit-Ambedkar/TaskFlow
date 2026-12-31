# 🚀 TaskFlow - Full Stack To-Do List Application

TaskFlow is a full-stack task management application built to help users create, organize, update, and track their daily tasks efficiently.

## 🌐 Live Project Links

- **Live Website:** https://taskflow-web-app-2026.netlify.app/
- **Backend API:** https://taskflow-backend-jvlj.onrender.com/
- **GitHub Repository:** https://github.com/Rohit-Ambedkar/TaskFlow

## ✨ Features

- Create new tasks.
- View all tasks.
- Update existing tasks.
- Delete tasks.
- Mark tasks as Pending or Completed.
- Search tasks by title.
- Set task priority (Low, Medium, High).
- Set task due date.
- Responsive user interface.
- MongoDB Atlas database integration.
- Backend validation and error handling.

## 🛠️ Technology Stack

### Frontend
- React.js
- Vite
- Axios
- CSS
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose

### Deployment
- Netlify - Frontend Hosting
- Render - Backend Hosting
- MongoDB Atlas - Cloud Database

## 📁 Project Structure

```text
TaskFlow/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/Rohit-Ambedkar/TaskFlow.git
cd TaskFlow
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the client directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local website at:

```text
http://localhost:5173/
```

## 🔗 API Documentation

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/tasks | Create a new task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get task by ID |
| PUT | /api/tasks/:id | Update task |
| PATCH | /api/tasks/:id/status | Update task status |
| DELETE | /api/tasks/:id | Delete task |

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| VITE_API_URL | Frontend API base URL |

## 🧠 Challenges and Technical Decisions

- Connected MongoDB Atlas for cloud database storage.
- Organized backend code into routes, controllers, and services.
- Used Axios for frontend and backend communication.
- Implemented validation and centralized error handling.
- Used environment variables to manage configuration.
- Deployed the frontend and backend separately.

## 🚀 Deployment Information

The application is deployed using:

- **Frontend:** Netlify
- **Backend:** Render
- **Database:** MongoDB Atlas

## 👨‍💻 Author

**Rohit Ambedkar**

GitHub: https://github.com/Rohit-Ambedkar

---

⭐ Thank you for checking out TaskFlow!