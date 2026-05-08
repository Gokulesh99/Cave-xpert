# Cave Xpert

A responsive React landing page built with Vite. The app includes a home page with sections for hero, stats, story, quote, philosophy, platforms, and call-to-action, plus a separate privacy policy page.

## Features

- React 18 + Vite
- React Router for client-side routing
- Modular component structure
- Global styling with CSS modules and shared CSS

## Project Structure

- `src/`
  - `App.jsx` - main app component and route layout
  - `main.jsx` - app entry point
  - `components/` - reusable UI sections
  - `styles/` - global CSS
- `public/` - static assets
- `package.json` - dependencies and scripts

## Available Scripts

In the project directory, run:

```bash
npm install
npm run dev
```

Then open the local development server URL shown in the terminal.

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Notes

- The app uses `react-router-dom` for routing.
- The privacy policy page is located at `/privacy-policy`.
