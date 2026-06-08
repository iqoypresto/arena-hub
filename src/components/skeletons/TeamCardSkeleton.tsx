export default function TeamCardSkeleton() {
  return (
    <div
      className="
        overflow-hidden
        rounded-[28px]
        border
        border-slate-200
        bg-white
      "
    >
      <div className="h-80 bg-slate-200 shimmer" />

      <div className="space-y-3 p-6">
        <div
          className="
            h-5
            w-2/3
            shimmer
            rounded
            bg-slate-200
          "
        />

        <div
          className="
            h-4
            w-1/3
            shimmer
            rounded
            bg-slate-200
          "
        />

        <div className="flex gap-3 pt-2">
          <div
            className="
              h-5
              w-5
              shimmer
              rounded-full
              bg-slate-200
            "
          />

          <div
            className="
              h-5
              w-5
              shimmer
              rounded-full
              bg-slate-200
            "
          />
        </div>
      </div>
    </div>
  );
}
