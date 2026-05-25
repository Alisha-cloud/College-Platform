# CollegeHub 🎓

CollegeHub is a modern full-stack college discovery and comparison platform built using Next.js 15, Prisma, PostgreSQL, and NextAuth.

Users can:
- Discover colleges
- Filter colleges
- Compare colleges side-by-side
- Save favorite colleges
- Authenticate securely
- Toggle dark/light mode

---

# 🚀 Live Demo

https://college-platform-olive.vercel.app/

---

# 📦 GitHub Repository

https://github.com/alisha-cloud/college-platform

---

# ✨ Features

## 🔍 College Discovery
- Browse colleges
- Search by name
- Responsive card-based UI

## 🎯 Advanced Filters
- Filter by location
- Filter by minimum rating
- Filter by maximum fees

## 📊 College Comparison
- Compare multiple colleges
- Fees comparison
- Placement package comparison
- Rankings
- Pros & Cons

## ❤️ Saved Colleges
- Save favorite colleges
- Persistent saved data using database
- Remove saved colleges anytime

## 🔐 Authentication
- Signup/Login using credentials
- Secure password hashing with bcrypt
- Session management using NextAuth

## 🌙 Dark Mode
- Toggle between dark and light theme
- Persistent UI experience

---

# 🛠️ Tech Stack

## Frontend
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Zustand
- next-themes

## Backend
- Next.js Route Handlers
- Prisma ORM
- PostgreSQL (Neon DB)
- NextAuth

## Deployment
- Vercel

---

# 🧠 Architecture

## Frontend
The frontend is built using Next.js App Router with reusable components and responsive layouts.

## Backend
Backend APIs are implemented using Next.js Route Handlers.

## Database
PostgreSQL database hosted on Neon.

## ORM
Prisma ORM used for:
- Database schema management
- Queries
- Type safety

## Authentication
NextAuth Credentials Provider used for authentication.

---

# 📂 Project Structure

```bash
# 📂 Project Structure

```bash
college-platform/
│
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   └── seed.ts
│
├── public/
│
├── src/
│   │
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/[...nextauth]/
│   │   │   │   └── route.ts
│   │   │   │
│   │   │   ├── colleges/
│   │   │   │   └── route.ts
│   │   │   │
│   │   │   ├── save-college/
│   │   │   │   └── route.ts
│   │   │   │
│   │   │   └── signup/
│   │   │       └── route.ts
│   │   │
│   │   ├── college/[id]/
│   │   │   └── page.tsx
│   │   │
│   │   ├── compare/
│   │   │   └── page.tsx
│   │   │
│   │   ├── login/
│   │   │   └── page.tsx
│   │   │
│   │   ├── saved/
│   │   │   └── page.tsx
│   │   │
│   │   ├── signup/
│   │   │   └── page.tsx
│   │   │
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── college/
│   │   │   └── college-card.tsx
│   │   │
│   │   ├── providers/
│   │   │   ├── session-provider.tsx
│   │   │   └── theme-provider.tsx
│   │   │
│   │   ├── ui/
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── input.tsx
│   │   │   ├── skeleton.tsx
│   │   │   └── table.tsx
│   │   │
│   │   ├── navbar.tsx
│   │   └── theme-toggle.tsx
│   │
│   ├── lib/
│   │   ├── auth.ts
│   │   ├── prisma.ts
│   │   └── utils.ts
│   │
│   ├── store/
│   │   ├── compare-store.ts
│   │   └── saved-store.ts
│   │
│   └── types/
│       └── college.ts
│
├── .env
├── .gitignore
├── components.json
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package-lock.json
├── package.json
├── postcss.config.mjs
├── README.md
└── tsconfig.json
```
---

# ⚙️ Environment Variables

Create a `.env` file in the root directory and add:

```env
DATABASE_URL=postgresql://your_database_url

NEXTAUTH_SECRET=your_secret_key

NEXTAUTH_URL=http://localhost:3000
```

---

# 🧠 State Management

Zustand is used for:
- Compare colleges state
- Saved colleges UI state

---

# 🔒 Authentication Flow

- User signs up using email/password
- Password hashed using bcryptjs
- Login handled using NextAuth Credentials Provider
- Session stored securely using JWT strategy

---

# 🎨 UI Features

- Responsive layouts
- Dark mode support
- Animated interactions
- Clean modern card UI
- Compare floating action button

---

# 📊 Database Models

## User
- Authentication
- Saved colleges

## College
- College details
- Rankings
- Placements
- Pros & Cons

## SavedCollege
- User favorites relationship

---

# 🧪 Future Improvements

- AI recommendations
- College admission predictor
- Real datasets integration
- Reviews & ratings
- Charts & analytics
- User profile dashboard

---

