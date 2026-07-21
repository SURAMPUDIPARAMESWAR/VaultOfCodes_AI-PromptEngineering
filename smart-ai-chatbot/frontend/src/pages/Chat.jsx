import { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import ChatWindow from "../components/ChatWindow.jsx";
import AIService from "../services/AIService.js";

let idCounter = 0;
const nextId = () => `msg-${Date.now()}-${idCounter++}`;

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSend = async (text) => {
    setError(null);

    // Add the user's message immediately.
    const userMessage = { id: nextId(), role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const responseText = await AIService.sendChatMessage(text);
      const aiMessage = {
        id: nextId(),
        role: "assistant",
        content: responseText,
        animate: true, // triggers the typewriter effect in MessageBubble
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    setError(null);
  };

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      <Sidebar onClearChat={handleClearChat} />

      <div className="flex-1 flex flex-col min-w-0">
        <div className="border-b border-slate-200 bg-white px-4 sm:px-6 py-3 flex items-center justify-between">
          <div>
            <h1 className="font-semibold text-slate-800">AI Chat</h1>
            <p className="text-xs text-slate-400">
              Ask anything — powered by Groq
            </p>
          </div>
          {/* Mobile clear button (sidebar is hidden on small screens) */}
          <button
            onClick={handleClearChat}
            className="md:hidden text-xs font-medium text-red-600 bg-red-50 hover:bg-red-100
                       px-3 py-1.5 rounded-lg transition-colors"
          >
            🗑️ Clear
          </button>
        </div>

        <ChatWindow
          messages={messages}
          isLoading={isLoading}
          error={error}
          onSend={handleSend}
        />
      </div>
    </div>
  );
}
