// Swap this key for your own at https://newsapi.org
// NOTE: NewsAPI's free tier only allows requests from `localhost` in a
// browser (their CORS policy blocks other origins). Run this project
// locally with `npm run dev` and the live fetch will work from
// http://localhost:3000. Deployed elsewhere, wrap the call in a small
// backend/proxy so the key isn't exposed and the request isn't blocked.
export const NEWS_API_KEY = "81af5efbc7c34f04a4d444bfcbfa8a47";

export const newsApiUrl = (category) =>
  `https://newsapi.org/v2/top-headlines?country=us${
    category !== "general" ? `&category=${category}` : ""
  }&pageSize=18&apiKey=${NEWS_API_KEY}`;

export const CATEGORIES = [
  { id: "general", label: "Top stories" },
  { id: "technology", label: "Technology" },
  { id: "business", label: "Business" },
  { id: "science", label: "Science" },
  { id: "health", label: "Health" },
  { id: "sports", label: "Sports" },
  { id: "entertainment", label: "Culture" },
];

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "trending", label: "Trending" },
  { id: "saved", label: "Saved" },
  { id: "about", label: "About" },
];
