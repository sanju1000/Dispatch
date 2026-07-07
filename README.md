# Dispatch — News reader

A React + Vite + Tailwind CSS news app that pulls headlines from [NewsAPI](https://newsapi.org).

## Getting started

```bash
npm install
npm run dev
```

Then open **http://localhost:3000**.

> **Why localhost matters:** NewsAPI's free tier only allows live requests
> from a `localhost` origin in the browser. Running `npm run dev` and
> opening `http://localhost:3000` lets the real API key in
> `src/config.js` fetch live headlines. Opened from any other origin
> (e.g. a deployed URL), the app automatically falls back to the bundled
> demo dataset in `src/data/demoArticles.js` so the UI still works.
>
> To use this in production, add a small backend/serverless proxy that
> calls NewsAPI server-side and forwards the JSON to the frontend — that
> keeps the key private and sidesteps the CORS restriction.

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    NavBar.jsx        top navigation (Home / Trending / Saved / About)
    Masthead.jsx       logo, date, search bar
    CategoryNav.jsx    category pill tabs
    NewsGrid.jsx        grid layout (featured card + regular cards)
    FeaturedCard.jsx    large hero story card
    NewsCard.jsx         standard story card
    CardSkeleton.jsx     loading placeholder
    ArticleModal.jsx    click-through reader modal
    Banner.jsx           inline notice banner
    SourceTag.jsx        source + category label
  data/
    demoArticles.js     fallback dataset
  utils/
    timeAgo.js            relative time formatter
  config.js               API key, endpoint builder, categories, nav links
  App.jsx                  top-level page composition and state
  main.jsx                 React root
  index.css                Tailwind directives + small custom utilities
```
