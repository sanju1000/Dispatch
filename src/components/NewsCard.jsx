import { useState } from "react";
import SourceTag from "./SourceTag.jsx";
import { timeAgo } from "../utils/timeAgo.js";

function ImagePlaceholder() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-hairline">
      <svg
        viewBox="0 0 24 24"
        className="w-10 h-10 text-muted/50"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <rect x="3" y="4" width="18" height="16" rx="1" />
        <path d="M3 15l4.5-4.5a2 2 0 0 1 2.8 0L14 14" />
        <path d="M14 13l1.5-1.5a2 2 0 0 1 2.8 0L21 14" />
        <circle cx="8" cy="8" r="1.5" />
      </svg>
    </div>
  );
}

export default function NewsCard({ article, category, onOpen }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = article.urlToImage && !imgFailed;

  return (
    <button
      onClick={() => onOpen(article)}
      className="group text-left bg-white border border-hairline overflow-hidden flex flex-col hover:border-indigo transition-colors"
    >
      <div className="aspect-[16/10] overflow-hidden bg-hairline">
        {showImage ? (
          <img
            src={article.urlToImage}
            alt=""
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <ImagePlaceholder />
        )}
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <SourceTag name={article.source?.name} category={category} />
        <h3 className="font-display font-semibold text-lg leading-snug text-ink group-hover:text-indigo transition-colors clamp-2">
          {article.title}
        </h3>
        {article.description && (
          <p className="text-[13px] text-muted clamp-2 leading-relaxed">{article.description}</p>
        )}
        <span className="mt-auto text-xs text-muted pt-1">{timeAgo(article.publishedAt)}</span>
      </div>
    </button>
  );
}
