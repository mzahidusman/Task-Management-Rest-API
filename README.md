# Task Management REST API

A simple REST API built with **Node.js** and **Express.js** for performing CRUD operations on tasks. This project is designed to practice backend development concepts without using a database.

## Features

- Create a task
- View all tasks
- Update a task
- Delete a task
- RESTful API
- JSON request/response handling

## Tech Stack

- Node.js
- Express.js
- JavaScript

## Installation

```bash
git clone https://github.com/mzahidusman/Task-Management-Rest-API.git
cd Task-Management-Rest-API
npm install
npm start
```

The server runs at:

```
http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/task` | Get all tasks |
| POST | `/task` | Create a task |
| PATCH | `/task/:index` | Update task description |
| DELETE | `/task/:index` | Delete a task |
| PATCH | `/task/:index` | Update a complete task |

## Author

**Muhammad Zahid Usman**
