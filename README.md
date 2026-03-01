# BRICKD

An expert AI construction assistant built specifically for Indian small builders, contractors, and real estate developers in tier-2 and tier-3 cities.

## ✨ Features

- **Dashboard** — Overview of all projects with key stats and quick actions
- **New Project** — Create projects with detailed specifications (plot area, floors, rooms, budget, etc.)
- **Upload Plan** — Upload architectural blueprints for AI-powered analysis
- **AI Analysis** — Get intelligent insights and recommendations from uploaded plans
- **BOQ Report** — Auto-generated Bill of Quantities with itemised cost breakdowns
- **Timeline** — Visual project timeline with phase-wise scheduling
- **Material Tracker** — Track material procurement, deliveries, and inventory
- **Settings** — App preferences, profile management, and configuration

## 🛠 Tech Stack

| Layer        | Technology                              |
| ------------ | --------------------------------------- |
| Framework    | React 19 + TypeScript                   |
| Build Tool   | Vite 7                                  |
| Styling      | Tailwind CSS 4 + DaisyUI 5              |
| Routing      | React Router v7                         |
| Forms        | React Hook Form + Zod validation        |
| AI           | Google Generative AI (Gemini)           |
| Charts       | Recharts                                |
| Animations   | Framer Motion                           |
| Icons        | Lucide React                            |

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
# Clone the repository
git clone https://github.com/rajat19/brickd.git
cd brickd

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will be available at `http://localhost:5173`.

## 📜 Available Scripts

| Command            | Description                          |
| ------------------ | ------------------------------------ |
| `npm run dev`      | Start the Vite development server    |
| `npm run build`    | Type-check and build for production  |
| `npm run preview`  | Preview the production build locally |
| `npm run lint`     | Run ESLint                           |
| `npm run lint:fix` | Run ESLint with auto-fix             |
| `npm run format`   | Format code with Prettier            |

## 📂 Project Structure

```
src/
├── components/      # Reusable UI components (BottomNav, Sidebar, ProjectCard, StatCard)
├── data/            # Mock data and constants
├── layouts/         # App shell layout (AppLayout)
├── pages/           # Route-level page components
├── types/           # TypeScript type definitions
├── router.tsx       # Route configuration
├── App.tsx          # Root component
├── main.tsx         # Entry point
└── index.css        # Global styles & Tailwind directives
```

## 🌐 Deployment

The app is automatically deployed to **GitHub Pages** on every push to `main`.

**Live URL:** [https://rajat19.github.io/brickd/](https://rajat19.github.io/brickd/)

To enable deployment on your fork:

1. Go to **Settings → Pages** in your GitHub repo
2. Set **Source** to **GitHub Actions**
3. Push to `main` — the workflow will build and deploy automatically

## 📄 License

This project is licensed under the [MIT License](LICENSE).
