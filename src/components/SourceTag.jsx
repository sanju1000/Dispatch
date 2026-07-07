export default function SourceTag({ name, category }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[11px] uppercase tracking-wider font-semibold text-indigo">
        {name || "Unknown source"}
      </span>
      {category && (
        <>
          <span className="text-hairline">·</span>
          <span className="text-[11px] uppercase tracking-wider text-muted">{category}</span>
        </>
      )}
    </div>
  );
}
