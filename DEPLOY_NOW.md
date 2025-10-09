# 🚀 Quick Deploy - Choose Your Method

## ⚡ Fastest: Vercel CLI (2 Minutes)

```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to project
cd "c:\Users\Amol\Downloads\download - chatbot\studio"

# Login to Vercel
vercel login

# Deploy
vercel

# Add your API key
vercel env add GOOGLE_GENAI_API_KEY production
# Paste: AIzaSyBVEzkPwJ8AiN9hlqFfmUN-NjN5O7XHYyk

# Deploy to production
vercel --prod
```

**Done! Your app is live!** 🎉

---

## 🌐 Easy: Vercel Website (5 Minutes)

### 1. Push to GitHub First

```bash
cd "c:\Users\Amol\Downloads\download - chatbot\studio"

# Initialize git
git init
git add .
git commit -m "AI Chatbot - Ready for deployment"

# Create new repo at github.com/new
# Then push:
git remote add origin https://github.com/YOUR-USERNAME/chatbot.git
git branch -M main
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to **[vercel.com](https://vercel.com)** → Sign up (free)
2. Click **"New Project"**
3. Import your GitHub repository
4. Add environment variable:
   - **Name:** `GOOGLE_GENAI_API_KEY`
   - **Value:** `AIzaSyBVEzkPwJ8AiN9hlqFfmUN-NjN5O7XHYyk`
5. Click **"Deploy"**
6. Wait 2 minutes ⏳
7. **Your chatbot is live!** 🎉

**URL:** `https://your-project.vercel.app`

---

## 📋 Pre-Deployment Checklist

- [x] API key is in `.env` file
- [x] `.gitignore` excludes `.env`
- [x] Build script is configured
- [x] Dependencies are installed
- [ ] Push code to GitHub
- [ ] Deploy to Vercel

---

## 🔑 Important Notes

1. **Never commit `.env` file** - It's already in `.gitignore` ✅
2. **Set environment variables** in Vercel dashboard
3. **Free tier limits:**
   - 100GB bandwidth/month
   - Unlimited requests
   - Perfect for hobby projects

---

## 🆘 Need Help?

**Build errors?** Make sure:
- Node.js version is 18+ (`node --version`)
- All dependencies are installed (`npm install`)
- Environment variable is set in Vercel

**API not working?**
- Check environment variable is set correctly
- Verify API key is valid at [Google AI Studio](https://aistudio.google.com)

---

## 🎯 After Deployment

Your chatbot will be available at: `https://your-project.vercel.app`

**Features that work:**
- ✅ Real-time AI responses
- ✅ Markdown formatting
- ✅ Streaming text effect
- ✅ Stop button
- ✅ Scroll to bottom
- ✅ Chat history
- ✅ Mobile responsive

**Share your chatbot with the world!** 🌍

---

## 📱 Test Your Deployed App

1. Open the Vercel URL
2. Ask a question
3. Verify streaming works
4. Test stop button
5. Check mobile view

---

Ready to deploy? Choose a method above and go! 🚀
