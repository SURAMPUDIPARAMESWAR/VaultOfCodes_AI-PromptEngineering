# 🤖 Smart Conversational AI Chatbot

A full-stack, production-ready AI chatbot application featuring conversational chat, text summarization, and creative story generation — powered by the **Groq API** (OpenAI-compatible).

**Stack:** React 19 + Vite + Tailwind CSS (frontend) · Spring Boot 3 + Java 21 (backend) · Groq API (AI)

> No authentication, database, admin dashboard, user profiles, or payments — this is a focused, self-contained chatbot app.

---

## ✨ Features

1. **Home Page** — Responsive landing page with a hero section and feature cards linking to each tool.
2. **Conversational AI Chat** — ChatGPT-like interface with Markdown rendering, typing animation, auto-scroll, copy button, and clear-chat action.
3. **Text Summarizer** — Paste text, choose Short / Medium / Detailed, and get a formatted, copyable summary.
4. **Story Generator** — Provide genre, theme, characters, and length to generate a creative short story.
5. **Feedback** — Every AI response includes a 👍 / 👎 prompt with a thank-you message.

---

## 📁 Project Structure

```
smart-ai-chatbot/
├── backend/                          # Spring Boot 3 (Java 21) API
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/chatbot/ai/
│       │   ├── AiChatbotApplication.java
│       │   ├── controller/
│       │   │   └── AIController.java
│       │   ├── service/
│       │   │   └── AIService.java
│       │   ├── dto/
│       │   │   ├── ChatRequest.java / ChatResponse.java
│       │   │   ├── SummaryRequest.java / SummaryResponse.java
│       │   │   └── StoryRequest.java / StoryResponse.java
│       │   └── config/
│       │       ├── CorsConfig.java
│       │       ├── WebClientConfig.java
│       │       └── GlobalExceptionHandler.java
│       └── resources/
│           └── application.properties
│
└── frontend/                         # React 19 + Vite
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── pages/
        │   ├── Home.jsx
        │   ├── Chat.jsx
        │   ├── Summarizer.jsx
        │   └── StoryGenerator.jsx
        ├── components/
        │   ├── Navbar.jsx
        │   ├── Sidebar.jsx
        │   ├── ChatWindow.jsx
        │   ├── MessageBubble.jsx
        │   ├── FeedbackCard.jsx
        │   └── LoadingSpinner.jsx
        └── services/
            └── AIService.js
```

---

## 🔑 Prerequisites

- **Java 21** (JDK)
- **Maven 3.9+** (or use the included wrapper if you add one)
- **Node.js 18+** and **npm**
- A free **Groq API key** — get one at [console.groq.com/keys](https://console.groq.com/keys)

---

## ⚙️ Backend Setup (Spring Boot)

1. Open a terminal in the `backend/` folder.

2. Add your Groq API key in `src/main/resources/application.properties`:

   ```properties
   groq.api.key=YOUR_GROQ_API_KEY_HERE
   groq.api.url=https://api.groq.com/openai/v1/chat/completions
   groq.api.model=llama-3.3-70b-versatile
   ```

3. Build and run:

   ```bash
   mvn spring-boot:run
   ```

   Or build a jar and run it:

   ```bash
   mvn clean package -DskipTests
   java -jar target/ai-chatbot-backend-1.0.0.jar
   ```

4. The backend will start on **http://localhost:8080**.

### VS Code

- Install the **Extension Pack for Java** and **Spring Boot Extension Pack**.
- Open the `backend/` folder in VS Code.
- Run `AiChatbotApplication.java` directly, or use the integrated terminal with the Maven commands above.

---

## 💻 Frontend Setup (React + Vite)

1. Open a terminal in the `frontend/` folder.

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

4. Open **http://localhost:5173** in your browser.

The frontend is pre-configured (`src/services/AIService.js`) to call the backend at `http://localhost:8080/api`. Update `BASE_URL` there if you deploy the backend elsewhere.

### VS Code

- Install the **ES7+ React/Redux/React-Native snippets** and **Tailwind CSS IntelliSense** extensions for the best experience.
- Open the `frontend/` folder (or the whole project root) in VS Code.

---

## 🚀 Running Both Together

1. Start the backend first: `mvn spring-boot:run` (in `backend/`) → runs on port `8080`.
2. Start the frontend: `npm run dev` (in `frontend/`) → runs on port `5173`.
3. Visit `http://localhost:5173` — the app is fully functional.

---

## 📡 Backend API Reference

All endpoints return JSON and expect JSON request bodies.

### 1. Chat — `POST /api/chat`

**Request**
```json
{
  "message": "Explain recursion in simple terms"
}
```

**Response**
```json
{
  "response": "Recursion is when a function calls itself to solve smaller instances of a problem..."
}
```

**cURL example**
```bash
curl -X POST http://localhost:8080/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What is the capital of France?"}'
```

---

### 2. Summarize — `POST /api/summarize`

**Request**
```json
{
  "text": "Long article or paragraph text goes here...",
  "type": "short"
}
```
`type` accepts: `short` | `medium` | `detailed`

**Response**
```json
{
  "summary": "A concise 2-3 sentence summary of the input text."
}
```

**cURL example**
```bash
curl -X POST http://localhost:8080/api/summarize \
  -H "Content-Type: application/json" \
  -d '{"text": "The quick brown fox jumps over the lazy dog repeatedly...", "type": "medium"}'
```

---

### 3. Story — `POST /api/story`

**Request**
```json
{
  "genre": "Fantasy",
  "theme": "Friendship",
  "characters": "Alex, Luna",
  "length": "Medium"
}
```

**Response**
```json
{
  "story": "# The Bond of Alex and Luna\n\nIn a quiet village at the edge of the Whispering Woods..."
}
```

**cURL example**
```bash
curl -X POST http://localhost:8080/api/story \
  -H "Content-Type: application/json" \
  -d '{"genre": "Sci-Fi", "theme": "Redemption", "characters": "Nova, Kai", "length": "Short"}'
```

---

## 🛡️ Error Handling

- Invalid/empty request fields return `400 Bad Request` with a descriptive error message.
- Groq API failures or network issues return `500 Internal Server Error` with a friendly message (details are logged server-side).
- The frontend displays errors inline (e.g., "Cannot reach the server. Make sure the backend is running on port 8080.").

---

## 🎨 Design Notes

- Fully responsive layout (mobile, tablet, desktop) built with Tailwind CSS utility classes.
- Smooth fade-in and bounce animations for messages, typing indicators, and cards.
- Markdown rendering (headings, lists, code blocks, links, bold/italic) via `react-markdown` + `remark-gfm`.
- Clean, modular component structure for easy maintenance and extension.

---

## 🧩 Tech Stack Summary

| Layer      | Technology                                             |
|------------|---------------------------------------------------------|
| Frontend   | React 19, Vite, Tailwind CSS, Axios, React Router, React Markdown |
| Backend    | Spring Boot 3, Java 21, Maven, Lombok, Spring WebFlux (WebClient) |
| AI Provider| Groq API (OpenAI-compatible `/chat/completions`)         |

---

## 📄 License

This project is provided as-is for educational and demonstration purposes.
