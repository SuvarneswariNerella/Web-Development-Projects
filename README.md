# Task Manager App

A responsive single-page application built with **React** that lets you manage daily tasks with full Create, Read, Update, and Delete (CRUD) functionality.

## Features

- Add new tasks via a form
- Mark tasks as complete / incomplete (toggle)
- Delete tasks
- Tasks grouped into **Pending** and **Completed** sections
- Initial tasks seeded from [JSONPlaceholder REST API](https://jsonplaceholder.typicode.com/) using `useEffect` + `async/await`
- Global state shared across components using **Context API** (no prop-drilling)
- Fully **responsive** — works on mobile, tablet, and desktop

## Tech Stack

| Technology | Usage |
|---|---|
| React 18 | UI framework |
| useState | Local component state |
| useEffect | API data fetching on mount |
| Context API | Global state management |
| JavaScript ES6+ | async/await, arrow functions, destructuring |
| CSS3 Flexbox | Layout and responsive design |
| Media Queries | Mobile responsiveness |
| REST API | JSONPlaceholder for seed data |
| Git & GitHub | Version control |

## Project Structure

```
src/
├── context/
│   └── TaskContext.js   # Global state (Context API)
├── components/
│   ├── AddTaskForm.js   # Input form to add tasks
│   ├── TaskList.js      # Renders pending and completed lists
│   └── TaskCard.js      # Individual task with toggle and delete
├── App.js               # Root component
├── App.css              # All styles including responsive design
└── index.js             # Entry point
```

## Getting Started

```bash
# Clone the repository
git clone https://github.com/NerellaSuvarneswari/task-manager-app.git

# Navigate into the project
cd task-manager-app

# Install dependencies
npm install

# Start the development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Screenshots

> Add screenshots of your app here after running it locally.

## Author

**Nerella Lakshmi Suvarneswari**  
[GitHub](https://github.com/NerellaSuvarneswari) · [LinkedIn](https://linkedin.com/in/suvarneswari-nerella-0b8213289)
