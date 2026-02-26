# IntelliHire — AI-Ready Job Application Tracking & Analytics Platform

> A production-ready SaaS application built with Next.js 14, TypeScript, PostgreSQL, Prisma, and Redis.  
> Designed to simulate real-world scalable systems and prepare for AI-powered analytics integration.

---

## 🌐 Live Demo

🔗 https://intellihire-demo.vercel.app  
📦 Backend API: https://intellihire-api.onrender.com  

---

## 🛠 Tech Stack

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748)
![Redis](https://img.shields.io/badge/Redis-Caching-red)
![NextAuth](https://img.shields.io/badge/Auth-NextAuth-green)
![SCSS](https://img.shields.io/badge/Styling-SCSS-pink)

---

## 📌 Problem This Project Solves

Job seekers struggle to track applications, monitor interview progress, and measure success rate.

IntelliHire solves this by:

- Tracking job applications
- Visualizing analytics
- Measuring offer success rate
- Preparing for AI-based resume scoring & prediction models

---

## ✨ Key Features

### 🔐 Authentication
- Secure login & registration (NextAuth)
- Protected routes
- Session management

### Dashboard Analytics
- Total Applications
- Interview Count
- Rejections
- Offer Rate %
- Status Distribution Chart

### 🗂 Job Management
- Create, edit, delete applications
- Status filtering
- Real-time UI updates

### ⚡ Performance Optimization
- Redis caching for dashboard queries
- Server Components for optimized rendering

---

## 🧠 System Architecture

```
Client (Next.js App Router)
        ↓
Server Components
        ↓
API Routes
        ↓
Prisma ORM
        ↓
PostgreSQL (Neon)
        ↓
Redis Cache
```

---

## 🗃 Database Schema

### User
- id
- email
- password
- createdAt

### Application
- id
- company
- position
- status (Applied | Interview | Rejected | Offer)
- createdAt
- userId

---

## 📁 Project Structure

```
intellihire/
│
├── app/
│   ├── (auth)/
│   ├── dashboard/
│   ├── api/
│   └── layout.tsx
│
├── components/
├── lib/
├── prisma/
├── styles/
└── types/
```

---

## ⚙️ Setup Instructions

1. Clone repository
2. Add environment variables

```
DATABASE_URL=
NEXTAUTH_SECRET=
REDIS_URL=
```

3. Install dependencies

```
npm install
```

4. Run migrations

```
npx prisma migrate dev
```

5. Start development server

```
npm run dev
```

---

## 🚀 Deployment

- Frontend → Vercel
- Database → Neon PostgreSQL
- Redis → Upstash
- Backend APIs → Built-in Next.js API routes

---

## 🔮 Future AI Integration

- Resume scoring engine
- Interview probability prediction
- Offer likelihood forecasting
- NLP-based job description matching

---

## 🧑‍💻 Author

**Abiola Jimoh Adeniyi**  
Fullstack Software Engineer  
Stack: Next.js, TypeScript, NestJS, PostgreSQL, Prisma

---

## 📈 Why This Project Matters

This project demonstrates:

✔ Modern Next.js 14 App Router architecture  
✔ Production-ready folder structure  
✔ Database modeling  
✔ Caching strategy  
✔ Secure authentication  
✔ SaaS-style dashboard design  
✔ AI-system readiness  

---

⭐ If you found this useful, feel free to star the repo!