# 🍔 Foodie

A production-ready food delivery web application built with **React** and modern frontend engineering best practices.

This project is being developed as a **real-world enterprise application** by following Agile methodology, Git workflow, CI/CD, scalable React architecture, and clean coding standards.

---

## 📌 Project Goal

The purpose of this project is not just to build a food delivery application but to understand **how frontend applications are developed in real software companies**.

This project focuses on:

- Enterprise project architecture
- Agile development workflow
- Component-based architecture
- Scalable React application development
- Clean code principles
- Git workflow
- CI/CD
- Responsive UI
- API integration
- Production deployment

---

## 🚀 Tech Stack

### Frontend

- React 19
- Vite
- JavaScript (ES6+)
- CSS Modules _(Planned)_

### Code Quality

- ESLint
- Prettier
- Husky
- lint-staged
- EditorConfig

### Version Control

- Git
- GitHub

### CI/CD

- GitHub Actions
- Vercel

### Planned Libraries

- React Router
- Axios
- React Hook Form
- Zod
- Context API
- Zustand
- Redux Toolkit
- TanStack Query
- Vitest
- React Testing Library

---

## 📁 Project Structure

```text
src
│
├── assets
│   ├── images
│   ├── icons
│   └── fonts
│
├── components
│   ├── common
│   ├── layout
│   └── ui
│
├── features
│
├── config
├── constants
├── contexts
├── hooks
├── routes
├── services
├── styles
├── utils
│
├── App.jsx
└── main.jsx
```

---

## 🏗️ Project Architecture

This project follows a **Hybrid Architecture**.

- **Global reusable components** are placed inside `components/`.
- **Feature-specific code** lives inside the `features/` directory.
- APIs are separated into `services/`.
- Utility functions stay inside `utils/`.
- Global configuration lives inside `config/`.

This architecture is scalable and commonly used in enterprise React applications.

---

## 🌿 Git Workflow

This project follows a simplified **Git Flow** strategy.

```text
main
  ▲
  │
develop
  ▲
  │
feature/*
```

### Branches

| Branch      | Purpose             |
| ----------- | ------------------- |
| `main`      | Production          |
| `develop`   | Development         |
| `feature/*` | Feature Development |

### Example Feature Branches

```text
feature/navbar
feature/home-layout
feature/search
feature/cart
feature/checkout
```

---

## 🔄 Development Workflow

```text
Requirement

↓

Create Feature Branch

↓

Development

↓

Git Commit

↓

GitHub Actions

↓

Pull Request

↓

Code Review

↓

Merge into develop

↓

Testing

↓

Merge into main

↓

Production Deployment
```

---

## ⚙️ CI/CD Pipeline

Every push automatically performs the following steps:

```text
Checkout Repository

↓

Setup Node.js

↓

Install Dependencies

↓

Run ESLint

↓

Build Application

↓

Deploy to Vercel
```

---

## 📦 Getting Started

### Clone the Repository

```bash
git clone https://github.com/SravanChekuri/Foodie.git
```

### Navigate to the Project

```bash
cd Foodie
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Open your browser:

```
http://localhost:5173
```

---

## 📜 Available Scripts

### Start Development Server

```bash
npm run dev
```

### Create Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Run ESLint

```bash
npm run lint
```

### Automatically Fix ESLint Issues

```bash
npm run lint:fix
```

### Format Code

```bash
npm run format
```

### Verify Formatting

```bash
npm run format:check
```

---

## 🌎 Environment Variables

Create a `.env` file.

Example:

```env
VITE_APP_NAME=Foodie
VITE_APP_ENV=development
VITE_API_BASE_URL=http://localhost:3000/api
```

---

## 📐 Code Standards

This project follows modern frontend engineering standards.

### Code Quality

- ESLint
- Prettier
- Husky
- lint-staged
- EditorConfig

### Naming Conventions

#### Components

```text
Navbar.jsx
RestaurantCard.jsx
HeroBanner.jsx
```

#### CSS Modules

```text
Navbar.module.css
RestaurantCard.module.css
```

#### Hooks

```text
useCart.js
useRestaurant.js
```

#### Services

```text
restaurant.service.js
cart.service.js
```

---

## 📂 Folder Responsibilities

| Folder       | Responsibility            |
| ------------ | ------------------------- |
| `assets`     | Images, icons, fonts      |
| `components` | Reusable UI components    |
| `features`   | Feature-specific modules  |
| `services`   | API communication         |
| `hooks`      | Custom React hooks        |
| `routes`     | Routing configuration     |
| `contexts`   | React Context             |
| `config`     | Application configuration |
| `constants`  | Constant values           |
| `styles`     | Global styles             |
| `utils`      | Helper functions          |

---

## 🛠️ Development Tools

- VS Code
- Git
- GitHub
- GitHub Actions
- Vercel
- Node.js
- npm

---

## 🗺️ Project Roadmap

### ✅ Phase 0 – Project Foundation

- [x] React + Vite Setup
- [x] GitHub Repository
- [x] Branch Strategy
- [x] GitHub Actions
- [x] Vercel Deployment
- [x] ESLint
- [x] Prettier
- [x] Husky
- [x] lint-staged
- [x] EditorConfig
- [x] Environment Configuration
- [x] Hybrid Folder Structure

### 🚧 Phase 1 – Home Page

- [ ] Home Layout
- [ ] Navbar
- [ ] Hero Banner
- [ ] Categories
- [ ] Restaurant Cards

### 📅 Phase 2 – Restaurant Module

- [ ] Restaurant Details
- [ ] Menu
- [ ] Search
- [ ] Filters

### 📅 Phase 3 – Cart

- [ ] Shopping Cart
- [ ] Checkout

### 📅 Phase 4 – Authentication

- [ ] Login
- [ ] Registration
- [ ] Protected Routes

### 📅 Phase 5 – Advanced React

- [ ] Context API
- [ ] Custom Hooks
- [ ] API Integration
- [ ] Performance Optimization

---

## 📈 Project Status

🚧 **Currently Under Development**

This project is being developed incrementally while following real-world Agile development practices.

---

## 🤝 Contributing

This project is currently maintained for learning purposes.

Future contributions and improvements are welcome.

---

## 📄 License

This project is intended for educational and portfolio purposes.

---

## 👨‍💻 Author

**Sravan Varma**

Frontend Developer

- GitHub: https://github.com/SravanChekuri
