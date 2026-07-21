import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import FeedbackCard from "./FeedbackCard.jsx";

/**
 * Renders a single chat message bubble.
 *
 * - User messages: right-aligned, solid color background.
 * - AI messages: left-aligned, white card, Markdown rendered,
 *   with an optional typewriter "typing" animation, a copy button,
 *   and a feedback (👍/👎) prompt.
 */
export default function MessageBubble({ message }) {
  const isUser = message.role === "user";
  const [displayedText, setDisplayedText] = useState(
    message.animate ? "" : message.content
  );
  const [copied, setCopied] = useState(false);

  // Typewriter effect: reveal the AI response gradually.
  useEffect(() => {
    if (!message.animate) return;

    let index = 0;
    const fullText = message.content;
    const intervalId = setInterval(() => {
      index += 3; // reveal a few characters at a time for a snappier feel
      setDisplayedText(fullText.slice(0, index));
      if (index >= fullText.length) {
        clearInterval(intervalId);
      }
    }, 12);

    return () => clearInterval(intervalId);
  }, [message.animate, message.content]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  if (isUser) {
    return (
      <div className="flex justify-end animate-fadeIn">
        <div className="max-w-[80%] sm:max-w-[65%] bg-primary-600 text-white rounded-2xl rounded-br-sm px-4 py-2.5 shadow-sm">
          <p className="whitespace-pre-wrap break-words text-sm sm:text-[15px]">
            {message.content}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start animate-fadeIn">
      <div className="max-w-[85%] sm:max-w-[75%]">
        <div className="flex items-start gap-2">
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white text-sm shrink-0">
            🤖
          </span>
          <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm w-full">
            <div className="markdown-body text-sm sm:text-[15px] text-slate-800">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {displayedText || " "}
              </ReactMarkdown>
            </div>

            {!message.animate || displayedText === message.content ? (
              <div className="flex items-center justify-between mt-1">
                <button
                  onClick={handleCopy}
                  className="text-xs text-slate-400 hover:text-primary-600 transition-colors flex items-center gap-1"
                >
                  {copied ? "✅ Copied" : "📋 Copy"}
                </button>
              </div>
            ) : null}

            {(!message.animate || displayedText === message.content) && (
              <FeedbackCard />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
