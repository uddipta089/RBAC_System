# Role-Based Access Control (RBAC) System

A backend authorization system built using Node.js, Express.js, MongoDB, and Mongoose to manage user roles and secure application routes.

## Features

- User role management
- Role assignment and validation
- Protected route authorization
- Middleware-based access control
- MongoDB integration
- RESTful API architecture
- Structured access permissions

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript

## Project Structure

```
rbac-system/
├── src/
│   ├── config/
│   ├── helper/
│   ├── models/
│   │   ├── Role.js
│   │   └── User.js
│   ├── routes/
│   │   ├── role.route.js
│   │   └── user.route.js
│   └── index.js
├── package.json
├── package-lock.json
└── .gitignore
```

## Installation

```bash
git clone https://github.com/uddipta089/rbac-system.git
cd rbac-system
npm install
npm start
```

## Future Enhancements

- JWT Authentication
- Permission-based authorization
- Admin Dashboard
- Audit Logs
- Multi-level role hierarchy

## Author

**Uddipta Pathak**

- GitHub: https://github.com/uddipta089
- LinkedIn: https://www.linkedin.com/in/uddipta-pathak/
