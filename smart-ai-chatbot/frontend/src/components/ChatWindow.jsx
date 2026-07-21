import { useEffect, useRef, useState } from "react";
import MessageBubble from "./MessageBubble.jsx";
import LoadingSpinner from "./LoadingSpinner.jsx";

/**
 * The main ChatGPT-like chat window: scrollable message list + input bar.
 * Handles auto-scrolling to the bottom whenever messages change.
 */
export default function ChatWindow({ messages, isLoading, error, onSend }) {
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  // Auto-scroll to the latest message whenever the list updates.
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    onSend(trimmed);
    setInput("");
  };

  return (
    <div className="flex flex-col h-full">
      {/* Message list */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-5">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 gap-3">
            <span className="text-4xl">💬</span>
            <p className="text-sm max-w-xs">
              Ask me anything — I can explain concepts, brainstorm ideas, help
              you code, and more.
            </p>
          </div>
        )}

        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 pl-10">
            <LoadingSpinner label="AI is typing" />
          </div>
        )}

        {error && (
          <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2">
            ⚠️ {error}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-slate-200 bg-white p-3 sm:p-4 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 rounded-xl border border-slate-300 px-4 py-2.5 text-sm sm:text-[15px]
                     focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent
                     transition-shadow"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="rounded-xl bg-primary-600 text-white px-4 sm:px-5 py-2.5 text-sm font-medium
                     hover:bg-primary-700 disabled:opacity-40 disabled:cursor-not-allowed
                     transition-colors duration-200 shadow-sm"
        >
          Send
        </button>
      </form>
    </div>
  );
}
