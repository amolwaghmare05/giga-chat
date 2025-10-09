# 🚀 Deployment Guide - Free Chatbot Deployment

## Option 1: Vercel (Recommended - Easiest) ⭐

**Why Vercel?**
- ✅ Free forever for hobby projects
- ✅ Automatic HTTPS/SSL
- ✅ Built for Next.js (your framework)
- ✅ Automatic deployments from GitHub
- ✅ Global CDN
- ✅ Environment variables support

### Step-by-Step Vercel Deployment:

#### 1. Push Your Code to GitHub

```bash
# Initialize git (if not already done)
cd "c:\Users\Amol\Downloads\download - chatbot\studio"
git init
git add .
git commit -m "Initial commit - AI Chatbot"

# Create a new repository on GitHub (github.com/new)
# Then connect and push:
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git branch -M main
git push -u origin main
```

#### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign up (free)
2. Click **"Add New Project"**
3. Import your GitHub repository
4. Vercel will auto-detect Next.js
5. Add your environment variable:
   - Key: `GOOGLE_GENAI_API_KEY`
   - Value: `AIzaSyBVEzkPwJ8AiN9hlqFfmUN-NjN5O7XHYyk`
6. Click **"Deploy"**
7. Wait 2-3 minutes ⏳
8. Your chatbot is live! 🎉

**Your app will be at:** `https://your-project-name.vercel.app`

---

## Option 2: Netlify (Alternative)

**Why Netlify?**
- ✅ Free tier with 100GB bandwidth
- ✅ Automatic HTTPS
- ✅ Easy deployment
- ✅ Form handling & serverless functions

### Step-by-Step Netlify Deployment:

#### 1. Push to GitHub (same as above)

#### 2. Deploy to Netlify

1. Go to [netlify.com](https://netlify.com) and sign up
2. Click **"Add new site"** → **"Import an existing project"**
3. Connect to GitHub and select your repository
4. Build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
5. Add environment variable:
   - `GOOGLE_GENAI_API_KEY` = `AIzaSyBVEzkPwJ8AiN9hlqFfmUN-NjN5O7XHYyk`
6. Click **"Deploy site"**

**Your app will be at:** `https://your-site-name.netlify.app`

---

## Option 3: Railway (For Backend + Database)

**Why Railway?**
- ✅ $5/month free credit
- ✅ Supports databases
- ✅ Easy deployment

### Quick Railway Deploy:

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click **"New Project"** → **"Deploy from GitHub repo"**
4. Select your repository
5. Add environment variable: `GOOGLE_GENAI_API_KEY`
6. Railway will auto-deploy

---

## Option 4: GitHub Pages + Cloudflare (Static)

If you want to make it completely static:

1. Build static export in `next.config.ts`:
```typescript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
};
```

2. Build and deploy:
```bash
npm run build
# Push the 'out' folder to GitHub Pages
```

---

## 🔐 Security Best Practices

### **IMPORTANT:** Protect Your API Key

Your current setup exposes the API key in the frontend. For production, you should:

1. **Move API calls to API routes** (already using server actions ✅)
2. **Add rate limiting** to prevent abuse
3. **Consider adding authentication** for user access

### Rate Limiting (Optional but Recommended)

Install rate limiting:
```bash
npm install @upstash/ratelimit @upstash/redis
```

---

## 📊 Free Tier Limits

| Platform | Bandwidth | Build Time | Functions |
|----------|-----------|------------|-----------|
| **Vercel** | 100GB | Unlimited | 100GB-hrs |
| **Netlify** | 100GB | 300min/mo | 125k calls |
| **Railway** | $5 credit/mo | Unlimited | Unlimited |

---

## 🎯 Recommended: Vercel

**For your chatbot, I recommend Vercel because:**
1. Zero configuration for Next.js
2. Automatic edge functions
3. Best performance for AI apps
4. Free forever for hobby projects
5. Easiest to set up

---

## 🚀 Quick Start (Fastest Method)

### Deploy in 5 Minutes:

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Login and Deploy:**
```bash
cd "c:\Users\Amol\Downloads\download - chatbot\studio"
vercel login
vercel
```

3. **Follow prompts:**
   - Set up and deploy? **Y**
   - Which scope? (choose your account)
   - Link to existing project? **N**
   - Project name? (press Enter for default)
   - Directory? (press Enter for current)
   - Override settings? **N**

4. **Add environment variable:**
```bash
vercel env add GOOGLE_GENAI_API_KEY
# Paste your API key when prompted
```

5. **Deploy to production:**
```bash
vercel --prod
```

**Done!** Your chatbot is live! 🎉

---

## 📝 Post-Deployment Checklist

- [ ] Test the deployed app
- [ ] Verify API key is working
- [ ] Check streaming functionality
- [ ] Test on mobile devices
- [ ] Share your chatbot with friends!

---

## 🆘 Troubleshooting

**Build fails?**
- Check that `GOOGLE_GENAI_API_KEY` is set
- Verify Node.js version (16+)
- Check build logs for errors

**API not working?**
- Verify environment variable is set correctly
- Check API key is valid
- Look at Function logs in Vercel dashboard

**Slow loading?**
- Vercel edge functions are optimized automatically
- Check your internet connection
- Try a different region

---

## 🎨 Custom Domain (Optional)

Once deployed on Vercel:
1. Go to Project Settings → Domains
2. Add your custom domain (e.g., `mychatbot.com`)
3. Update DNS records as shown
4. Wait for SSL certificate (automatic)

**Free domains:** Get a free `.vercel.app` subdomain automatically!

---

Need help? The deployment should take less than 5 minutes with Vercel! 🚀
