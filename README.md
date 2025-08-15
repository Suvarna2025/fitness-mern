# Fitness Booking — MERN + Tailwind (Starter)

A starter kit for a personalized fitness class booking platform.

## Tech
- **Frontend:** React + Vite + TailwindCSS, React Router, React Query, Axios
- **Backend:** Node.js + Express + MongoDB (Mongoose)
- **Payments:** Stripe (placeholder endpoints; add your keys)
- **Auth:** JWT (access + refresh) (basic placeholders)
- **Deploy:** Netlify (client) & Render (server)

## Quick Start

### 1) Backend
```bash
cd server
cp .env.example .env   # fill values
npm install
npm run dev
```
Server runs on http://localhost:8080 (change PORT in .env).

### 2) Frontend
```bash
cd client
npm install
npm run dev
```
Frontend runs on http://localhost:5173. Update `VITE_API_URL` in `client/.env` to point to your server.

### 3) Seed (optional)
Add trainers/classes via API (use Postman/Insomnia).

### 4) Payments
- Create a Stripe account, add keys in server `.env`.
- Expose webhook (in dev) using `stripe listen` and set `STRIPE_WEBHOOK_SECRET`.

### 5) Deploy
- **Client (Netlify):** Connect GitHub repo, set build command `npm run build`, publish dir `client/dist`.
- **Server (Render):** New Web Service, set `npm run start` as start command, add environment variables.

---

## Structure
```
fitness-booking-mern/
  client/          # React + Vite + Tailwind
  server/          # Express + Mongoose
```
