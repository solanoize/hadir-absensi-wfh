# Absensi API - Backend

This is the backend API for the Absensi (Attendance) application, built with NestJS. It handles user authentication, employee management, and attendance recording.

## Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
  - [Development Mode](#development-mode)
  - [Production Mode](#production-mode)
- [API Endpoints](#api-endpoints)
  - [Authentication](#authentication)
  - [Employee (User) Management](#employee-user-management)
  - [Attendance Recording](#attendance-recording)
  - [Admin Specific](#admin-specific)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

## Features

- User authentication (registration, login with JWT).
- Employee profile management.
- Attendance recording (clock-in/clock-out).
- Attendance summary for employees.
- Admin panel for employee creation/update and attendance monitoring.

## Technologies Used

- **Framework:** NestJS
- **Language:** TypeScript
- **Database:** PostgreSQL (configured with TypeORM)
- **Authentication:** JWT (JSON Web Tokens), Passport
- **Hashing:** bcrypt
- **Validation:** class-validator, class-transformer

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- Node.js (v18 or higher recommended)
- npm (Node Package Manager)
- PostgreSQL database server

### Installation

1.  **Clone the repository:**
    ```bash
    git clone [repository-url]
    cd absensi-api
    ```
    (Note: Assuming you are already in the `absensi-api` directory)
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Create .env file:**
    Create a `.env` file in the root of the project by copying `.env.example`:
    ```bash
    cp .env.example .env
    ```
    Then, update the variables in `.env` with your actual database and JWT credentials.

### Database Setup

1.  **Create a PostgreSQL database:**
    Create a new database named `absensi_db`.
    (You can use `psql -U postgres -c "CREATE DATABASE absensi_db;"` if you have psql installed and configured).
2.  **Configure Database Connection:**
    Database credentials are now configured via the `.env` file. Update the `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`, and `DB_DATABASE` variables in your `.env` file to match your PostgreSQL setup.
    **Make sure to change `DB_PASSWORD` to your actual PostgreSQL password.**
    For development, `synchronize: true` (configured in `src/app.module.ts`) will automatically create/update your database schema based on your entities (`User` and `Attendance`) when the application starts.

## Running the Application

### Development Mode

To run the application in development mode with hot-reloading:

```bash
npm run start:dev
```
The API will typically be available at `http://localhost:3000`.

### Production Mode

To build the application for production and run it:

```bash
npm run build
npm run start:prod
```

## API Endpoints

The following are the main API endpoints available. All authenticated routes require a JWT token in the `Authorization: Bearer <token>` header.

### Authentication

The JWT Secret Key is configured via the `JWT_SECRET` environment variable in the `.env` file.

*   **`POST /auth/register`**
    *   **Description:** Register a new user (employee or admin).
    *   **Body:** `{ "name": "string", "email": "string", "password": "string", "role": "employee" | "admin" }`
    *   **Response:** `{ "access_token": "string", "user": { "id": "string", "email": "string", "name": "string", "role": "string" } }`
*   **`POST /auth/login`**
    *   **Description:** Log in a user and obtain a JWT token.
    *   **Body:** `{ "email": "string", "password": "string" }`
    *   **Response:** `{ "access_token": "string", "user": { "id": "string", "email": "string", "name": "string", "role": "string" } }`

### Employee (User) Specific

*   **Requires JWT Authentication**
*   **`GET /user/me`**
    *   **Description:** Get the profile of the authenticated user.
    *   **Response:** `{ "id": "string", "name": "string", "email": "string", "role": "string", ... }`
*   **`PUT /user/me`**
    *   **Description:** Update the profile of the authenticated user.
    *   **Body:** `{ "name"?: "string", "phoneNumber"?: "string", "password"?: "string" }`
    *   **Response:** Updated user object.

### Attendance Recording

*   **Requires JWT Authentication**
*   **`POST /attendance/clock-in`**
    *   **Description:** Records a clock-in event for the authenticated user.
    *   **Response:** Success message or attendance record.
*   **`POST /attendance/clock-out`**
    *   **Description:** Records a clock-out event for the authenticated user.
    *   **Response:** Success message or attendance record.
*   **`GET /attendance/summary`**
    *   **Description:** Get the attendance summary for the authenticated user.
    *   **Query Params (Optional):** `startDate` (ISO format), `endDate` (ISO format)
    *   **Response:** Array of attendance records.

### Admin Specific

*   **Requires JWT Authentication and 'admin' role**
*   **`GET /admin/employees`**
    *   **Description:** Get a list of all employees.
    *   **Response:** Array of employee objects.
*   **`POST /admin/employees`**
    *   **Description:** Create a new employee.
    *   **Body:** `{ "name": "string", "email": "string", "password": "string", "role": "employee" | "admin", "position": "string", "phoneNumber"?: "string" }`
    *   **Response:** Newly created employee object.
*   **`PUT /admin/employees/:id`**
    *   **Description:** Update an existing employee's details.
    *   **Params:** `id` (Employee ID)
    *   **Body:** `{ "name"?: "string", "email"?: "string", "role"?: "employee" | "admin", "position"?: "string", "phoneNumber"?: "string", "password"?: "string" }`
    *   **Response:** Updated employee object.
*   **`GET /admin/attendance`**
    *   **Description:** Get all attendance records for all employees.
    *   **Query Params (Optional):** `startDate` (ISO format), `endDate` (ISO format), `employeeId` (string)
    *   **Response:** Array of attendance records, including employee details.

## Project Structure

The project follows the standard NestJS modular structure:

```
src/
├── app.module.ts
├── main.ts
├── admin/         # Admin-specific controllers, services, DTOs
├── attendance/    # Attendance-specific controllers, services, entities, DTOs
├── auth/          # Authentication logic (controllers, services, JWT strategy, DTOs)
├── user/          # User management (controllers, services, entities, DTOs)
└── ...
```

## Contributing

Please contact the project owner for contribution guidelines.

## License

[Specify your license here, e.g., MIT, Apache 2.0]