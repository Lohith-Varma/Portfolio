# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio website built with React 19, Vite 7, and Tailwind CSS 4. Single-page application with section-based layout and no routing library.

## Development Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run lint     # Run ESLint
npm run preview  # Preview production build locally
```

## Architecture

- **Entry point**: `src/main.jsx` renders `src/App.jsx` which composes all sections
- **Components**: Each section (Navbar, Hero, About, Skills, Projects, Contact, Footer) has a `.jsx` and `.css` file in `src/components/`
- **Styling**: Tailwind CSS 4 with `@tailwindcss/vite` plugin. CSS custom properties defined in `src/index.css` for theming (colors: `--clr-bg`, `--clr-surface`, `--clr-text`, `--clr-accent`; fonts: `--font-display` (Syne), `--font-body` (Inter))
- **Animations**: Scroll-triggered animations using IntersectionObserver with `fade-in` class
- **Navigation**: Hash-based anchor links (e.g., `#about`, `#skills`), no routing library

## Key Patterns

- Use CSS custom properties for consistent theming across components
- Each component manages its own state with `useState`
- IntersectionObserver pattern for scroll animations (see existing components for reference)
- Mobile-first responsive design with breakpoints around 600px, 750px, 900px