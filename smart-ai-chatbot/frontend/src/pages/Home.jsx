import { Link } from "react-router-dom";

const features = [
  {
    icon: "💬",
    title: "Conversational AI Chat",
    description:
      "Chat naturally with an AI assistant. Ask questions, get explanations, and hold multi-turn conversations with Markdown-formatted answers.",
    to: "/chat",
    cta: "Start Chatting",
  },
  {
    icon: "📝",
    title: "Text Summarizer",
    description:
      "Paste any long text and get a short, medium, or detailed summary in seconds — perfect for articles, notes, and reports.",
    to: "/summarizer",
    cta: "Summarize Text",
  },
  {
    icon: "📖",
    title: "Story Generator",
    description:
      "Provide a genre, theme, and characters, and let the AI craft a unique, creative short story tailored to your inputs.",
    to: "/story-generator",
    cta: "Generate a Story",
  },
];

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="text-center py-16 sm:py-24">
        <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 px-4 py-1.5 rounded-full text-xs font-semibold mb-6 animate-fadeIn">
          ⚡ Powered by Groq API
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 animate-fadeIn">
          Smart Conversational
          <br />
          <span className="bg-gradient-to-r from-primary-600 to-purple-500 bg-clip-text text-transparent">
            AI Chatbot
          </span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-500 animate-fadeIn">
          A fast, modern AI assistant that chats with you, summarizes long
          text, and writes creative stories — all in one clean, responsive
          interface.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3 animate-fadeIn">
          <Link
            to="/chat"
            className="rounded-xl bg-primary-600 text-white px-6 py-3 text-sm font-semibold
                       hover:bg-primary-700 transition-colors duration-200 shadow-md hover:shadow-lg"
          >
            Try the Chatbot →
          </Link>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Link
              key={feature.title}
              to={feature.to}
              className="group bg-white rounded-2xl border border-slate-200 p-6 shadow-sm
                         hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center text-2xl mb-4
                              group-hover:bg-primary-100 transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">
                {feature.description}
              </p>
              <span className="inline-flex items-center text-sm font-medium text-primary-600 group-hover:gap-2 gap-1 transition-all">
                {feature.cta} <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
