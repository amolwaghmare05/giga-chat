# Giga Chat - AI Chatbot

An intelligent AI-powered chatbot built with Next.js, powered by Google's Gemini 2.0 Flash model.

## 🌐 Live Demo

**Visit the live app:** [https://gigachat-v1.vercel.app](https://gigachat-v1.vercel.app)

## ✨ Features

- 🤖 **AI-Powered Responses** - Powered by Google Gemini 2.0 Flash
- ⚡ **Streaming Text** - Real-time typewriter effect like ChatGPT
- 📝 **Markdown Support** - Beautiful formatting with bold, italic, lists, code blocks
- 🛑 **Stop Generation** - Cancel responses anytime
- 📜 **Smart Scrolling** - Auto-scroll with scroll-to-bottom button
- 💬 **Chat History** - Maintains conversation context
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🎨 **Modern UI** - Clean interface with Tailwind CSS

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Google Gemini API key ([Get one here](https://aistudio.google.com/app/apikey))

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd studio
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```bash
GOOGLE_GENAI_API_KEY=your_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:9002](http://localhost:9002) in your browser

## 🛠️ Tech Stack

- **Framework:** Next.js 15
- **AI:** Google Genkit + Gemini 2.0 Flash
- **Styling:** Tailwind CSS
- **UI Components:** Radix UI
- **Markdown:** react-markdown
- **Deployment:** Vercel

## 📦 Project Structure

```
studio/
├── src/
│   ├── ai/
│   │   ├── flows/
│   │   │   └── intelligent-replies.ts
│   │   ├── genkit.ts
│   │   └── dev.ts
│   ├── app/
│   │   ├── actions.ts
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── chat-message.tsx
│   │   ├── chat-page.tsx
│   │   └── ui/
│   └── lib/
│       └── types.ts
├── .env
├── package.json
└── README.md
```

## 🎯 Usage

1. Type your message in the input field
2. Press Enter or click the send button
3. Watch the AI response stream in real-time
4. Use the stop button to cancel generation
5. Scroll up to read previous messages
6. Click the scroll-to-bottom button to jump to latest

## 🔧 Configuration

### Environment Variables

- `GOOGLE_GENAI_API_KEY` - Your Google Gemini API key (required)

### Customization

- **Model:** Change model in `src/ai/flows/intelligent-replies.ts`
- **Streaming Speed:** Adjust delay in `src/components/chat-page.tsx` (line with `setTimeout`)
- **Styling:** Modify Tailwind classes in components

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 🙏 Acknowledgments

- Google Gemini AI
- Next.js team
- Vercel for hosting

---

**Built with ❤️ using Next.js and Google Gemini**
