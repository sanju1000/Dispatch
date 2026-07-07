export default function Banner({ message }) {
  if (!message) return null;

  return (
    <div className="max-w-6xl mx-auto px-5 pt-4">
      <div className="border border-hairline bg-white px-4 py-2.5 text-xs text-muted flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-coral shrink-0" />
        {message}
      </div>
    </div>
  );
}
