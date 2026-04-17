# 📦 Loan API (NestJS)

A RESTful API built with NestJS that provides **JWT authentication**, **role-based access control**, and **loan management endpoints**.

The system supports three roles:

* **staff**
* **admin**
* **superAdmin**

Each role has different permissions when accessing loan data.

---

## 🚀 Quick Overview

* Users authenticate via `/login` and receive a JWT
* All loan endpoints are protected using JWT
* Access is controlled based on user role:

  * **staff** → cannot see `totalLoan`
  * **admin / superAdmin** → can see full loan data
  * **superAdmin** → can delete loans

---

## ⚙️ Setup

```bash
npm install
npm run start:dev
```

Server runs on:

```
http://localhost:3000
```

---

## 🧪 Testing with Postman

### 1. Login

**POST** `/login`

Body:

```json
{
  "email": "edwinjohn@example.com",
  "password": "12345Pass"
}
```

Response:

```json
{
  "access_token": "your_jwt_token"
}
```

👉 Copy the token

---

### 2. Set Authorization

For all protected routes, add header:

```
Authorization: Bearer <your_jwt_token>
```

---

## 📡 API Endpoints

### Get all loans

**GET** `/loans`

* Staff → hides `totalLoan`
* Admin/SuperAdmin → full data

---

### Filter loans by status

**GET** `/loans?status=active`

Supported:

* `pending`
* `active`

---

### Get loans by user email

**GET** `/loans/:email/get`

Example:

```
/loans/alexanderjanet@tester.com/get
```

Response:

```json
{
  "loans": []
}
```

---

### Get expired loans

**GET** `/loans/expired`

Returns loans with past maturity dates.

---

### Delete a loan

**DELETE** `/loan/:id/delete`

🔒 Only accessible by **superAdmin**

---

### Logout

**POST** `/logout`

* A placeholder endpoint for now. The client is expected to clear out user session

---

## 👥 Test Users

Use these credentials:

### Super Admin

```json
{
  "email": "edwinjohn@example.com",
  "password": "12345Pass"
}
```

### Admin

```json
{
  "email": "jp@example.com",
  "password": "1234567Pass"
}
```

### Staff

```json
{
  "email": "ladam@example.com",
  "password": "123456789Pass"
}
```

---

## 📝 Notes

* Data is loaded from JSON (no database)
* Designed for demonstration and assessment purposes
