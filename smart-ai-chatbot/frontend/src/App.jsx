import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Chat from "./pages/Chat.jsx";
import Summarizer from "./pages/Summarizer.jsx";
import StoryGenerator from "./pages/StoryGenerator.jsx";

/**
 * Root application component.
 * Renders the persistent Navbar plus the routed page content.
 */
export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/summarizer" element={<Summarizer />} />
          <Route path="/story-generator" element={<StoryGenerator />} />
        </Routes>
      </main>
    </div>
  );
}
