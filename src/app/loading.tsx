export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-light-1">
      <div className="flex flex-col items-center gap-6">
        <div className="relative h-10 w-10">
          <div className="absolute inset-0 rounded-full border-2 border-dark-1/10" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-dark-1 animate-spin" />
        </div>
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-dark-1/40">
          Loading
        </span>
      </div>
    </div>
  )
}
