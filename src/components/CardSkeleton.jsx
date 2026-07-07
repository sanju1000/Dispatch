export default function CardSkeleton({ featured }) {
  return (
    <div
      className={
        "bg-white border border-hairline overflow-hidden " +
        (featured ? "col-span-1 md:col-span-2 row-span-2" : "")
      }
    >
      <div className={"bg-hairline animate-pulse-soft " + (featured ? "aspect-[16/9]" : "aspect-[16/10]")} />
      <div className="p-4 space-y-3">
        <div className="h-2.5 w-24 bg-hairline animate-pulse-soft" />
        <div className="h-4 w-full bg-hairline animate-pulse-soft" />
        <div className="h-4 w-2/3 bg-hairline animate-pulse-soft" />
      </div>
    </div>
  );
}
