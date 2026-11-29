# MyFirstCodexApp

A modern, responsive personal portfolio built with React and CSS. It includes an introduction, about section, skills, selected project cards, and contact links.

## Get started

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Vite prints a local URL where you can preview the site. To make a production build:

```bash
npm run build
npm run preview
```

## Make it yours

Edit `src/main.jsx` to change the profile copy, project cards, skill list, email, and social links. Update the page title and description in `index.html`. Styling, responsive layouts, and reduced-motion support live in `src/styles.css`.

The current content uses sample details for Alex Morgan. Replace these with your own before publishing. Project artwork is made with CSS, so no image downloads are required. Google Fonts are loaded from Google Fonts when online; the site falls back to system sans-serif fonts if they cannot load.

## Publish to GitHub

Create an empty repository called `MyFirstCodexApp` in your GitHub account, then run these commands from the project folder:

```bash
git init
git add .
git commit -m "Build responsive portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/MyFirstCodexApp.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. If you use SSH, set the remote to `git@github.com:YOUR-USERNAME/MyFirstCodexApp.git` instead.