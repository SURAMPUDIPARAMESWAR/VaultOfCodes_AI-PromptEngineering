import { NavLink } from "react-router-dom";

/**
 * Sidebar shown on the Chat page. Provides quick navigation to other
 * AI tools and a "Clear chat" action passed down from the parent page.
 */
export default function Sidebar({ onClearChat }) {
  const itemClasses = ({ isActive }) =>
    `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "bg-primary-100 text-primary-700"
        : "text-slate-600 hover:bg-slate-100"
    }`;

  return (
    <aside className="hidden md:flex md:flex-col w-64 shrink-0 border-r border-slate-200 bg-white p-4 gap-6">
      <div>
        <h3 className="text-xs font-semibold uppercase text-slate-400 mb-2 tracking-wide">
          Tools
        </h3>
        <div className="flex flex-col gap-1">
          <NavLink to="/chat" className={itemClasses}>
            💬 AI Chat
          </NavLink>
          <NavLink to="/summarizer" className={itemClasses}>
            📝 Text Summarizer
          </NavLink>
          <NavLink to="/story-generator" className={itemClasses}>
            📖 Story Generator
          </NavLink>
        </div>
      </div>

      <div className="mt-auto">
        <button
          onClick={onClearChat}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium
                     text-red-600 bg-red-50 hover:bg-red-100 transition-colors duration-200"
        >
          🗑️ Clear Chat
        </button>
      </div>
    </aside>
  );
}
