import SourceTag from "./SourceTag.jsx";
import { timeAgo } from "../utils/timeAgo.js";

export default function ArticleModal({ article, onClose }) {
  if (!article) return null;

  return (
    <div className="fixed inset-0 bg-ink/60 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div
        className="bg-paper max-w-xl w-full max-h-[85vh] overflow-y-auto border border-hairline"
        onClick={(e) => e.stopPropagation()}
      >
        {article.urlToImage && (
          <img
            src={article.urlToImage}
            alt=""
            className="w-full aspect-[16/9] object-cover"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        )}
        <div className="p-6 space-y-4">
          <SourceTag name={article.source?.name} />
          <h2 className="font-display font-bold text-2xl leading-tight">{article.title}</h2>
          <p className="text-sm text-muted">{timeAgo(article.publishedAt)}</p>
          {article.description && (
            <p className="text-sm leading-relaxed text-ink/90">{article.description}</p>
          )}
          <div className="flex items-center justify-between pt-4 border-t border-hairline">
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-indigo hover:text-indigo-dark"
            >
              Read full story ↗
            </a>
            <button onClick={onClose} className="text-sm text-muted hover:text-ink">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
