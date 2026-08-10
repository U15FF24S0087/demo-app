# Demo App - Full Stack Web Application

This is a beginner-friendly full-stack project using Node.js, Express, MySQL, JWT authentication, and a responsive HTML/CSS/JavaScript frontend.

## Project Structure

- `frontend/` - Static pages and frontend logic
- `frontend/css/` - Styles for the UI
- `frontend/js/` - Client-side page behavior and API calls
- `backend/` - Express server and backend logic
- `backend/routes/` - API routes
- `backend/controllers/` - Route handlers and business logic
- `backend/models/` - Database connection
- `backend/middleware/` - JWT authentication middleware
- `database.sql` - SQL script to create the MySQL database and users table
- `.env.example` - Example environment variables file
- `package.json` - Node dependencies and scripts

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env` and set your values:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=demo_app
JWT_SECRET=your_jwt_secret_key
```

3. Create the database and table using XAMPP/MySQL:

- Open phpMyAdmin or MySQL CLI.
- Run the SQL statements in `database.sql`.

4. Start the development server:

```bash
npm run dev
```

5. Open your browser and visit:

```text
http://localhost:5000
```

## API Endpoints

### Register User

- URL: `POST /register`
- Body:
  - `name` (string)
  - `email` (string)
  - `password` (string)

Example Request:
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "password123"
}
```

Example Response:
```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "name": "Jane Doe",
    "email": "jane@example.com"
  },
  "token": "<jwt_token>"
}
```

### Login User

- URL: `POST /login`
- Body:
  - `email` (string)
  - `password` (string)

Example Request:
```json
{
  "email": "jane@example.com",
  "password": "password123"
}
```

Example Response:
```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "name": "Jane Doe",
    "email": "jane@example.com"
  },
  "token": "<jwt_token>"
}
```

### Get Users

- URL: `GET /users`
- Headers:
  - `Authorization: Bearer <jwt_token>`

Example Response:
```json
{
  "users": [
    {
      "id": 1,
      "name": "Jane Doe",
      "email": "jane@example.com",
      "created_at": "2026-08-10T12:00:00.000Z"
    }
  ]
}
```

### Update User

- URL: `PUT /update/:id`
- Headers:
  - `Authorization: Bearer <jwt_token>`
- Body can include one or more fields:
  - `name`
  - `email`
  - `password`

Example Request:
```json
{
  "name": "Jane Smith",
  "password": "newpassword123"
}
```

Example Response:
```json
{
  "message": "User updated successfully."
}
```

### Delete User

- URL: `DELETE /delete/:id`
- Headers:
  - `Authorization: Bearer <jwt_token>`

Example Response:
```json
{
  "message": "User deleted successfully."
}
```

## Postman Testing Steps

1. Import the Postman collection file `demo-app.postman_collection.json`.
2. Create a `POST /register` request with JSON body.
3. Send the request and copy the returned `token`.
4. Create a `POST /login` request and verify it returns a token.
5. Create a `GET /users` request and add header:
   - `Authorization: Bearer <token>`
6. Create a `PUT /update/:id` request with user id and JSON body.
7. Create a `DELETE /delete/:id` request with user id.

## Notes

- The frontend stores JWT in `localStorage` and uses it to protect the dashboard.
- Passwords are hashed using `bcryptjs`.
- All API errors return proper HTTP status codes and JSON responses.
