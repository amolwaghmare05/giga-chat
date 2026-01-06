# 🚀 Setup Guide for Running the Chatbot Locally

## 📋 **Prerequisites**

Before starting, make sure you have:
- ✅ **Node.js 18 or higher** installed
- ✅ **npm** (comes with Node.js)
- ✅ A code editor (VS Code recommended)

### Check if Node.js is installed:
```bash
node --version
# Should show v18.0.0 or higher

npm --version
# Should show 8.0.0 or higher
```

**Don't have Node.js?** Download from: [nodejs.org](https://nodejs.org)

---

## 📦 **Step 1: Extract the Zip File**

1. Extract the zip file to a folder (e.g., `C:\Projects\chatbot`)
2. Open that folder in your code editor or terminal

---

## 🔧 **Step 2: Install Dependencies**

Open terminal/command prompt in the project folder and run:

### On Windows (PowerShell or CMD):
```bash
cd "path\to\extracted\studio"
npm install
```

### On Mac/Linux:
```bash
cd /path/to/extracted/studio
npm install
```

⏳ **This will take 2-3 minutes** - it downloads all required packages (~933 packages)

You'll see output like:
```
added 933 packages in 45s
```

---

## 🔑 **Step 3: Set Up Environment Variables**

### Option A: Use Existing API Key (Quick)

1. Create a file named `.env` in the `studio` folder
2. Add this line:
```
GOOGLE_GENAI_API_KEY=AIzaSyBVEzkPwJ8AiN9hlqFfmUN-NjN5O7XHYyk
```

### Option B: Get Your Own API Key (Recommended)

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the key
5. Create `.env` file with:
```
GOOGLE_GENAI_API_KEY=your_new_api_key_here
```

---

## 🚀 **Step 4: Run the Development Server**

In the terminal, run:

```bash
npm run dev
```

You'll see:
```
> nextn@0.1.0 dev
> next dev --turbopack -p 9002

   ▲ Next.js 15.3.3 (Turbopack)
   - Local:        http://localhost:9002
   
 ✓ Ready in 1266ms
```

---

## 🌐 **Step 5: Open in Browser**

Open your browser and go to:
```
http://localhost:9002
```

**That's it! The chatbot should be running!** 🎉

---

## 🛠️ **Troubleshooting**

### ❌ **"npm: command not found"**
**Solution:** Install Node.js from [nodejs.org](https://nodejs.org)

---

### ❌ **"Port 9002 is already in use"**
**Solution:** 
1. Kill the process using that port
2. Or change the port in `package.json`:
```json
"dev": "next dev --turbopack -p 3000"
```

**Windows - Kill process on port 9002:**
```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 9002).OwningProcess | Stop-Process -Force
```

**Mac/Linux - Kill process on port 9002:**
```bash
lsof -ti:9002 | xargs kill -9
```

---

### ❌ **"API key not working"**
**Solution:**
1. Check `.env` file exists in the `studio` folder
2. Make sure the file is named exactly `.env` (not `.env.txt`)
3. Restart the dev server after creating `.env`
4. Verify API key is correct

---

### ❌ **"Module not found" errors**
**Solution:** 
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install

# Or on Windows
rmdir /s node_modules
npm install
```

---

### ❌ **Build fails**
**Solution:**
```bash
# Clear Next.js cache
rm -rf .next
npm run dev

# Or on Windows
rmdir /s .next
npm run dev
```

---

## 📁 **Project Structure**

After extraction, you should have:
```
studio/
├── node_modules/        (Created after npm install)
├── src/
│   ├── ai/
│   ├── app/
│   ├── components/
│   └── lib/
├── .env                 (You need to create this)
├── .gitignore
├── package.json
├── next.config.ts
├── tailwind.config.ts
└── README.md
```

---

## ⚙️ **Available Commands**

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Type check
npm run typecheck
```

---

## 🎯 **Quick Start Summary**

```bash
# 1. Navigate to project
cd path/to/studio

# 2. Install dependencies
npm install

# 3. Create .env file with API key
echo GOOGLE_GENAI_API_KEY=AIzaSyBVEzkPwJ8AiN9hlqFfmUN-NjN5O7XHYyk > .env

# 4. Run the app
npm run dev

# 5. Open browser
# http://localhost:9002
```

---

## 🔒 **Important Notes**

1. **Never share the `.env` file publicly** - It contains the API key
2. **The API key has usage limits** - Free tier allows:
   - 15 requests per minute
   - 1,500 requests per day
3. **Keep Node.js updated** - Use Node.js 18 or higher

---

## 📱 **Access from Phone/Other Devices**

If you want to test on your phone while running locally:

1. Find your computer's IP address:
   - **Windows:** Run `ipconfig` and look for "IPv4 Address"
   - **Mac/Linux:** Run `ifconfig` and look for "inet"

2. Make sure your phone is on the same WiFi network

3. Open browser on phone and go to:
   ```
   http://YOUR_IP_ADDRESS:9002
   ```
   Example: `http://192.168.1.100:9002`

---

## 🌐 **Deploy Your Own Version**

Want to deploy it online? See `DEPLOYMENT.md` for detailed instructions on:
- Vercel (Free, recommended)
- Netlify
- Railway
- And more!

---

## 🆘 **Need Help?**

Check these files in the project:
- `README.md` - Project overview
- `DEPLOYMENT.md` - Deployment guide
- `TECH_STACK.md` - Technical details
- `LIVE_APP.md` - Live app information

---

## ✅ **Checklist**

- [ ] Node.js 18+ installed
- [ ] Extracted zip file
- [ ] Ran `npm install`
- [ ] Created `.env` file with API key
- [ ] Ran `npm run dev`
- [ ] Opened `http://localhost:9002`
- [ ] Chatbot is working!

---

**Happy Coding! 🚀**

If everything works, you should see the chatbot interface and be able to chat with the AI!
