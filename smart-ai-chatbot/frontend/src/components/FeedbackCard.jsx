import { useState } from "react";

/**
 * Displayed under every AI response. Lets the user rate the response
 * 👍 / 👎 and shows a thank-you message afterwards.
 *
 * Feedback is kept client-side only (no backend/database per requirements).
 */
export default function FeedbackCard() {
  const [feedback, setFeedback] = useState(null); // null | "up" | "down"

  if (feedback) {
    return (
      <div className="mt-2 text-xs text-green-600 font-medium animate-fadeIn">
        🙏 Thank you for your feedback!
      </div>
    );
  }

  return (
    <div className="mt-2 flex items-center gap-3 text-xs text-slate-400">
      <span>Was this response helpful?</span>
      <button
        onClick={() => setFeedback("up")}
        aria-label="Helpful"
        className="hover:scale-125 transition-transform duration-150"
      >
        👍
      </button>
      <button
        onClick={() => setFeedback("down")}
        aria-label="Not helpful"
        className="hover:scale-125 transition-transform duration-150"
      >
        👎
      </button>
    </div>
  );
}
