# Vercel Deployment Guide

## Quick Steps to Deploy

### Option 1: Using Vercel CLI (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy from project directory**
   ```bash
   cd e:\Projects\Portfolio
   vercel
   ```

4. **Follow the prompts:**
   - Confirm project setup
   - Choose "Y" for "Link to existing project?" if deploying again
   - Choose production when prompted

### Option 2: GitHub Integration (Automatic)

1. **Push to GitHub**
   ```bash
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Go to [vercel.com](https://vercel.com)**
3. **Click "Add New..." → "Project"**
4. **Import from Git** and select your repository
5. **Vercel will auto-deploy on every push**

### Option 3: Vercel Dashboard (Manual)

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click "Import Project"
3. Paste your GitHub/GitLab repo URL
4. Click "Import"
5. Framework preset will auto-select "Vite"
6. Click "Deploy"

## Deployment Configuration

The following files are already configured:
- **vercel.json** - Build settings, caching, and routing
- **.vercelignore** - Files to exclude from deployment
- **package.json** - Build scripts

## Environment Variables

Currently no sensitive environment variables needed. If you add:
- Email service keys
- API keys
- Database URLs

Add them via Vercel Dashboard → Settings → Environment Variables

## After Deployment

Your site will be live at:
- `https://<your-project-name>.vercel.app`
- Custom domain setup available in Project Settings

## Post-Deployment Checklist

- ✅ Test all links and navigation
- ✅ Check email form works with mailto
- ✅ Verify resume PDF downloads
- ✅ Test dark/light theme toggle
- ✅ Check mobile responsiveness
- ✅ Verify social media links open in new tabs
- ✅ Test GitHub project links

## Troubleshooting

**Build fails?**
- Check `npm run build` works locally first
- Verify all imports are correct
- Check node_modules are up to date

**Links not working?**
- PDF path might need adjustment based on deployment URL
- Test routing works in production

**Images not loading?**
- Check public/ and assets/ paths
- Verify image file names match exactly

## Support

- Vercel Docs: https://vercel.com/docs
- Framework Guide: https://vitejs.dev/guide/
