# 📝 Redux ToDo Application

This project is a simple ToDo Application built with **React** and **Redux** to manage global state.  
It allows users to add, edit, mark as done, and filter tasks.

---

## 🎯 Project Objective

The goal of this checkpoint was to:

- Create a ToDo app using **Redux for state management**
- Implement multiple components
- Allow users to:
  - Add a new task
  - Edit a task
  - Mark a task as done/not done
  - Filter tasks based on status

---

## 🚀 Features

✅ Add a new task  
✅ Edit existing tasks  
✅ Mark tasks as done / not done  
✅ Filter tasks (All / Done / Not Done)  
✅ Global state managed using Redux

---

## 🧱 Components Structure

The application is divided into the following components:

### 1. AddTask

- Contains an input field and button
- Dispatches action to add a new task

### 2. ListTask

- Displays all tasks
- Includes filter buttons
- Reads tasks from Redux store

### 3. Task

- Displays single task
- Allows:
  - Editing description
  - Toggling done status

---

## 🗂 Task Object Structure

Each task contains:

```js
{
  id: number,
  description: string,
  isDone: boolean
}


Technologies Used

React

Redux

React-Redux

JavaScript (ES6+)

CSS
```

src
│
├── components
│ ├── AddTask.js
│ ├── ListTask.js
│ └── Task.js
│
├── redux
│ ├── actions.js
│ ├── reducer.js
│ └── store.js
│
├── App.js
└── index.js

Author
Name:Georgina Anne
Email:georginahnjoroge9@gmail.com
