/**
 * Small reusable "typing" indicator (three bouncing dots),
 * used while waiting for an AI response.
 */
export default function LoadingSpinner({ label = "Thinking" }) {
  return (
    <div className="flex items-center gap-2 text-slate-500 text-sm">
      <div className="flex gap-1">
        <span className="w-2 h-2 bg-primary-500 rounded-full animate-bounceDot [animation-delay:-0.32s]" />
        <span className="w-2 h-2 bg-primary-500 rounded-full animate-bounceDot [animation-delay:-0.16s]" />
        <span className="w-2 h-2 bg-primary-500 rounded-full animate-bounceDot" />
      </div>
      <span>{label}...</span>
    </div>
  );
}
