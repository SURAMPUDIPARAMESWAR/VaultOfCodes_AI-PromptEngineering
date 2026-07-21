import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import AIService from "../services/AIService.js";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import FeedbackCard from "../components/FeedbackCard.jsx";

export default function Summarizer() {
  const [text, setText] = useState("");
  const [type, setType] = useState("short");
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!text.trim()) return;
    setError(null);
    setSummary("");
    setIsLoading(true);
    try {
      const result = await AIService.summarizeText(text, type);
      setSummary(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          📝 Text Summarizer
        </h1>
        <p className="text-slate-500 mt-1">
          Paste any text below and get an AI-generated summary.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 flex flex-col gap-4">
          <label className="text-sm font-medium text-slate-700">
            Text to summarize
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste an article, notes, or any long text here..."
            rows={12}
            className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 text-sm
                       focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-shadow"
          />

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-slate-700">
                Summary type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm
                           focus:outline-none focus:ring-2 focus:ring-primary-400"
              >
                <option value="short">Short</option>
                <option value="medium">Medium</option>
                <option value="detailed">Detailed</option>
              </select>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isLoading || !text.trim()}
              className="rounded-xl bg-primary-600 text-white px-5 py-2.5 text-sm font-semibold
                         hover:bg-primary-700 disabled:opacity-40 disabled:cursor-not-allowed
                         transition-colors duration-200 shadow-sm"
            >
              {isLoading ? "Generating..." : "Generate Summary"}
            </button>
          </div>
        </div>

        {/* Output Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-slate-700">Summary</h2>
            {summary && (
              <button
                onClick={handleCopy}
                className="text-xs text-slate-400 hover:text-primary-600 transition-colors"
              >
                {copied ? "✅ Copied" : "📋 Copy"}
              </button>
            )}
          </div>

          <div className="flex-1 overflow-y-auto">
            {isLoading && (
              <div className="h-full flex items-center justify-center">
                <LoadingSpinner label="Summarizing" />
              </div>
            )}

            {error && (
              <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2">
                ⚠️ {error}
              </div>
            )}

            {!isLoading && !error && !summary && (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 gap-2">
                <span className="text-3xl">📄</span>
                <p className="text-sm max-w-xs">
                  Your generated summary will appear here.
                </p>
              </div>
            )}

            {summary && (
              <div className="markdown-body text-sm sm:text-[15px] text-slate-800 animate-fadeIn">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {summary}
                </ReactMarkdown>
                <FeedbackCard />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
