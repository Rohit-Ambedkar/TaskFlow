\# TaskFlow - To-Do List Application



TaskFlow is a full-stack To-Do List application developed using React.js, Node.js, Express.js, and MongoDB.



\## Features



\- Create new tasks

\- View all tasks

\- Update tasks

\- Delete tasks

\- Mark tasks as completed or pending

\- Search tasks by title

\- Set task priority (Low, Medium, High)

\- Set task due date

\- Responsive user interface

\- MongoDB database integration



\## Tech Stack



\### Frontend

\- React.js

\- Vite

\- Axios

\- CSS

\- Lucide React



\### Backend

\- Node.js

\- Express.js

\- MongoDB

\- Mongoose



\## Project Structure



TaskFlow/

\- client/

\- server/

\- README.md

\- .gitignore



\## Installation and Setup



\### Backend Setup



cd server

npm install



Create a .env file:



PORT=5000

MONGO\_URI=your\_mongodb\_connection\_string



Start backend:



npm run dev



\### Frontend Setup



cd client

npm install

npm run dev



\## API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| POST | /api/tasks | Create task |

| GET | /api/tasks | Get all tasks |

| GET | /api/tasks/:id | Get task by ID |

| PUT | /api/tasks/:id | Update task |

| PATCH | /api/tasks/:id/status | Update task status |

| DELETE | /api/tasks/:id | Delete task |



\## Challenges and Decisions



\- Integrated MongoDB Atlas for cloud database storage.

\- Organized backend using routes, controllers, and services.

\- Used Axios for frontend and backend communication.

\- Implemented input validation and error handling.

\- Used environment variables for configuration.



\## Author



TaskFlow - Full Stack To-Do List Project

