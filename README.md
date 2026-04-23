# 🍸 DrinkBuzz PWA

<div align="center">
  <img src="public/mockup.png" alt="DrinkBuzz Mockup" width="600px" />
  
  <h3><b>100% vibe coded for fun 🚀</b></h3>
  
  <p>A premium, production-ready social networking platform for logging drinks, tracking friends, and conquering the leaderboard.</p>

  [![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
  [![MongoDB](https://img.shields.io/badge/MongoDB-Latest-green?style=for-the-badge&logo=mongodb)](https://www.mongodb.com/)
  [![NextAuth](https://img.shields.io/badge/NextAuth-Secure-orange?style=for-the-badge&logo=nextauth)](https://next-auth.js.org/)
</div>

---

## ✨ Features

- 🔐 **Secure Authentication** – Credentials & Google OAuth integration.
- 🍹 **Social Logging** – Log drinks with images, venues, and squad tagging.
- 🏆 **Leaderboards** – Dynamic statistics and competitive drink tracking.
- 📍 **Venue Sharing** – Discover and tag the best spots in town.
- 📱 **PWA Ready** – Installable on mobile with a sleek, responsive UI.
- ⚡ **Rate Limited** – Built-in protection for API stability.

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 19, Next.js 15, CSS Modules |
| **Backend** | Next.js API Routes (App Router) |
| **Database** | MongoDB with Mongoose ODM |
| **Auth** | NextAuth.js (Auth.js) |
| **Styling** | Vanilla CSS (Glassmorphism Aesthetics) |

## 🚀 Quick Start

1. **Clone & Install**
   ```bash
   git clone https://github.com/mayankdoel/DRINKBUZ.git
   cd DRINKBUZ
   npm install
   ```

2. **Environment Setup**
   Create a `.env.local` file and add your credentials:
   ```env
   MONGODB_URI=your_uri
   NEXTAUTH_SECRET=your_secret
   GOOGLE_CLIENT_ID=your_id
   GOOGLE_CLIENT_SECRET=your_secret
   ```

3. **Run Development**
   ```bash
   npm run dev
   ```
   Visit `http://localhost:3000` and start the vibe!

---

<p align="center">Built with ❤️ and a lot of caffeine.</p>
