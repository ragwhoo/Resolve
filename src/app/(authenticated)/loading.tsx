export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center py-32 gap-4 page-enter">
      <div className="h-6 w-6 rounded-full border border-white/20 border-t-white/60 animate-[spin-slow_1s_linear_infinite]" />
      <p className="text-sm text-mute">Loading...</p>
    </div>
  );
}
