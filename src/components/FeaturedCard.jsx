import { useState } from "react";
import SourceTag from "./SourceTag.jsx";
import { timeAgo } from "../utils/timeAgo.js";

function ImagePlaceholder() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-hairline">
      <svg
        viewBox="0 0 24 24"
        className="w-14 h-14 text-muted/50"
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

export default function FeaturedCard({ article, category, onOpen }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = article.urlToImage && !imgFailed;

  return (
    <button
      onClick={() => onOpen(article)}
      className="group text-left col-span-1 md:col-span-2 row-span-2 bg-white border border-hairline overflow-hidden flex flex-col hover:border-indigo transition-colors"
    >
      <div className="aspect-[16/9] overflow-hidden bg-hairline">
        {showImage ? (
          <img
            src={article.urlToImage}
            alt=""
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <ImagePlaceholder />
        )}
      </div>
      <div className="p-5 md:p-6 flex flex-col gap-3 flex-1">
        <SourceTag name={article.source?.name} category={category} />
        <h2 className="font-display font-semibold text-2xl md:text-3xl leading-tight text-ink group-hover:text-indigo transition-colors">
          {article.title}
        </h2>
        {article.description && (
          <p className="text-sm text-muted clamp-3 leading-relaxed">{article.description}</p>
        )}
        <span className="mt-auto text-xs text-muted pt-2">{timeAgo(article.publishedAt)}</span>
      </div>
    </button>
  );
}