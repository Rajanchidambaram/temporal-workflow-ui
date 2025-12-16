# Quick Start Guide

## Running the Application Locally

### 1. Prerequisites Check

Make sure you have:
- ✅ Node.js 18 or higher
- ✅ npm (comes with Node.js)

Check versions:
```bash
node --version  # Should be v18 or higher
npm --version   # Should be 9 or higher
```

### 2. Start the Application

The application is already set up! Just run:

```bash
cd /Users/rajachidambaram/ReactProject
npm run dev
```

The app will start at: **http://localhost:5173**

### 3. Using the Workflow Builder

#### Create Your First Workflow

1. **Drag a Start node** from the left palette to the canvas
2. **Drag an Activity node** to the canvas
3. **Drag an End node** to the canvas
4. **Connect them**: Click and drag from the Start node's right handle to the Activity node's left handle
5. **Connect Activity to End**: Drag from Activity's right handle to End's left handle

#### Configure Nodes

1. **Click on a node** to select it
2. The **Properties Panel** appears on the right
3. Edit the node's properties:
   - Label (display name)
   - Activity name (for Activity nodes)
   - Timeout settings
   - Condition (for Decision nodes)
   - Duration (for Timer nodes)

#### Save Your Workflow

1. Click the **"Save"** button in the toolbar
2. Enter a workflow name
3. The workflow will be sent to your backend (if configured)

#### Export/Import Workflows

- **Export**: Click "Export" to download as JSON
- **Import**: Click "Import" to load a JSON file

## Connecting to Your Temporal Backend

### 1. Create Environment File

Create a `.env` file in the project root:

```bash
cd /Users/rajachidambaram/ReactProject
echo "VITE_API_URL=http://localhost:8080" > .env
```

### 2. Update Backend URL

Edit `.env` and change the URL to your Go Temporal backend:

```env
VITE_API_URL=http://your-backend-url:port
```

### 3. Restart Dev Server

After changing `.env`:

```bash
# Stop the current server (Ctrl+C)
# Start again
npm run dev
```

## Building for Production

### Create Production Build

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## Pushing to GitHub

### Quick Commands

```bash
# 1. Create a new repository on GitHub first
# 2. Then run these commands:

cd /Users/rajachidambaram/ReactProject

# Add your GitHub repository (replace YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Note**: Use a Personal Access Token as your password when prompted.

### Detailed Instructions

See **GITHUB_GUIDE.md** for complete step-by-step instructions.

## Project Structure

```
ReactProject/
├── src/                    # Source code
│   ├── components/        # React components
│   ├── services/          # API services
│   ├── store/             # State management
│   ├── types/             # TypeScript types
│   └── config/            # Configuration
├── public/                # Static assets
├── index.html             # HTML entry point
├── package.json           # Dependencies
├── vite.config.ts         # Vite config
├── README.md              # Main documentation
├── TUTORIAL.md            # Developer tutorial
├── GITHUB_GUIDE.md        # GitHub deployment guide
└── .env                   # Environment variables (create this)
```

## Available Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Check code quality

# Git
git status           # Check current status
git add .            # Stage all changes
git commit -m "msg"  # Commit changes
git push             # Push to GitHub
```

## Troubleshooting

### Port Already in Use

If port 5173 is busy:

```bash
# Kill the process using the port
lsof -ti:5173 | xargs kill -9

# Or use a different port
npm run dev -- --port 3000
```

### Module Not Found Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

```bash
# Check for TypeScript errors
npm run lint

# Clear build cache
rm -rf dist
npm run build
```

## Getting Help

- **README.md** - Full project documentation
- **TUTORIAL.md** - Complete developer tutorial
- **GITHUB_GUIDE.md** - GitHub deployment guide
- **Issues**: Open an issue on GitHub

## Next Steps

1. ✅ Run the application locally
2. ✅ Create a workflow
3. ✅ Configure your backend connection
4. ✅ Push to GitHub
5. ✅ Deploy to production (Vercel, Netlify, etc.)

---

**Happy workflow building! 🚀**
