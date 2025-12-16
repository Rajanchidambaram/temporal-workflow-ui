# GitHub Deployment Guide

Complete guide for pushing your Temporal Workflow Builder to GitHub.

## Prerequisites

- Git installed on your system
- GitHub account
- Project already initialized with Git (✅ Already done!)

## Step-by-Step Guide

### Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click the **"+"** icon in the top right
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `temporal-workflow-ui` (or your preferred name)
   - **Description**: "React Flow-based workflow builder for Temporal"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

### Step 2: Configure Git (if needed)

If this is your first time using Git on this machine:

```bash
# Set your name
git config --global user.name "Your Name"

# Set your email
git config --global user.email "your.email@example.com"
```

### Step 3: Verify Current Git Status

```bash
cd /Users/rajachidambaram/ReactProject

# Check current status
git status

# View commit history
git log --oneline
```

You should see:
- ✅ Git repository initialized
- ✅ Initial commit created with all files

### Step 4: Add GitHub Remote

Replace `YOUR_USERNAME` with your actual GitHub username:

```bash
# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/temporal-workflow-ui.git

# Verify remote was added
git remote -v
```

### Step 5: Push to GitHub

```bash
# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

**If prompted for credentials:**
- Username: Your GitHub username
- Password: Use a **Personal Access Token** (not your GitHub password)

### Step 6: Create Personal Access Token (if needed)

If you don't have a token:

1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. Give it a name: "Temporal Workflow UI"
4. Select scopes: Check **"repo"** (full control of private repositories)
5. Click **"Generate token"**
6. **Copy the token** (you won't see it again!)
7. Use this token as your password when pushing

### Step 7: Verify Upload

1. Go to your GitHub repository URL
2. You should see all your files:
   - ✅ src/ folder with all components
   - ✅ README.md
   - ✅ package.json
   - ✅ All other project files

## Alternative: Using GitHub CLI

If you have GitHub CLI installed:

```bash
# Login to GitHub
gh auth login

# Create repository and push
gh repo create temporal-workflow-ui --public --source=. --push
```

## What Gets Pushed

The following files and folders will be uploaded to GitHub:

```
✅ src/                    # All source code
✅ public/                 # Public assets
✅ index.html              # HTML entry point
✅ package.json            # Dependencies
✅ package-lock.json       # Dependency lock file
✅ vite.config.ts          # Vite configuration
✅ tsconfig.json           # TypeScript config
✅ README.md               # Project documentation
✅ TUTORIAL.md             # Developer tutorial
✅ tutorial.html           # HTML tutorial
✅ .env.example            # Environment template
✅ .gitignore              # Git ignore rules

❌ node_modules/          # Ignored (too large)
❌ dist/                  # Ignored (build output)
❌ .env                   # Ignored (secrets)
```

## Future Updates

After making changes to your code:

```bash
# Check what changed
git status

# Add all changes
git add .

# Commit with a message
git commit -m "Description of changes"

# Push to GitHub
git push
```

## Common Git Commands

```bash
# View current status
git status

# View commit history
git log --oneline

# Create a new branch
git checkout -b feature/new-feature

# Switch branches
git checkout main

# Pull latest changes
git pull

# View differences
git diff
```

## Troubleshooting

### Problem: "fatal: remote origin already exists"

```bash
# Remove existing remote
git remote remove origin

# Add it again with correct URL
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
```

### Problem: "Authentication failed"

- Make sure you're using a Personal Access Token, not your password
- Generate a new token if needed (see Step 6)

### Problem: "Updates were rejected"

```bash
# Pull first, then push
git pull origin main --rebase
git push
```

### Problem: Large files rejected

```bash
# Check file sizes
du -sh *

# If you have large files, add them to .gitignore
echo "large-file.zip" >> .gitignore
git add .gitignore
git commit -m "Update gitignore"
```

## Setting Up GitHub Pages (Optional)

To host your app on GitHub Pages:

1. Go to repository Settings → Pages
2. Source: Deploy from a branch
3. Branch: Select `main` and `/docs` or `/root`
4. Click Save

Or use automated deployment:

```bash
# Install gh-pages
npm install -D gh-pages

# Add to package.json scripts:
# "deploy": "npm run build && gh-pages -d dist"

# Deploy
npm run deploy
```

## Adding Collaborators

1. Go to repository Settings → Collaborators
2. Click **"Add people"**
3. Enter their GitHub username or email
4. Select permission level
5. Send invitation

## Repository Settings Recommendations

### Branch Protection

1. Settings → Branches → Add rule
2. Branch name pattern: `main`
3. Enable:
   - ✅ Require pull request reviews before merging
   - ✅ Require status checks to pass before merging

### Topics (Tags)

Add topics to make your repo discoverable:
- `react`
- `typescript`
- `temporal`
- `workflow`
- `react-flow`
- `workflow-builder`

### About Section

Add a description and website URL in the About section (top right of repo page)

## Next Steps

After pushing to GitHub:

1. ✅ Add a LICENSE file (MIT recommended)
2. ✅ Add GitHub Actions for CI/CD (optional)
3. ✅ Set up automated deployments
4. ✅ Add badges to README
5. ✅ Create releases/tags for versions

## Complete Command Summary

Here's the complete sequence to push to GitHub:

```bash
# Navigate to project
cd /Users/rajachidambaram/ReactProject

# Verify git status
git status

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/temporal-workflow-ui.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

That's it! Your project is now on GitHub! 🎉
