import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import AIService from "../services/AIService.js";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import FeedbackCard from "../components/FeedbackCard.jsx";

const initialForm = {
  genre: "Fantasy",
  theme: "",
  characters: "",
  length: "Medium",
};

export default function StoryGenerator() {
  const [form, setForm] = useState(initialForm);
  const [story, setStory] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!form.theme.trim() || !form.characters.trim()) return;

    setError(null);
    setStory("");
    setIsLoading(true);
    try {
      const result = await AIService.generateStory(form);
      setStory(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(story);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          📖 Story Generator
        </h1>
        <p className="text-slate-500 mt-1">
          Fill in a few details and let the AI craft a creative short story.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form Card */}
        <form
          onSubmit={handleGenerate}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 flex flex-col gap-4"
        >
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1">
              Genre
            </label>
            <select
              value={form.genre}
              onChange={handleChange("genre")}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm
                         focus:outline-none focus:ring-2 focus:ring-primary-400"
            >
              {["Fantasy", "Sci-Fi", "Mystery", "Romance", "Horror", "Adventure", "Comedy"].map(
                (g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                )
              )}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1">
              Theme
            </label>
            <input
              type="text"
              value={form.theme}
              onChange={handleChange("theme")}
              placeholder="e.g. Friendship, Betrayal, Redemption"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm
                         focus:outline-none focus:ring-2 focus:ring-primary-400"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1">
              Characters
            </label>
            <input
              type="text"
              value={form.characters}
              onChange={handleChange("characters")}
              placeholder="e.g. Alex, Luna"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm
                         focus:outline-none focus:ring-2 focus:ring-primary-400"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1">
              Story Length
            </label>
            <select
              value={form.length}
              onChange={handleChange("length")}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm
                         focus:outline-none focus:ring-2 focus:ring-primary-400"
            >
              <option value="Short">Short</option>
              <option value="Medium">Medium</option>
              <option value="Long">Long</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={isLoading || !form.theme.trim() || !form.characters.trim()}
            className="mt-2 rounded-xl bg-primary-600 text-white px-5 py-2.5 text-sm font-semibold
                       hover:bg-primary-700 disabled:opacity-40 disabled:cursor-not-allowed
                       transition-colors duration-200 shadow-sm"
          >
            {isLoading ? "Writing your story..." : "Generate Story"}
          </button>
        </form>

        {/* Output Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-slate-700">Your Story</h2>
            {story && (
              <button
                onClick={handleCopy}
                className="text-xs text-slate-400 hover:text-primary-600 transition-colors"
              >
                {copied ? "✅ Copied" : "📋 Copy"}
              </button>
            )}
          </div>

          <div className="flex-1 overflow-y-auto max-h-[520px]">
            {isLoading && (
              <div className="h-full flex items-center justify-center">
                <LoadingSpinner label="Crafting your story" />
              </div>
            )}

            {error && (
              <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2">
                ⚠️ {error}
              </div>
            )}

            {!isLoading && !error && !story && (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 gap-2">
                <span className="text-3xl">✨</span>
                <p className="text-sm max-w-xs">
                  Your generated story will appear here.
                </p>
              </div>
            )}

            {story && (
              <div className="markdown-body text-sm sm:text-[15px] text-slate-800 animate-fadeIn">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {story}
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
