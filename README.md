# Finance Backend API

## Overview

This project is a backend system for a finance dashboard application.
It allows users to manage financial transactions based on their roles and provides analytics for better financial insights.

The main focus of this project is to demonstrate backend architecture, API design, role-based access control, and proper data handling.

---

## Tech Stack

* Node.js
* Express.js
* TypeScript
* MongoDB (Mongoose)
* JWT Authentication
* Zod (for validation)
* Jest (for testing)

---

## Project Structure

The project is organized into the following folders:

* config → database connection
* controllers → business logic (auth, transactions, users)
* middleware → authentication and role-based access
* models → MongoDB schemas
* routes → API routes
* utils → validation logic
* tests → Jest test cases

Main files:

* app.ts → Express app setup
* server.ts → server start file

---

## Features Implemented

### Authentication

* User registration
* User login using JWT
* Token-based authentication middleware

### Role-Based Access Control

* Admin → full access
* Analyst → view data and analytics
* Viewer → read-only access

Role checks are implemented using middleware.

---

### User Management

* Admin can view all users
* Admin can update user role
* User status handling included (active/inactive logic supported)

---

### Transactions

* Create transaction
* Get transactions
* Update transaction
* Delete transaction

Each transaction includes:

* amount
* type (income or expense)
* category
* date

---

### Filtering and Pagination

Transactions API supports filtering using query parameters:

* type (income / expense)
* category
* startDate and endDate

Example:
GET /api/transactions?type=expense&category=food

Pagination is also implemented using:

* page
* limit

---

### Analytics and Summary

Implemented endpoints for:

* Total income
* Total expense
* Balance
* Category-wise expense breakdown

---

### Validation

Zod is used for input validation.

Validation ensures:

* amount is positive
* type is valid
* category is not empty

Invalid inputs return proper error responses.

---

### Error Handling

Centralized error handling is implemented using middleware.

* Controllers throw errors
* Global error handler returns consistent responses

---

### Testing

Jest is used for testing.

* Authentication APIs tested
* Transaction APIs tested

---

## API Endpoints

Auth:

* POST /api/auth/register
* POST /api/auth/login

Users:

* GET /api/users
* PATCH /api/users/:id

Transactions:

* POST /api/transactions
* GET /api/transactions
* PATCH /api/transactions/:id
* DELETE /api/transactions/:id

Analytics:

* GET /api/transactions/summary
* GET /api/transactions/analytics

---

## Setup Instructions

1. Clone the repository

git clone <your-repo-link>

2. Install dependencies

npm install

3. Create .env file

PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key

4. Run the server

npm run dev

5. Running Tests

npm test

6. Sample Request

Create Transaction:

POST /api/transactions

Body:
{
  "amount": 100,
  "type": "expense",
  "category": "food",
  "date": "2024-04-01"
}

---

## Assumptions

* Each transaction belongs to a single user
* Role-based permissions are enforced at backend level
* Date filtering expects valid date format

---

## Notes

* The project focuses on backend logic, structure, and correctness
* Clean code and separation of concerns were prioritized
* Validation and error handling are implemented to simulate real-world backend behavior

---

## Future Improvements

* Search functionality
* Rate limiting
* API documentation using Swagger
* Refresh token mechanism
