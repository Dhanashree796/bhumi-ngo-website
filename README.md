# Bhumi Website Recreation

High-fidelity frontend recreation of [Bhumi](https://www.bhumi.ngo/) — India's largest youth volunteering movement.

## Tech Stack

### Frontend
- [Next.js](https://nextjs.org/) (App Router)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Axios](https://axios-http.com/)
- [Lucide React](https://lucide.dev/)
- [Swiper.js](https://swiperjs.com/)

### Backend
- [Node.js](https://nodejs.org/)
- [Express.js](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/) + [Mongoose](https://mongoosejs.com/)

## Project Structure

```
bhumi-website-recreation/
├── frontend/              # Next.js App Router frontend
├── backend/               # Node.js + Express API
├── design-reference/      # Website analysis & design tokens
│   ├── website-analysis.md
│   ├── homepage-sections.md
│   ├── page-inventory.md
│   ├── design-system.md
│   └── image-inventory.md
├── README.md
└── .gitignore
```

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)

### Backend

```bash
cd backend
cp .env.example .env   # adjust values if needed
npm run dev            # starts on http://localhost:5000
```

Available scripts:
- `npm run dev` — Start dev server with tsx
- `npm run dev:watch` — Start with nodemon watch
- `npm run build` — Compile TypeScript to dist/
- `npm start` — Run production build

### Frontend

```bash
cd frontend
cp .env.example .env.local   # adjust values if needed
npm run dev                  # starts on http://localhost:3000
```

Available scripts:
- `npm run dev` — Start Next.js dev server
- `npm run build` — Production build
- `npm start` — Production server
- `npm run lint` — Run ESLint

## Notes
- No TanStack packages are used.
- Pages are not yet developed; this is the project scaffold only.
- Design tokens sourced from live inspection of bhumi.ngo (see `design-reference/`).
