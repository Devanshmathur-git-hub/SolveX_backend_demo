# Login API (Express + Mongoose + JWT)

## Setup

```bash
npm install
cp .env.example .env
```


Update `.env` with your MongoDB connection string and a strong `JWT_SECRET`.

## Run

```bash
npm run dev
```

Health check:

```bash
curl http://localhost:3000/health
```

## Login

Endpoint:

- `POST /api/v1/auth/login`

Request body:

```json
{ "email": "user@example.com", "password": "password123" }
```

Response shape:

```json
{
  "success": true,
  "message": "Login successful",
  "data": { "token": "...", "user": { "_id": "...", "email": "user@example.com" } }
}
```

## Notes

- Passwords are hashed automatically by the `User` model (`pre('save')`).
- Login returns `401` with `Invalid credentials` for both unknown email and wrong password.
