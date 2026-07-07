import FeaturedCard from "./FeaturedCard.jsx";
import NewsCard from "./NewsCard.jsx";
import CardSkeleton from "./CardSkeleton.jsx";

export default function NewsGrid({ articles, category, loading, onOpen }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-hairline border border-hairline">
        {Array.from({ length: 7 }).map((_, i) => (
          <CardSkeleton key={i} featured={i === 0} />
        ))}
      </div>
    );
  }

  if (!articles.length) {
    return (
      <div className="py-24 text-center">
        <p className="font-display text-2xl text-ink mb-2">No stories match that search</p>
        <p className="text-sm text-muted">Try a different keyword or clear the search box.</p>
      </div>
    );
  }

  const [first, ...rest] = articles;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-hairline border border-hairline">
      <FeaturedCard article={first} category={category} onOpen={onOpen} />
      {rest.map((a, i) => (
        <NewsCard key={a.url + i} article={a} category={category} onOpen={onOpen} />
      ))}
    </div>
  );
}
