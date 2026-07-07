import { useCallback, useEffect, useMemo, useState } from "react";
import NavBar from "./components/NavBar.jsx";
import Masthead from "./components/Masthead.jsx";
import CategoryNav from "./components/CategoryNav.jsx";
import Banner from "./components/Banner.jsx";
import NewsGrid from "./components/NewsGrid.jsx";
import ArticleModal from "./components/ArticleModal.jsx";
import { CATEGORIES, newsApiUrl } from "./config.js";
import { DEMO_ARTICLES } from "./data/demoArticles.js";

export default function App() {
  const [navPage, setNavPage] = useState("home");
  const [category, setCategory] = useState("general");
  const [query, setQuery] = useState("");
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");
  const [selected, setSelected] = useState(null);

  const loadNews = useCallback(async (cat) => {
    setLoading(true);
    setNotice("");
    try {
      const res = await fetch(newsApiUrl(cat));
      if (!res.ok) throw new Error(`API responded ${res.status}`);
      const data = await res.json();
      if (data.status !== "ok" || !data.articles?.length) throw new Error("No articles returned");
      setArticles(data.articles);
    } catch (err) {
      setArticles(DEMO_ARTICLES[cat] || DEMO_ARTICLES.general);
      setNotice(
        "Live feed unavailable (NewsAPI blocks browser requests outside localhost on the free plan) — showing demo stories instead."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNews(category);
  }, [category, loadNews]);

  const filtered = useMemo(() => {
    if (!query.trim()) return articles;
    const q = query.toLowerCase();
    return articles.filter(
      (a) =>
        a.title?.toLowerCase().includes(q) ||
        a.description?.toLowerCase().includes(q) ||
        a.source?.name?.toLowerCase().includes(q)
    );
  }, [articles, query]);

  const trending = useMemo(() => [...articles].slice(0, 7), [articles]);

  const activeLabel = CATEGORIES.find((c) => c.id === category)?.label;

  return (
    <div className="min-h-screen">
      <NavBar active={navPage} onSelect={setNavPage} />

      {(navPage === "home" || navPage === "trending") && (
        <>
          <Masthead query={query} onQueryChange={setQuery} />
          <CategoryNav active={category} onSelect={setCategory} />
          <Banner message={notice} />

          <main className="max-w-6xl mx-auto px-5 py-8">
            <div className="flex items-baseline justify-between mb-5">
              <h2 className="font-display font-semibold text-xl text-ink">
                {navPage === "trending" ? "Trending now" : activeLabel}
              </h2>
              <span className="text-xs text-muted">
                {loading ? "Loading…" : `${(navPage === "trending" ? trending : filtered).length} stories`}
              </span>
            </div>
            <NewsGrid
              articles={navPage === "trending" ? trending : filtered}
              category={activeLabel}
              loading={loading}
              onOpen={setSelected}
            />
          </main>
        </>
      )}

      {navPage === "saved" && (
        <main className="max-w-6xl mx-auto px-5 py-24 text-center">
          <p className="font-display text-2xl text-ink mb-2">No saved stories yet</p>
          <p className="text-sm text-muted">Stories you save will show up here.</p>
        </main>
      )}

      {navPage === "about" && (
        <main className="max-w-2xl mx-auto px-5 py-16 space-y-4">
          <h2 className="font-display font-bold text-3xl text-ink">About Dispatch</h2>
          <p className="text-sm text-muted leading-relaxed">
            Dispatch is a small React + Tailwind CSS news reader built with Vite. It pulls
            headlines from NewsAPI and organizes them into a clean, grid-based layout grouped
            by category, with search and a quick-read modal for every story.
          </p>
        </main>
      )}

      <footer className="border-t border-hairline">
        <div className="max-w-6xl mx-auto px-5 py-8 flex items-center justify-between text-xs text-muted">
          <span>Dispatch — a simple news reader</span>
          <span>Powered by NewsAPI</span>
        </div>
      </footer>

      <ArticleModal article={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
