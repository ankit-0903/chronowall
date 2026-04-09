# <p align="center">📅 Chronowall | Interactive Planning Calendar</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-000000?logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwind-css" alt="Tailwind 4" />
  <img src="https://img.shields.io/badge/Framer--Motion-12-FF0055?logo=framer" alt="Framer Motion" />
</p>

<p align="center">
  <strong>A premium, interactive wall calendar for modern planning. Select date ranges, attach notes, and visualize your schedule with a refined, responsive experience.</strong>
</p>

---

## ✅ Core Features

| Feature | Executive Implementation |
| :--- | :--- |
| **1. Strategic Timeline** | Dynamic month-over-month navigation with a specialized "Today" snap functionality for immediate situational awareness. |
| **2. Internal Registry** | A dedicated contextual ledger for recording achieves, milestones, and high-priority tactical notes for specific date ranges. |
| **3. Range Analytics** | Intelligent date range selection allowing executives to visualize specific planning windows and their associated metadata. |
| **4. Chromatic Header** | A month-aware visual header with a sophisticated hover reveal effect that shifts from monochromatic to full-color imagery. |
| **5. Midnight Interface** | Dual-mode high-fidelity interface: "Pristine Paper" for traditional daytime planning and "Midnight Executive" for low-light tactical sessions. |

## 🚀 Quick Start

Ensure you have **Node.js 18+** installed.

```bash
# 1. Clone & Navigate
git clone https://github.com/ankit-0903/chronowall.git
cd chronowall

# 2. Install Dependencies
npm install

# 3. Launch Tactical Dashboard
npm run dev

# 4. Access the Registry
# (Open http://localhost:3000)
```

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) + [Turbopack](https://nextjs.org/docs/app/api-reference/turbopack) - The pinnacle of web performance and developer experience.
- **UI Library**: [React 19](https://react.dev/) - Leading-edge reactive patterns for high-fidelity interfaces.
- **Styling**: [Tailwind CSS 4.2](https://tailwindcss.com/) - Modern utility-first CSS for precision design control.
- **Motion**: [Framer Motion 12](https://www.framer.com/motion/) - Professional-grade fluid animations and transitions.
- **Lucide Icons**: [Lucide React](https://lucide.dev/) - A crisp, executive-grade icon library.
- **Date Handling**: [date-fns](https://date-fns.org/) - Lightweight and accurate date manipulation for strategic timelines.

## 📁 Repository Structure

```
chronowall/
├── src/
│   ├── app/                 # Next.js App Router (Layouts, Routing)
│   ├── components/
│   │   └── calendar/        # Core Calendar Engine & UI Components
│   ├── context/             # Global State (Theme, Data Contexts)
│   ├── hooks/               # Domain-Specific Interaction Logic
│   ├── types/               # Strategic Data Structures
│   ├── utils/               # Tactical Utility Functions
│   └── styles/              # Global Styles & Tokens
├── public/                  # High-Resolution Assets
└── package.json             # System Configuration
```

## 💡 Engineering Principles

### Design Language
The system employs a **High-Depth Minimalist** aesthetic. We prioritize legibility and professional aesthetic over unnecessary decoration. The use of glassmorphism and subtle gradients ensures that data remains the primary focus while maintaining a premium feel.

### Persistence Strategy
Data integrity is paramount. The internal registry utilizes a local persistence layer that ensures executive notes are retained across sessions without requiring a heavy backend infrastructure for basic tactical planning.

### Interaction Model
Every click and hover is calibrated for feedback. The "Chromatic Reveal" in the header and the "Smooth Drag" range selection are designed to make tactical planning a tactile, rewarding experience.

---

<p align="center">
  <strong>Project Excellence Standards</strong><br />
  Precision Engineering • Executive-Grade Design • Modern Architecture
</p>

<p align="center">
  Built with <strong>Next.js</strong>, <strong>React 19</strong>, and <strong>Tailwind 4</strong>
</p>
