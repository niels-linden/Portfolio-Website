# 🚀 Niels Linden - Portfolio Website

A premium, modern portfolio website built with React, TypeScript, and Vite. This site serves as a professional showcase for my expertise in **System Administration, DevOps, and Functional Analysis**, while highlighting my commitment to structure, stability, and inclusive work environments.

![Design Preview](https://via.placeholder.com/1200x600/111/fff?text=Portfolio+Website+Preview)

## ✨ Features

- **Professional Profile**: Highlighting core specialties in Cloud Administration, PHP/Laravel logic, and Scrum methodology (PSM I).
- **Work Environment Vision**: Dedicated section on work culture, focus, and stability requirements (including information about inclusive employment).
- **Dynamic UI**: Fluid animations powered by [Framer Motion](https://www.framer.com/motion/).
- **Interactive Background**: Custom grid system and parallax mouse-tracking blobs for a premium feel.
- **Project Showcase**: Detailed project cards with technology tags and descriptions.
- **Experience Timeline**: Structured overview of professional growth and key milestones.
- **Responsive Design**: Optimized for all devices, from mobile to ultra-wide displays.
- **Docker Ready**: Fully containerized setup for consistent development and deployment.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 8](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Phosphor Icons](https://phosphoricons.com/)
- **Styling**: Vanilla CSS with modern CSS variables, Glassmorphism, and responsive layouts.
- **Infrastructure**: Docker & Docker Compose.

## 🏃 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v20 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/niels-linden/Portfolio-Website.git
   cd Portfolio-Website
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

### Running with Docker

To run the application in a containerized environment:

```bash
docker-compose up -d
```

The application will be available at `http://localhost:5173`.

## 📁 Project Structure

```text
├── .github/          # GitHub Actions workflows
├── public/           # Static assets
├── src/
│   ├── assets/       # Images and graphics
│   ├── components/   # React components (Hero, About, Projects, etc.)
│   ├── App.tsx       # Main application layout
│   ├── index.css     # Global styles and design system
│   └── main.tsx      # Entry point
├── Dockerfile        # Production Docker configuration
└── docker-compose.yml # Local Docker setup
```

## 🚀 Deployment

This project is automatically deployed via **GitHub Actions**. The workflow handles:

1. Building the production bundle.
2. Building a Docker image.
3. Deploying to the target LXC environment via SSH/Cloudflare tunnel.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built with ❤️ by [Niels Linden](https://github.com/niels-linden)
