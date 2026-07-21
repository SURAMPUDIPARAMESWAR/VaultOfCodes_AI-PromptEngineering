import { NavLink } from "react-router-dom";

/**
 * Top navigation bar shown on every page.
 * Uses NavLink so the active route gets a highlighted style.
 */
export default function Navbar() {
  const linkClasses = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "bg-primary-600 text-white shadow-sm"
        : "text-slate-600 hover:bg-primary-50 hover:text-primary-700"
    }`;

  return (
    <nav className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <NavLink to="/" className="flex items-center gap-2 font-bold text-lg text-slate-800">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white text-lg">
              🤖
            </span>
            <span className="hidden sm:inline">Smart AI Chatbot</span>
          </NavLink>

          <div className="flex items-center gap-1 sm:gap-2">
            <NavLink to="/" className={linkClasses} end>
              Home
            </NavLink>
            <NavLink to="/chat" className={linkClasses}>
              Chat
            </NavLink>
            <NavLink to="/summarizer" className={linkClasses}>
              Summarizer
            </NavLink>
            <NavLink to="/story-generator" className={linkClasses}>
              Story
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}
