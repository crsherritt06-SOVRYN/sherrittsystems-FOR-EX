# ❄️ Sherritt Systems Official

A premium, tech-forward CRM and Lead Capture platform designed for high-end consulting and technical auditing. This project serves as the digital core for Sherritt Systems, integrating a high-conversion frontend with a robust multi-role backend.

---

## 🚀 The Vision
To bridge the gap between simple lead generation and professional CRM management. Sherritt Systems provides a seamless "Premium Tech" experience where clients can request technical audits and manage their consulting journey through specialized dashboards.

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React 18](https://reactjs.org/) (Vite-powered)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + Glassmorphism
- **Icons**: [Lucide React](https://lucide.dev/)
- **Components**: [Shadcn/UI](https://ui.shadcn.com/) (Integration in progress)

### Backend & Infrastructure
- **Platform**: [Supabase](https://supabase.com/)
- **Database**: PostgreSQL (Row Level Security enabled)
- **Authentication**: Supabase Auth (Role-based: Admin vs. Client)
- **Monitoring**: [Sentry](https://sentry.io/) (Error tracking & performance)

## 🎨 Design System: "Ice & Onyx"
The platform follows a strict "Premium Tech" aesthetic:
- **Background**: Deep Onyx (`#09090b`)
- **Primary Accent**: Ice Silver (`#A5C7D7`)
- **Typography**: 
  - **Headings**: *Space Grotesk* (Modern, Geometric)
  - **Body**: *Inter* (Clean, High Readability)
- **Visual Language**: High-blur glassmorphism, glowing borders, and smooth silver-to-transparent gradients.

## 📂 Project Structure
```text
├── .bolt/                # Configuration for Bolt development environment
├── implementation/       # Architectural plans and roadmaps
├── src/
│   ├── components/       # Reusable UI components
│   ├── context/          # Auth and Global State (Supabase integration)
│   ├── hooks/            # Custom React hooks
│   ├── pages/            # View-level components (Admin, Client, Public)
│   └── lib/              # Utility functions and shared configurations
├── public/               # Static assets (Logos, Icons)
└── tailwind.config.js    # Design system tokens and custom animations
```

## 🛠️ Developer Setup

1. **Clone & Install**:
   ```bash
   npm install
   ```

2. **Environment Variables**:
   Create a `.env` file based on `.env.example`:
   ```env
   VITE_SUPABASE_URL=your_project_url
   VITE_SUPABASE_ANON_KEY=your_anon_key
   ```

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

4. **Linting**:
   ```bash
   npm run lint
   ```

## 📅 Roadmap Highlights
- [ ] **Phase 1**: Supabase Schema & Auth Integration.
- [ ] **Phase 2**: Multi-role Dashboard layouts (Admin/Client).
- [ ] **Phase 3**: Real-time Lead Capture pipeline.
- [ ] **Phase 4**: Calendly & Booking synchronization.

---

**Sherritt Systems** — *Engineering Premium Solutions.*
