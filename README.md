# Giga Chat - AI Chatbot

An intelligent AI-powered chatbot built with Next.js and the Vercel AI SDK, utilizing Groq for lightning-fast responses.

## 🌐 Live Demo

**Visit the live app:** [https://gigachat-v1.vercel.app](https://gigachat-v1.vercel.app)

## ✨ Features

- 🤖 **AI-Powered Responses** - Ultra-fast responses powered by Groq (`llama-3.1-8b-instant`).
- ⚡ **Streaming Text** - Real-time typewriter effect like ChatGPT using Vercel AI SDK.
- 📝 **Markdown Support** - Beautiful formatting with bold, italic, lists, code blocks.
- 🛑 **Stop Generation** - Cancel responses anytime.
- 📜 **Smart Scrolling** - Auto-scroll with scroll-to-bottom button.
- 💬 **Chat History** - Maintains conversation context.
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile.
- 🎨 **Modern UI** - Clean interface with Tailwind CSS and Radix UI.
- 🛡️ **Rate Limit Handling** - Gracefully handles API rate limits.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Groq API key ([Get one here](https://console.groq.com/))

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd giga-chat
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```bash
GROQ_API_KEY=your_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:9002](http://localhost:9002) in your browser.

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **AI SDK:** Vercel AI SDK
- **LLM Provider:** Groq
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui (Radix UI)
- **Form Handling:** React Hook Form + Zod

## 📦 Project Structure

```
giga-chat/
├── src/
│   ├── app/
│   │   ├── api/chat/route.ts    # Groq streaming API route
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── chat-message.tsx     # Message rendering & markdown
│   │   ├── chat-page.tsx        # Main chat UI and AI SDK integration
│   │   └── ui/                  # Reusable UI components
│   └── lib/
└── .env.local                   # Environment variables (not tracked)
```

## 🔧 Configuration

### Environment Variables

- `GROQ_API_KEY` - Your Groq API key (required)

### Customization

- **Model:** Change the LLM model in `src/app/api/chat/route.ts`.
- **Styling:** Modify Tailwind classes in components.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Groq
- Vercel AI SDK
- Next.js team

---

**Built with ❤️ using Next.js and Groq**
